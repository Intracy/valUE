import type { Db } from '../db/pool.js';
import { cardPrice, priceForPrinting, type CardmarketPriceGuide } from '../sources/cardmarket.js';
import { bumpCatalogVersion, snapshotPrices } from './store.js';
import { SYNC_LOCK, type SyncResult } from './sync.js';

export interface CardmarketSyncOptions {
  /** Karten je Schreibvorgang. */
  batchSize?: number;
  now?: () => Date;
  log?: (message: string) => void;
}

/**
 * Schreibt Euro-Preise aus dem Cardmarket-Preisführer auf alle Katalogkarten mit
 * Cardmarket-Produktnummer und hält den Tagesstand in `price_history` fest.
 * Ein Abruf für den ganzen Katalog, ohne Schlüssel und ohne Credits.
 *
 * Karten ohne Eintrag im Preisführer behalten ihren letzten Euro-Preis.
 * Deutsche und englische Fassung einer Karte sind bei Cardmarket dasselbe
 * Produkt und bekommen denselben Preis (siehe docs/ARCHITEKTUR.md).
 */
export async function runCardmarketSync(
  db: Db,
  loadGuide: () => Promise<CardmarketPriceGuide>,
  options: CardmarketSyncOptions = {},
): Promise<SyncResult> {
  const batchSize = options.batchSize ?? 5_000;
  const now = options.now ?? (() => new Date());
  const log = options.log ?? (() => undefined);
  const result: SyncResult = { status: 'ok', runId: null, setsSynced: 0, cardsSynced: 0, creditsUsed: 0, notes: [] };

  const lock = await db.connect();
  try {
    const locked = await lock.query<{ ok: boolean }>('select pg_try_advisory_lock($1) as ok', [SYNC_LOCK]);
    if (!locked.rows[0]?.ok) return { ...result, status: 'skipped', notes: ['Ein anderer Abgleich läuft bereits.'] };
    const run = await db.query<{ id: number }>(`insert into sync_runs (mode) values ('cardmarket') returning id`);
    result.runId = run.rows[0]!.id;

    try {
      const guide = await loadGuide();
      log(`Preisführer geladen: ${guide.prices.size} Produkte${guide.createdAt ? `, Stand ${guide.createdAt}` : ''}.`);
      if (guide.prices.size === 0) throw new Error('Cardmarket: Der Preisführer ist leer.');

      const linked = await db.query<{ id: string; cardmarket_id: number }>(
        'select id, cardmarket_id from cards where cardmarket_id is not null order by id',
      );
      const missing = new Set<number>();
      const priced = linked.rows.flatMap((row) => {
        const price = guide.prices.get(row.cardmarket_id);
        if (!price) missing.add(row.cardmarket_id);
        const eur = price ? cardPrice(price) : null;
        return price && eur !== null ? [{ id: row.id, eur, price }] : [];
      });

      const day = now().toISOString().slice(0, 10);
      const updatedAt = guide.createdAt ?? now().toISOString();
      for (let start = 0; start < priced.length; start += batchSize) {
        const batch = priced.slice(start, start + batchSize);
        const ids = batch.map((row) => row.id);
        const tx = await db.connect();
        try {
          await tx.query('begin');
          await tx.query(
            `update cards c set market_price_eur = t.eur, price_eur_updated_at = $3::timestamptz, updated_at = now()
             from unnest($1::text[], $2::numeric[]) as t (id, eur)
             where c.id = t.id`,
            [ids, batch.map((row) => row.eur), updatedAt],
          );
          const printings = await tx.query<{ card_id: string; printing: string }>(
            'select card_id, printing from card_printings where card_id = any($1::text[])',
            [ids],
          );
          const byId = new Map(batch.map((row) => [row.id, row.price]));
          await tx.query(
            `update card_printings p set market_price_eur = t.eur
             from unnest($1::text[], $2::text[], $3::numeric[]) as t (card_id, printing, eur)
             where p.card_id = t.card_id and p.printing = t.printing`,
            [
              printings.rows.map((row) => row.card_id),
              printings.rows.map((row) => row.printing),
              printings.rows.map((row) => priceForPrinting(byId.get(row.card_id)!, row.printing)),
            ],
          );
          await snapshotPrices(tx, ids, day);
          await tx.query('commit');
        } catch (error) {
          await tx.query('rollback').catch(() => undefined);
          throw error;
        } finally {
          tx.release();
        }
        result.cardsSynced += batch.length;
        log(`${result.cardsSynced} von ${priced.length} Karten mit Euro-Preis geschrieben.`);
      }

      const unlinked = await db.query<{ n: number }>('select count(*)::int as n from cards where cardmarket_id is null');
      if (missing.size > 0) result.notes.push(`${missing.size} Cardmarket-Produkte stehen nicht im Preisführer.`);
      if (unlinked.rows[0]!.n > 0) result.notes.push(`${unlinked.rows[0]!.n} Karten ohne Cardmarket-Nummer (kein Euro-Preis).`);
      if (result.cardsSynced > 0) await bumpCatalogVersion(db, `cardmarket-${result.runId}`);
    } catch (error) {
      result.status = 'failed';
      result.notes.push((error as Error).message);
    }

    await db.query(
      `update sync_runs set finished_at = now(), status = $2, cards_synced = $3, note = $4 where id = $1`,
      [result.runId, result.status, result.cardsSynced, result.notes.join(' | ') || null],
    );
    return result;
  } finally {
    await lock.query('select pg_advisory_unlock($1)', [SYNC_LOCK]).catch(() => undefined);
    lock.release();
  }
}
