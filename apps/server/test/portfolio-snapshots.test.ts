import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { seedDemo } from '../src/db/seed-demo.js';
import { snapshotPrices, upsertHistory } from '../src/sync/store.js';
import { resetData, testDb } from './helpers.js';

const db = testDb();

beforeAll(async () => {
  await resetData(db);
  await seedDemo(db, 5);
});
afterAll(async () => {
  await db.end();
});

const newUser = async (): Promise<string> =>
  (
    await db.query<{ id: string }>(
      `insert into users (token_hash) values (gen_random_bytes(32)) returning id`,
    )
  ).rows[0]!.id;

/** Tagesstände, wie die Trigger sie gepflegt haben. */
const stored = async (userId: string) =>
  (
    await db.query<{ day: string; usd: number; eur: number }>(
      `select day, value_usd as usd, value_eur as eur from portfolio_snapshots
       where user_id = $1 and (value_usd <> 0 or value_eur <> 0) order by day`,
      [userId],
    )
  ).rows;

/** Dieselben Werte frisch aus Sammlung und Preistabelle gerechnet. */
const recomputed = async (userId: string) =>
  (
    await db.query<{ day: string; usd: number; eur: number }>(
      `select ph.day,
              sum(ci.quantity * coalesce(ph.market_price_usd, 0))::numeric(14, 2) as usd,
              sum(ci.quantity * coalesce(ph.market_price_eur, 0))::numeric(14, 2) as eur
       from collection_items ci join price_history ph on ph.card_id = ci.card_id
       where ci.user_id = $1
       group by ph.day
       having sum(ci.quantity * coalesce(ph.market_price_usd, 0)) <> 0
           or sum(ci.quantity * coalesce(ph.market_price_eur, 0)) <> 0
       order by ph.day`,
      [userId],
    )
  ).rows;

describe('Tagesstände des Portfolios', () => {
  it('folgen Änderungen an Sammlung und Preisen', async () => {
    const userId = await newUser();
    const other = await newUser();

    // Neue Karten, mehrere Varianten derselben Karte, ein zweiter Nutzer.
    await db.query(
      `insert into collection_items (user_id, card_id, printing, quantity) values
         ($1, 'demo-aurora-009', '', 2),
         ($1, 'demo-aurora-009', 'Reverse Holofoil', 1),
         ($1, 'demo-aurora-001', '', 1),
         ($2, 'demo-aurora-009', '', 5)`,
      [userId, other],
    );
    expect(await stored(userId)).toHaveLength(6);
    expect(await stored(userId)).toEqual(await recomputed(userId));

    // Menge ändern und eine Variante entfernen.
    await db.query(`update collection_items set quantity = 4 where user_id = $1 and card_id = 'demo-aurora-001'`, [userId]);
    await db.query(`delete from collection_items where user_id = $1 and printing = 'Reverse Holofoil'`, [userId]);
    expect(await stored(userId)).toEqual(await recomputed(userId));

    // Abgleich: heutiger Preis neu, Vergangenheit nachgetragen, neuer Tag.
    await db.query(`update cards set market_price_eur = market_price_eur + 3 where id = 'demo-aurora-009'`);
    const today = (await db.query<{ day: string }>(`select current_date::text as day`)).rows[0]!.day;
    await snapshotPrices(db, ['demo-aurora-009', 'demo-aurora-001'], today);
    const tenDaysAgo = (await db.query<{ day: string }>(`select (current_date - 10)::text as day`)).rows[0]!.day;
    await upsertHistory(db, [
      { cardId: 'demo-aurora-009', day: tenDaysAgo, marketPriceUsd: 12.5 },
      { cardId: 'demo-aurora-001', day: tenDaysAgo, marketPriceUsd: 0.4 },
    ]);
    expect(await stored(userId)).toHaveLength(7);
    expect(await stored(userId)).toEqual(await recomputed(userId));
    expect(await stored(other)).toEqual(await recomputed(other));

    // Preisstand gelöscht.
    await db.query(`delete from price_history where day = $1::date`, [tenDaysAgo]);
    expect(await stored(userId)).toEqual(await recomputed(userId));

    // Alles weg: keine Werte mehr.
    await db.query(`delete from collection_items where user_id = $1`, [userId]);
    expect(await stored(userId)).toEqual([]);
  });

  it('verschwinden mit dem Nutzer', async () => {
    const userId = await newUser();
    await db.query(`insert into collection_items (user_id, card_id, quantity) values ($1, 'demo-basalt-002', 3)`, [userId]);
    expect((await stored(userId)).length).toBeGreaterThan(0);
    await db.query(`delete from users where id = $1`, [userId]);
    const left = await db.query(`select 1 from portfolio_snapshots where user_id = $1`, [userId]);
    expect(left.rowCount).toBe(0);
  });
});
