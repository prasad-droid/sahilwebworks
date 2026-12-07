import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('public/images/candidates');
const OUT = path.resolve('public/images/sheets');
fs.mkdirSync(OUT, { recursive: true });

const files = fs
  .readdirSync(DIR)
  .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
  .sort();

const TILE = 320;
const PAD = 10;
const LABEL = 26;
const COLS = 5;
const ROWS = 4;
const PER = COLS * ROWS;

async function fileToTile(file) {
  const p = path.join(DIR, file);
  try {
    const img = sharp(p).rotate();
    const meta = await img.metadata();
    const buf = await img
      .resize(TILE, TILE - LABEL, { fit: 'cover', position: 'attention' })
      .toBuffer();
    const svg = Buffer.from(
      `<svg width="${TILE}" height="${LABEL}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#294C3B"/>
        <text x="8" y="18" font-family="Arial" font-size="14" fill="#ffffff">${file} ${meta.width}x${meta.height}</text>
      </svg>`
    );
    return await sharp({ create: { width: TILE, height: TILE, channels: 3, background: '#ffffff' } })
      .composite([{ input: buf, top: 0, left: 0 }, { input: svg, top: TILE - LABEL, left: 0 }])
      .jpeg({ quality: 82 })
      .toBuffer();
  } catch (e) {
    console.log(`ERR ${file}: ${e.message}`);
    return null;
  }
}

for (let s = 0; s * PER < files.length; s++) {
  const chunk = files.slice(s * PER, (s + 1) * PER);
  const tiles = [];
  for (const f of chunk) {
    const t = await fileToTile(f);
    if (t) tiles.push({ f, t });
  }
  const rows = Math.ceil(tiles.length / COLS);
  const width = COLS * (TILE + PAD) + PAD;
  const height = rows * (TILE + PAD) + PAD;
  const composites = tiles.map((x, i) => ({
    input: x.t,
    left: PAD + (i % COLS) * (TILE + PAD),
    top: PAD + Math.floor(i / COLS) * (TILE + PAD),
  }));
  const out = path.join(OUT, `sheet-${s + 1}.jpg`);
  await sharp({ create: { width, height, channels: 3, background: '#E8DDC9' } })
    .composite(composites)
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log(`WROTE ${out} (${tiles.length} tiles)`);
}
