-- Euro-Preise von Cardmarket. Cardmarket veröffentlicht jeden Tag einen
-- Preisführer für alle Pokémon-Produkte, verschlüsselt nach der eigenen
-- Produktnummer (idProduct). TCGdex nennt diese Nummer je Karte; der
-- Katalogabgleich speichert sie hier, der Cardmarket-Abgleich ordnet darüber zu.
alter table cards add column if not exists cardmarket_id integer;
alter table cards add column if not exists price_eur_updated_at timestamptz;
create index if not exists cards_cardmarket_id_idx on cards (cardmarket_id) where cardmarket_id is not null;

-- Euro-Preis je Variante: Cardmarket trennt nur „normal“ und „Reverse Holo“.
alter table card_printings add column if not exists market_price_eur numeric(12, 2);

-- Vorhandene TCGdex-Sets beim nächsten Katalogabgleich neu laden, damit auch
-- bereits geladene Karten ihre Cardmarket-Nummer bekommen.
update sets set updated_at = '2000-01-01' where id ~ '^(en|de|ja)-';
