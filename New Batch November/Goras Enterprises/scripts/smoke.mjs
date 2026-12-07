import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

mkdirSync('/tmp/opencode/shots', { recursive: true });

const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
});

const page = await browser.newPage();
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push('CONSOLE: ' + msg.text());
});
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message));

await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise((r) => setTimeout(r, 3500));

const bodyText = await page.evaluate(() => document.body.innerText);
console.log('BODY TEXT (first 1200):', bodyText.slice(0, 1200));

const sections = await page.evaluate(() =>
  ['home', 'about', 'products', 'services', 'why-choose-us', 'industries', 'quality', 'certificates', 'testimonials', 'contact'].map(
    (id) => `${id}:${!!document.getElementById(id)}`
  )
);
console.log('SECTIONS:', sections.join(' '));

const h1Count = await page.evaluate(() => document.querySelectorAll('h1').length);
const imgCount = await page.evaluate(() => document.querySelectorAll('img').length);
const altOk = await page.evaluate(() =>
  Array.from(document.querySelectorAll('img')).every((img) => (img.alt || '').trim().length > 0)
);
console.log('H1 COUNT:', h1Count, 'IMGS:', imgCount, 'ALL_IMGS_HAVE_ALT:', altOk);

await page.screenshot({ path: '/tmp/opencode/shots/hero.png' });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.35));
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: '/tmp/opencode/shots/mid.png' });

console.log('ERRORS:', JSON.stringify(errors, null, 2));

await browser.close();
process.exit(0);
