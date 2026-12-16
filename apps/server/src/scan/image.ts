import sharp from 'sharp';

/**
 * Bild-Fingerabdruck einer Karte: ein kleines Farbraster und die Helligkeitskanten
 * eines Graustufenbildes. Beide Teile werden normalisiert, damit Belichtung,
 * Kontrast und Farbstich eines Handyfotos möglichst wenig ausmachen.
 *
 * Das ist bewusst ein einfaches Verfahren ohne trainiertes Modell. Es trägt die
 * Erkennung zusammen mit der Texterkennung; ein gelerntes Bildmodell kann es
 * später ersetzen, ohne dass sich außerhalb dieser Datei etwas ändert.
 */

const COLOR_W = 9;
const COLOR_H = 12;
const EDGE_W = 12;
const EDGE_H = 16;

export const FINGERPRINT_DIM = COLOR_W * COLOR_H * 3 + (EDGE_W - 1) * EDGE_H + EDGE_W * (EDGE_H - 1);

/** Gewicht der beiden Teile im Vergleich. */
const COLOR_WEIGHT = 0.6;
const EDGE_WEIGHT = 0.4;

function normalize(values: Float32Array, weight: number): Float32Array {
  let mean = 0;
  for (const value of values) mean += value;
  mean /= values.length;
  let norm = 0;
  for (let i = 0; i < values.length; i += 1) {
    values[i] = values[i]! - mean;
    norm += values[i]! * values[i]!;
  }
  const scale = norm > 0 ? weight / Math.sqrt(norm) : 0;
  for (let i = 0; i < values.length; i += 1) values[i] = values[i]! * scale;
  return values;
}

/** Fingerabdruck als Float-Vektor mit Länge 1. */
export async function fingerprint(input: Buffer): Promise<Float32Array> {
  // Erst auf ein mittleres Format bringen: entfernt EXIF-Drehung und Rauschen.
  // Zwischenstufe als eigenes Bild: sharp kennt je Pipeline nur eine Größenänderung.
  const small = await sharp(input, { failOn: 'none' }).rotate().resize(90, 126, { fit: 'fill' }).removeAlpha().png().toBuffer();
  const [color, gray] = await Promise.all([
    sharp(small).resize(COLOR_W, COLOR_H, { fit: 'fill' }).raw().toBuffer(),
    sharp(small).greyscale().resize(EDGE_W, EDGE_H, { fit: 'fill' }).raw().toBuffer(),
  ]);

  // Farbe je Kanal für sich normalisieren: gleicht Weißabgleich und Belichtung aus.
  const channels = [0, 1, 2].map((channel) => {
    const values = new Float32Array(COLOR_W * COLOR_H);
    for (let i = 0; i < values.length; i += 1) values[i] = color[i * 3 + channel]!;
    return normalize(values, COLOR_WEIGHT / Math.sqrt(3));
  });

  const edges = new Float32Array((EDGE_W - 1) * EDGE_H + EDGE_W * (EDGE_H - 1));
  let k = 0;
  for (let y = 0; y < EDGE_H; y += 1) {
    for (let x = 0; x < EDGE_W - 1; x += 1) edges[k++] = gray[y * EDGE_W + x + 1]! - gray[y * EDGE_W + x]!;
  }
  for (let y = 0; y < EDGE_H - 1; y += 1) {
    for (let x = 0; x < EDGE_W; x += 1) edges[k++] = gray[(y + 1) * EDGE_W + x]! - gray[y * EDGE_W + x]!;
  }
  normalize(edges, EDGE_WEIGHT);

  const out = new Float32Array(FINGERPRINT_DIM);
  let offset = 0;
  for (const part of [...channels, edges]) {
    out.set(part, offset);
    offset += part.length;
  }
  // Gesamtlänge 1, damit das Skalarprodukt direkt die Kosinus-Ähnlichkeit ist.
  let norm = 0;
  for (const value of out) norm += value * value;
  const scale = norm > 0 ? 1 / Math.sqrt(norm) : 0;
  for (let i = 0; i < out.length; i += 1) out[i] = out[i]! * scale;
  return out;
}

/** Speicherform: 8 Bit je Wert. 50.000 Karten brauchen so rund 40 MB im Speicher. */
export function quantize(vector: Float32Array): Buffer {
  const out = Buffer.alloc(vector.length);
  for (let i = 0; i < vector.length; i += 1) {
    out.writeInt8(Math.max(-127, Math.min(127, Math.round(vector[i]! * 127 * 4))), i);
  }
  return out;
}

