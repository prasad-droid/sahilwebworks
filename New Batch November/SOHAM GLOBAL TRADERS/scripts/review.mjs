import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = path.resolve('public/images/candidates');
const OUT = path.resolve('public/images/review');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const groups = [
  ['a', ['c01', 'c02', 'c04', 'c07', 'c08', 'c09', 'c10', 'c11', 'c12']],
  ['b', ['c13', 'c15', 'c16', 'c18', 'c19', 'c03', 'c05', 'c06', 'c14']],
  ['c', ['c17', 'c25', 'c31', 'c34', 'c46', 'c47', 'c48', 'c49', 'c50']],
  ['d', ['c51', 'c52']],
];

const TILE = 340;
const PAD = 10;
const LABEL = 26;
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
      <text x="8" y="18" font-family="Arial" font-size="14" fill="#ffffff">${path.basename(file)} ${meta.width}x${meta.height}</text>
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
  const height = rows * (TILE + PAD) + PAD;
  const composites = tiles.map((t, i) => ({
    input: t,
    left: PAD + (i % COLS) * (TILE + PAD),
    top: PAD + Math.floor(i / COLS) * (TILE + PAD),
  }));
  const out = path.join(OUT, `review-${name}.jpg`);
  await sharp({ create: { width, height, channels: 3, background: '#E8DDC9' } })
    .composite(composites)
    .jpeg({ quality: 85 })
    .toFile(out);
  console.log(`WROTE ${out} (${tiles.length})`);
}
