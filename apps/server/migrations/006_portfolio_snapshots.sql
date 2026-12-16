-- Tagesstände des Portfolios: je Nutzer und Tag der Wert der heutigen Sammlung
-- zu den Preisen dieses Tages, in Dollar und Euro. Der Portfolio-Verlauf liest
-- damit höchstens eine Zeile je Tag, statt je Karte in die Preistabelle zu greifen.
--
-- Die Werte pflegt die Datenbank selbst über Trigger, in derselben Transaktion
-- wie die Änderung:
--   * Sammlung ändert sich: Für jede Karte kommt (neue Menge - alte Menge) mal
--     Tagespreis auf jeden Tag, für den es einen Preis gibt.
--   * Preis ändert sich (Abgleich, Nachträge): Für jeden Besitzer kommt Menge mal
--     (neuer Preis - alter Preis) auf diesen Tag.
-- Beides sind reine Zu- und Abschläge. Gleichzeitige Änderungen stören sich
-- daher nicht, und kein Schreibpfad muss daran denken.

-- Das Übernehmen vorhandener Daten (unten) dauert bei großen Sammlungen länger
-- als die übliche Grenze von 10 Sekunden je Befehl.
set local statement_timeout = 0;

create table portfolio_snapshots (
  user_id    uuid not null references users (id) on delete cascade,
  day        date not null,
  value_usd  numeric(14, 2) not null default 0,
  value_eur  numeric(14, 2) not null default 0,
  primary key (user_id, day)
) partition by hash (user_id);

do $$
begin
  for i in 0..15 loop
    execute format(
      'create table portfolio_snapshots_p%s partition of portfolio_snapshots for values with (modulus 16, remainder %s)',
      i, i
    );
  end loop;
end;
$$;

-- Preisänderungen müssen die Besitzer einer Karte finden.
create index if not exists collection_items_card_idx on collection_items (card_id);

-- Bestandsänderung (Nutzer, Karte, Mengendifferenz) auf alle Tage mit Preis
-- anrechnen. Ohne p_insert nur vorhandene Zeilen ändern: Beim Löschen eines
-- Nutzers sind seine Tagesstände womöglich schon weg und dürfen nicht neu entstehen.
create or replace function portfolio_apply_holdings(p_users uuid[], p_cards text[], p_deltas int[], p_insert boolean)
returns void language plpgsql as $$
begin
  if p_insert then
    insert into portfolio_snapshots (user_id, day, value_usd, value_eur)
    select d.user_id, ph.day,
           sum(d.delta * coalesce(ph.market_price_usd, 0)),
           sum(d.delta * coalesce(ph.market_price_eur, 0))
    from (
      select user_id, card_id, sum(delta) as delta
      from unnest(p_users, p_cards, p_deltas) as t (user_id, card_id, delta)
      group by user_id, card_id
      having sum(delta) <> 0
    ) d
    join price_history ph on ph.card_id = d.card_id
    group by d.user_id, ph.day
    -- Feste Reihenfolge, damit sich gleichzeitige Schreiber nicht gegenseitig sperren.
    order by d.user_id, ph.day
    on conflict (user_id, day) do update set
      value_usd = portfolio_snapshots.value_usd + excluded.value_usd,
      value_eur = portfolio_snapshots.value_eur + excluded.value_eur;
  else
    update portfolio_snapshots s set
      value_usd = s.value_usd + x.usd,
      value_eur = s.value_eur + x.eur
    from (
      select d.user_id, ph.day,
             sum(d.delta * coalesce(ph.market_price_usd, 0)) as usd,
             sum(d.delta * coalesce(ph.market_price_eur, 0)) as eur
      from (
        select user_id, card_id, sum(delta) as delta
        from unnest(p_users, p_cards, p_deltas) as t (user_id, card_id, delta)
        group by user_id, card_id
        having sum(delta) <> 0
      ) d
      join price_history ph on ph.card_id = d.card_id
      group by d.user_id, ph.day
    ) x
    where s.user_id = x.user_id and s.day = x.day;
  end if;
end;
$$;