/** Lädt ein Bild aus einer data-URL oder von einer HTTP-Adresse. */
export async function loadImage(url: string, timeoutMs = 15_000): Promise<Buffer> {
  if (url.startsWith('data:')) {
    const comma = url.indexOf(',');
    const meta = url.slice(5, comma);
    const payload = url.slice(comma + 1);
    return meta.endsWith(';base64') ? Buffer.from(payload, 'base64') : Buffer.from(decodeURIComponent(payload), 'utf8');
  }
  const response = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`Bild nicht ladbar (${response.status}): ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

/** Breite, für die die Koordinaten der Leseausschnitte gelten. */
const OCR_BASE_WIDTH = 630;
/** Höchste Auflösung, in der ausgeschnitten wird. So viel schickt die App. */
export const OCR_MAX_WIDTH = 1260;

/**
 * Ausschnitte für die Texterkennung: Namenszeile oben, Nummernzeile unten.
 * Vergrößert, in Graustufen, kontrastgestreckt und immer als dunkle Schrift auf
 * hellem Grund, weil Tesseract so am zuverlässigsten liest. Ist der Ausschnitt
 * überwiegend dunkel (helle Schrift), wird er umgekehrt.
 */
export async function ocrRegions(
  input: Buffer,
): Promise<{ top: Buffer; bottom: Buffer; numberLeft: Buffer; numberRight: Buffer; lower: Buffer }> {
  // Erst auf Normgröße bringen und als eigenes Bild ablegen, dann ausschneiden. Die
  // Koordinaten gelten für 630 × 880. Schickt die App mehr Auflösung (bis 1.260
  // Pixel Breite), wird in dieser Auflösung ausgeschnitten: Die Ausschnitte haben
  // dieselbe Größe, enthalten aber echte Bildpunkte statt hochgerechneter. Das
  // zählt vor allem für die winzige Nummer alter Karten.
  const meta = await sharp(input, { failOn: 'none' }).metadata();
  // Ab EXIF-Ausrichtung 5 ist das Bild um 90 Grad gedreht gespeichert.
  const inputWidth = ((meta.orientation ?? 1) >= 5 ? meta.height : meta.width) ?? OCR_BASE_WIDTH;
  const oriented = sharp(input, { failOn: 'none' }).rotate();
  const factor = Math.min(OCR_MAX_WIDTH, Math.max(OCR_BASE_WIDTH, inputWidth)) / OCR_BASE_WIDTH;
  const cardWidth = Math.round(OCR_BASE_WIDTH * factor);
  const cardHeight = Math.round(880 * factor);
  const card = await oriented.resize(cardWidth, cardHeight, { fit: 'fill' }).png().toBuffer();
  const prepare = async (top: number, height: number, left = 0, width = 630, scale = 2) => {
    const box = {
      left: Math.round(left * factor),
      top: Math.round(top * factor),
      width: Math.round(width * factor),
      height: Math.round(height * factor),
    };
    box.width = Math.min(box.width, cardWidth - box.left);
    box.height = Math.min(box.height, cardHeight - box.top);
    const gray = await sharp(card)
      .extract(box)
      .resize({ width: width * scale })
      .greyscale()
      .normalise()
      .png()
      .toBuffer();
    // Heller oder dunkler Hintergrund? Der Median trifft den Hintergrund; der
    // Mittelwert kippt, wenn viel schwarze Schrift oder ein Rand im Ausschnitt liegt.
    const { data } = await sharp(gray).raw().toBuffer({ resolveWithObject: true });
    const histogram = new Uint32Array(256);
    for (const value of data) histogram[value]! += 1;
    let seen = 0;
    let median = 0;
    while (median < 255 && (seen += histogram[median]!) < data.length / 2) median += 1;
    // Nur bei wirklich dunklem Hintergrund umkehren (Karten mit schwarzem Rahmen).
    // Fotos unter Zimmerlicht liegen oft um 90; dort ist die Schrift trotzdem dunkler.
    const dark = median < 70;
    // Ohne sharpen(): In dieser sharp-Version macht es ein umgekehrtes Graubild schwarz.
    return (dark ? sharp(gray).negate({ alpha: false }) : sharp(gray)).toColourspace('b-w').png().toBuffer();
  };
  // Die Nummer ist winzig: eigene, stärker vergrößerte Ausschnitte. Links unten
  // steht sie bei neueren und japanischen Karten, rechts unten bei älteren.
  // `lower`: die untere Hälfte mit Attacken, Fähigkeiten, Illustrator, Copyright
  // und Nummer, für die zweite Stufe der Erkennung (siehe identify.ts).
  const [top, bottom, numberLeft, numberRight, lower] = await Promise.all([
    prepare(14, 104),
    prepare(752, 112),
    prepare(800, 66, 0, 300, 4),
    prepare(812, 64, 420, 210, 4),
    prepare(430, 450),
  ]);
  return { top, bottom, numberLeft, numberRight, lower };
}

/**
 * Schwarz-Weiß mit örtlicher Schwelle: Jeder Bildpunkt wird mit seiner
 * Umgebung verglichen statt mit einem festen Wert. Hilft bei Fotos unter
 * Zimmerlicht, wo Schrift und Hintergrund nah beieinander liegen und ein
 * heller Kartenrand jede feste Schwelle verschiebt.
 */
export async function adaptiveThreshold(region: Buffer, sigma = 10, offset = 10): Promise<Buffer> {
  const gray = await sharp(region).greyscale().raw().toBuffer({ resolveWithObject: true });
  const local = await sharp(region).greyscale().blur(sigma).raw().toBuffer();
  const out = Buffer.alloc(gray.data.length);
  for (let i = 0; i < out.length; i += 1) out[i] = gray.data[i]! < local[i]! - offset ? 0 : 255;
  return sharp(out, { raw: { width: gray.info.width, height: gray.info.height, channels: 1 } }).png().toBuffer();
}

/** Verkleinert einen Ausschnitt; die stark vergrößerte Nummer liest der Modus `sparse` halb so groß besser. */
export async function shrink(region: Buffer, factor: number): Promise<Buffer> {
  const { width } = await sharp(region).metadata();
  return sharp(region).resize({ width: Math.max(1, Math.round((width ?? 1) * factor)) }).png().toBuffer();
}

/** Umgekehrte Fassung eines Ausschnitts, falls die Helligkeit falsch eingeschätzt wurde. */
export async function invert(region: Buffer): Promise<Buffer> {
  return sharp(region).negate({ alpha: false }).png().toBuffer();
}

/** Schwarz-Weiß-Fassung eines Ausschnitts. Hilft Tesseract bei Rauschen und Verläufen. */
export function binarize(region: Buffer, level: number): Promise<Buffer> {
  return sharp(region).threshold(level).png().toBuffer();
}
