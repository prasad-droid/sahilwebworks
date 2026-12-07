import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('public/images/candidates');
const OUT = path.resolve('public/images/review2');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const groups = [
  ['A', ['c01', 'c02', 'c04', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12']],
  ['B', ['c13', 'c15', 'c16', 'c18', 'c19', 'c03', 'c05', 'c06', 'c14']],
  ['C', ['c17', 'c25', 'c31', 'c34', 'c51', 'c52']],
];

const TILE = 320;
const PAD = 12;
const LABEL = 28;
const BANNER = 90;
const COLS = 3;

function findFile(base) {
  for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
    const p = path.join(DIR, base + ext);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

async function tile(file) {
  const meta = await sharp(file).rotate().metadata();
  const buf = await sharp(file).rotate().resize(TILE, TILE - LABEL, { fit: 'cover', position: 'attention' }).toBuffer();
  const svg = Buffer.from(
    `<svg width="${TILE}" height="${LABEL}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#294C3B"/>
      <text x="8" y="20" font-family="Arial" font-size="15" fill="#ffffff">${path.basename(file)} ${meta.width}x${meta.height}</text>
    </svg>`
  );
  return sharp({ create: { width: TILE, height: TILE, channels: 3, background: '#ffffff' } })
    .composite([{ input: buf, top: 0, left: 0 }, { input: svg, top: TILE - LABEL, left: 0 }])
    .jpeg({ quality: 82 })
    .toBuffer();
}

for (const [name, bases] of groups) {
  const tiles = [];
  for (const b of bases) {
    const f = findFile(b);
    if (!f) { console.log(`MISSING ${b}`); continue; }
    try { tiles.push(await tile(f)); } catch (e) { console.log(`ERR ${b} ${e.message}`); }
  }
  const rows = Math.ceil(tiles.length / COLS);
  const width = COLS * (TILE + PAD) + PAD;
  const height = BANNER + rows * (TILE + PAD) + PAD;
  const banner = Buffer.from(
    `<svg width="${width}" height="${BANNER}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#8A1C1C"/>
      <text x="${width / 2}" y="62" text-anchor="middle" font-family="Arial Black, Arial" font-size="56" font-weight="bold" fill="#ffffff">SHEET ${name}</text>
    </svg>`
  );
  const composites = tiles.map((t, i) => ({
    input: t,
    left: PAD + (i % COLS) * (TILE + PAD),
    top: BANNER + PAD + Math.floor(i / COLS) * (TILE + PAD),
  }));
  composites.push({ input: banner, left: 0, top: 0 });
  const out = path.join(OUT, `g-${name}.jpg`);
  await sharp({ create: { width, height, channels: 3, background: '#E8DDC9' } })
    .composite(composites)
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log(`WROTE ${out} (${tiles.length}) ${width}x${height}`);
}
