import { asIsoTimestamp, asNumber, pick } from './pokemon-price-tracker.js';
import { SourceError } from './price-source.js';

/**
 * Euro-Preise aus dem Preisführer von Cardmarket.
 *
 * Cardmarket stellt für jedes Spiel einmal am Tag eine JSON-Datei mit den
 * Preisen aller Produkte bereit, frei und ohne Schlüssel
 * (https://www.cardmarket.com/de/Pokemon/Data/Price-Guide, Pokémon = Spiel 6).
 * Ein Eintrag hat die Produktnummer `idProduct` und Preise in Euro: `trend`,
 * `avg`, `low`, `avg1`, `avg7`, `avg30`, dazu dieselben Werte mit `-holo` für
 * die Foil-Fassung. Bei Pokémon ist Foil auf Cardmarket die Reverse-Holo-Karte;
 * eine Holo-Rare ist dort die normale Fassung.
 *
 * Annahmen, noch nicht gegen die echte Datei geprüft (der Download war aus der
 * Entwicklungsumgebung nicht erreichbar): Die Einträge stehen unter
 * `priceGuides`, der Zeitstempel unter `createdAt`. Die Zuordnung probiert
 * deshalb auch naheliegende andere Namen. Die Feldnamen der Preise stimmen mit
 * dem überein, was TCGdex aus derselben Quelle weitergibt (am 16.12.2026 geprüft).
 */

export const CARDMARKET_PRICE_GUIDE_URL =
  'https://downloads.s3.cardmarket.com/productCatalog/priceGuide/price_guide_6.json';

export interface CardmarketPrice {
  idProduct: number;
  /** Euro-Preis der normalen Fassung (bei Pokémon auch Holo-Rares). */
  normalEur: number | null;
  /** Euro-Preis der Reverse-Holo-Fassung. */
  reverseHoloEur: number | null;
}

export interface CardmarketPriceGuide {
  /** ISO-Zeitstempel, zu dem Cardmarket den Preisführer erstellt hat, falls angegeben. */
  createdAt: string | null;
  prices: Map<number, CardmarketPrice>;
  /** Einträge ohne Produktnummer. */
  skipped: number;
}

/** Cardmarket schreibt fehlende Preise als null oder 0. Beides heißt: kein Preis. */
const euro = (value: unknown): number | null => {
  const amount = asNumber(value);
  return amount !== null && amount > 0 ? Math.round(amount * 100) / 100 : null;
};

/**
 * Bevorzugt den Trendpreis, den Cardmarket selbst als Marktwert zeigt. Fehlt er
 * (wenig gehandelte Karten), gilt der Durchschnitt der letzten 7, dann 30 Tage,
 * dann der allgemeine Durchschnitt.
 */
const firstPrice = (raw: unknown, suffix: '' | '-holo'): number | null => {
  for (const key of ['trend', 'avg7', 'avg30', 'avg']) {
    const value = euro(pick(raw, [`${key}${suffix}`]));
    if (value !== null) return value;
  }
  return null;
};

export function mapCardmarketEntry(raw: unknown): CardmarketPrice | null {
  const id = asNumber(pick(raw, ['idProduct', 'productId', 'id']));
  if (id === null || !Number.isInteger(id) || id <= 0) return null;
  return { idProduct: id, normalEur: firstPrice(raw, ''), reverseHoloEur: firstPrice(raw, '-holo') };
}

export function parsePriceGuide(body: unknown): CardmarketPriceGuide {
  const rows = Array.isArray(body) ? body : pick(body, ['priceGuides', 'priceGuide', 'data', 'products']);
  if (!Array.isArray(rows)) throw new SourceError('Cardmarket: Preisführer ohne Einträge (Feld priceGuides fehlt).');
  const prices = new Map<number, CardmarketPrice>();
  let skipped = 0;
  for (const row of rows) {
    const price = mapCardmarketEntry(row);
    if (price) prices.set(price.idProduct, price);
    else skipped += 1;
  }
  return { createdAt: asIsoTimestamp(pick(body, ['createdAt', 'created', 'date'])), prices, skipped };
}

/**
 * Euro-Preis einer Variante in den Namen, die der Katalog verwendet (siehe
 * `mapVariants` in tcgdex.ts). Erste Auflagen führt Cardmarket nicht als eigenes
 * Produkt, sondern als Merkmal eines Angebots; der Preisführer mischt sie mit der
 * unlimitierten Auflage. Für sie gibt es deshalb keinen Euro-Preis.
 */
export function priceForPrinting(price: CardmarketPrice, printing: string): number | null {
  if (/^1st edition/i.test(printing)) return null;
  if (/reverse/i.test(printing)) return price.reverseHoloEur;
  return price.normalEur;
}

/** Kartenpreis: die normale Fassung, bei Karten, die es nur als Reverse Holo gibt, diese. */
export const cardPrice = (price: CardmarketPrice): number | null => price.normalEur ?? price.reverseHoloEur;

/** Lädt den Preisführer. Wiederholt bei Netzfehlern und 5xx. */
export async function fetchPriceGuide(
  options: { url?: string; fetchImpl?: typeof fetch; timeoutMs?: number; retries?: number; sleep?: (ms: number) => Promise<void> } = {},
): Promise<CardmarketPriceGuide> {
  const url = options.url ?? CARDMARKET_PRICE_GUIDE_URL;
  const doFetch = options.fetchImpl ?? fetch;
  const retries = options.retries ?? 3;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  let lastError: SourceError | null = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    if (attempt > 0) await sleep(1000 * 2 ** attempt);
    let response: Response;
    try {
      response = await doFetch(url, {
        headers: { accept: 'application/json' },
        signal: AbortSignal.timeout(options.timeoutMs ?? 120_000),
      });
    } catch (error) {
      lastError = new SourceError(`Cardmarket: Netzwerkfehler: ${(error as Error).message}`);
      continue;
    }
    if (response.ok) return parsePriceGuide(await response.json());
    lastError = new SourceError(`Cardmarket: Preisführer antwortet mit ${response.status}`, response.status);
    if (response.status < 500 && response.status !== 429) break;
  }
  throw lastError ?? new SourceError('Cardmarket: Preisführer nicht erreichbar.');
}
