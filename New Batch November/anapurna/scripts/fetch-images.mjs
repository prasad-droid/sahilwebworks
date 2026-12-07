/**
 * Downloads high-quality food & lifestyle photography from Wikimedia Commons
 * into public/images with descriptive filenames.
 *
 * The client-supplied Google Drive assets were inaccessible (sign-in / 404),
 * so we fall back to freely-licensed stock photography as instructed.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'public/images');
const UA = 'AnnapurnaHomemadePremixSite/1.0 (contact: anjaliwaghdhare2112@gmail.com)';

/** slot name -> array of search terms (tried in order) */
const SLOTS = [
  // Products
  { name: 'product-idli', terms: ['idli chutney sambar', 'idli breakfast', 'steamed idli'] },
  { name: 'product-dosa', terms: ['masala dosa', 'dosa chutney', 'plain dosa'] },
  { name: 'product-gulabjamun', terms: ['gulab jamun', 'gulabjamun sweet'] },
  { name: 'product-upma', terms: ['upma', 'uppittu', 'rava upma'] },
  { name: 'product-jalebi', terms: ['jalebi', 'jalebi sweet'] },
  { name: 'product-pasta', terms: ['pasta dish', 'spaghetti pasta meal', 'pasta with sauce'] },
  // Hero collage (distinct from product cards)
  { name: 'hero-thali', terms: ['south indian thali', 'indian food thali', 'indian breakfast spread'] },
  { name: 'hero-sweets', terms: ['indian sweets platter', 'indian mithai', 'assorted indian sweets'] },
  { name: 'hero-filter-coffee', terms: ['south indian filter coffee', 'indian chai tea cup'] },
  // About
  { name: 'about-kitchen', terms: ['indian kitchen cooking', 'indian home cooking stove', 'cooking spices india'] },
  // How it works
  { name: 'step-choose', terms: ['spice powders bowls', 'indian spices flat lay', 'masala powders'] },
  { name: 'step-mix', terms: ['mixing batter bowl', 'batter preparation cooking', 'mixing dough bowl'] },
  { name: 'step-enjoy', terms: ['serving indian food plate', 'indian food served plate', 'eating indian food'] },
  // Audience
  { name: 'audience-woman', terms: ['indian woman cooking', 'woman cooking kitchen india', 'indian woman kitchen'] },
  { name: 'audience-students', terms: ['indian students studying', 'students classroom india', 'student studying books'] },
  { name: 'audience-professional', terms: ['indian office worker', 'businessman india office', 'professional working laptop'] },
  { name: 'audience-family', terms: ['indian family eating', 'indian family meal', 'family dining india'] },
  // Contact / brand
  { name: 'contact-food', terms: ['indian sweets shop', 'indian food restaurant counter', 'indian snack platter'] },
];

async function searchCommons(term, limit = 12) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: term,
    gsrnamespace: '6',
    gsrlimit: String(limit),
    prop: 'imageinfo',
    iiprop: 'url|mime|size',
    iiurlwidth: '1600',
    format: 'json',
    origin: '*',
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params}`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`search ${res.status} for "${term}"`);
  const json = await res.json();
  const pages = json?.query?.pages ? Object.values(json.query.pages) : [];
  return pages
    .sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      return {
        title: p.title,
        mime: info.mime,
        width: info.width,
        height: info.height,
        thumb: info.thumburl,
        desc: info.descriptionurl,
      };
    })
    .filter(Boolean);
}

function isGoodCandidate(c) {
  if (!c.mime || !['image/jpeg', 'image/png'].includes(c.mime)) return false;
  if (!c.thumb) return false;
  if ((c.width ?? 0) < 900 || (c.height ?? 0) < 600) return false;
  // skip likely diagrams / maps / charts
  const t = c.title.toLowerCase();
  if (/\b(map|diagram|chart|logo|icon|coat of arms|flag|poster|stamp|scan|graph)\b/.test(t)) return false;
  if (/\.(svg|gif)$/.test(t)) return false;
  return true;
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 20000) throw new Error('file too small, likely not a photo');
  await writeFile(dest, buf);
  return buf.length;
}

async function run() {
  await mkdir(OUT_DIR, { recursive: true });
  const report = [];
  for (const slot of SLOTS) {
    const dest = path.join(OUT_DIR, `${slot.name}.jpg`);
    if (existsSync(dest)) {
      report.push(`SKIP ${slot.name} (exists)`);
      continue;
    }
    let done = false;
    for (const term of slot.terms) {
      if (done) break;
      try {
        const results = await searchCommons(term);
        for (const c of results) {
          if (!isGoodCandidate(c)) continue;
          try {
            const size = await download(c.thumb, dest);
            report.push(`OK   ${slot.name}  <- "${term}" :: ${c.title} (${(size / 1024).toFixed(0)} KB)`);
            done = true;
            break;
          } catch (err) {
            report.push(`     retry-next candidate for ${slot.name}: ${err.message}`);
          }
        }
      } catch (err) {
        report.push(`     search failed for ${slot.name} / "${term}": ${err.message}`);
      }
    }
    if (!done) report.push(`FAIL ${slot.name}`);
    // be polite to the API
    await new Promise((r) => setTimeout(r, 400));
  }
  console.log(report.join('\n'));
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
