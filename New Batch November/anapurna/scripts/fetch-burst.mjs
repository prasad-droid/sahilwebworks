/** Downloads specific Burst (Shopify free) photos into public/images. */
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'public/images');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';

const PHOTOS = [
  // slot -> burst slug
  ['about-kitchen', 'ready-to-work-in-the-kitchen'],
  ['step-choose', 'assorted-cooking-spices-in-spoons'],
  ['step-mix', 'kitchen-whisk-tool-in-hand'],
  ['step-enjoy', 'people-enjoy-asian-cuisine-together'],
  ['audience-woman', 'a-woman-with-a-bowl-of-tomatoes-and-peppers'],
  ['audience-students', 'students-meet-and-study'],
  ['audience-professional', 'modern-woman-at-laptop-working'],
  ['audience-family', 'family-restaurant-meals-on-table'],
];

async function run() {
  await mkdir(OUT_DIR, { recursive: true });
  for (const [slot, slug] of PHOTOS) {
    const url = `https://burst.shopifycdn.com/photos/${slug}.jpg?width=1400&format=pjpg&exif=0&iptc=0`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 30000) throw new Error(`too small: ${buf.length}`);
      const dest = path.join(OUT_DIR, `${slot}.jpg`);
      await writeFile(dest, buf);
      console.log(`OK   ${slot} <- ${slug} (${(buf.length / 1024).toFixed(0)} KB)`);
    } catch (err) {
      console.log(`FAIL ${slot} <- ${slug}: ${err.message}`);
    }
    await new Promise((r) => setTimeout(r, 300));
  }
}
run();