-- Preisänderung (Karte, Tag, Differenz in Dollar und Euro) allen Besitzern anrechnen.
create or replace function portfolio_apply_prices(p_cards text[], p_days date[], p_usd numeric[], p_eur numeric[])
returns void language plpgsql as $$
begin
  insert into portfolio_snapshots (user_id, day, value_usd, value_eur)
  select ci.user_id, d.day, sum(ci.quantity * d.usd), sum(ci.quantity * d.eur)
  from (
    select card_id, day, sum(usd) as usd, sum(eur) as eur
    from unnest(p_cards, p_days, p_usd, p_eur) as t (card_id, day, usd, eur)
    group by card_id, day
    having sum(usd) <> 0 or sum(eur) <> 0
  ) d
  join collection_items ci on ci.card_id = d.card_id
  group by ci.user_id, d.day
  order by ci.user_id, d.day
  on conflict (user_id, day) do update set
    value_usd = portfolio_snapshots.value_usd + excluded.value_usd,
    value_eur = portfolio_snapshots.value_eur + excluded.value_eur;
end;
$$;

-- Trigger je Befehl, nicht je Zeile: Ein Abgleich mit 50.000 Preisen rechnet
-- einmal, nicht 50.000-mal. Übergangstabellen gibt es nur für ein Ereignis je
-- Trigger, daher drei Trigger je Tabelle mit derselben Funktion.
create or replace function collection_items_snapshot_trigger() returns trigger language plpgsql as $$
declare
  v_users uuid[];
  v_cards text[];
  v_deltas int[];
begin
  if tg_op = 'INSERT' then
    select array_agg(user_id), array_agg(card_id), array_agg(quantity) into v_users, v_cards, v_deltas from new_rows;
  elsif tg_op = 'UPDATE' then
    select array_agg(user_id), array_agg(card_id), array_agg(delta) into v_users, v_cards, v_deltas
    from (
      select user_id, card_id, quantity as delta from new_rows
      union all
      select user_id, card_id, -quantity from old_rows
    ) t;
  else
    select array_agg(user_id), array_agg(card_id), array_agg(-quantity) into v_users, v_cards, v_deltas from old_rows;
  end if;
  if v_users is not null then
    perform portfolio_apply_holdings(v_users, v_cards, v_deltas, tg_op <> 'DELETE');
  end if;
  return null;
end;
$$;

create or replace function price_history_snapshot_trigger() returns trigger language plpgsql as $$
declare
  v_cards text[];
  v_days date[];
  v_usd numeric[];
  v_eur numeric[];
begin
  if tg_op = 'INSERT' then
    select array_agg(card_id), array_agg(day),
           array_agg(coalesce(market_price_usd, 0)), array_agg(coalesce(market_price_eur, 0))
      into v_cards, v_days, v_usd, v_eur from new_rows;
  elsif tg_op = 'UPDATE' then
    select array_agg(card_id), array_agg(day), array_agg(usd), array_agg(eur) into v_cards, v_days, v_usd, v_eur
    from (
      select card_id, day, coalesce(market_price_usd, 0) as usd, coalesce(market_price_eur, 0) as eur from new_rows
      union all
      select card_id, day, -coalesce(market_price_usd, 0), -coalesce(market_price_eur, 0) from old_rows
    ) t;
  else
    select array_agg(card_id), array_agg(day),
           array_agg(-coalesce(market_price_usd, 0)), array_agg(-coalesce(market_price_eur, 0))
      into v_cards, v_days, v_usd, v_eur from old_rows;
  end if;
  if v_cards is not null then
    perform portfolio_apply_prices(v_cards, v_days, v_usd, v_eur);
  end if;
  return null;
end;
$$;

-- Bestehende Daten einmal übernehmen, bevor die Trigger greifen.
insert into portfolio_snapshots (user_id, day, value_usd, value_eur)
select ci.user_id, ph.day,
       sum(ci.quantity * coalesce(ph.market_price_usd, 0)),
       sum(ci.quantity * coalesce(ph.market_price_eur, 0))
from collection_items ci
join price_history ph on ph.card_id = ci.card_id
group by ci.user_id, ph.day;

create trigger collection_items_snapshot_ins after insert on collection_items
  referencing new table as new_rows for each statement execute function collection_items_snapshot_trigger();
create trigger collection_items_snapshot_upd after update on collection_items
  referencing old table as old_rows new table as new_rows for each statement execute function collection_items_snapshot_trigger();
create trigger collection_items_snapshot_del after delete on collection_items
  referencing old table as old_rows for each statement execute function collection_items_snapshot_trigger();

create trigger price_history_snapshot_ins after insert on price_history
  referencing new table as new_rows for each statement execute function price_history_snapshot_trigger();
create trigger price_history_snapshot_upd after update on price_history
  referencing old table as old_rows new table as new_rows for each statement execute function price_history_snapshot_trigger();
create trigger price_history_snapshot_del after delete on price_history
  referencing old table as old_rows for each statement execute function price_history_snapshot_trigger();
