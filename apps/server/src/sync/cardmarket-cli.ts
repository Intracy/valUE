import { loadConfig } from '../config.js';
import { migrate } from '../db/migrate.js';
import { createPool } from '../db/pool.js';
import { fetchPriceGuide } from '../sources/cardmarket.js';
import { runCardmarketSync } from './cardmarket.js';

/**
 * Nur die Euro-Preise von Cardmarket abgleichen, ohne Katalog: `npm run cardmarket`.
 * Braucht einen Katalog mit Cardmarket-Nummern (`npm run catalog`).
 */
const config = loadConfig();
const db = createPool(config.databaseUrl, 4);
const log = (message: string) => console.log(`[cardmarket] ${message}`);

try {
  await migrate(db);
  const result = await runCardmarketSync(db, () => fetchPriceGuide({ url: config.cardmarket.priceGuideUrl }), { log });
  log(`Status ${result.status}: ${result.cardsSynced} Karten mit Euro-Preis.`);
  for (const note of result.notes) log(`Hinweis: ${note}`);
  process.exitCode = result.status === 'failed' ? 1 : 0;
} finally {
  await db.end();
}
