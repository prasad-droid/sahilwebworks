/* Visual QA helper — screenshots the site with headless Chrome.
   Run: node scripts/shoot.mjs  (dev server must be running on :5173) */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.env.URL || 'http://localhost:5173/';
const OUT = path.resolve('shots');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

fs.mkdirSync(OUT, { recursive: true });

const errors = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
});

const page = await browser.newPage();
page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));
page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

/* ------------------------------- desktop -------------------------------- */
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: 'networkidle0', timeout: 60000 });
await sleep(1200);

const sections = ['home', 'about', 'products', 'why-us', 'product-info', 'testimonials', 'contact'];
for (const id of sections) {
  await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' });
  }, id);
  await sleep(1100);
  await page.screenshot({ path: path.join(OUT, `desktop-${id}.png`) });
}

// footer
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
await sleep(1100);
await page.screenshot({ path: path.join(OUT, 'desktop-footer.png') });

// full page (overview)
await page.evaluate(() => window.scrollTo(0, 0));
await sleep(600);
await page.screenshot({ path: path.join(OUT, 'desktop-full.png'), fullPage: true });

/* --------------------------- cart interaction --------------------------- */
await page.evaluate(() => {
  document.getElementById('products')?.scrollIntoView({ behavior: 'instant' });
});
await sleep(700);
const addBtn = await page.evaluateHandle(() =>
  [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Add to Cart')
);
if (addBtn && addBtn.asElement()) {
  await addBtn.asElement().click();
  await sleep(900);
  await page.screenshot({ path: path.join(OUT, 'desktop-cart.png') });
  await page.keyboard.press('Escape');
  await sleep(500);
}

/* ------------------------------- tablet --------------------------------- */
await page.setViewport({ width: 834, height: 1100, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: 'networkidle0' });
await sleep(1200);
await page.screenshot({ path: path.join(OUT, 'tablet-home.png') });
await page.evaluate(() => document.getElementById('products')?.scrollIntoView({ behavior: 'instant' }));
await sleep(1000);
await page.screenshot({ path: path.join(OUT, 'tablet-products.png') });

/* -------------------------------- mobile -------------------------------- */
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true });
await page.goto(URL, { waitUntil: 'networkidle0' });
await sleep(1200);
await page.screenshot({ path: path.join(OUT, 'mobile-home.png') });

// mobile menu
await page.evaluate(() => document.querySelector('.navbar__burger').click());
await sleep(800);
await page.screenshot({ path: path.join(OUT, 'mobile-menu.png') });
await page.evaluate(() => document.querySelector('.navbar__burger').click());
await sleep(500);

for (const id of ['products', 'product-info', 'testimonials', 'contact']) {
  await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    if (el) window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' });
  }, id);
  await sleep(1000);
  await page.screenshot({ path: path.join(OUT, `mobile-${id}.png`) });
}

// mobile cart
await page.evaluate(() => {
  const b = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'Add to Cart');
  b?.click();
});
await sleep(900);
await page.screenshot({ path: path.join(OUT, 'mobile-cart.png') });

await browser.close();

console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'No console/page errors.');
console.log(`Screenshots written to ${OUT}`);
