/** Capture full-page screenshots at true viewport widths via puppeteer. */
import puppeteer from 'puppeteer-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = 'http://localhost:4173/';
const OUT = process.argv[2] || 'C:\\Users\\Jay\\AppData\\Local\\Temp\\opencode';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-first-run', '--disable-gpu'],
});

async function shot(width, height, name) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.goto(URL, { waitUntil: 'networkidle0' });
  // trigger reveal animations across the whole page
  await page.evaluate(async () => {
    for (let y = 0; y <= document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: `${OUT}\\${name}.png`, fullPage: true });
  const metrics = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    inner: window.innerWidth,
    burger: getComputedStyle(document.querySelector('.header__burger')).display,
    height: document.documentElement.scrollHeight,
  }));
  console.log(name, JSON.stringify(metrics));
  await page.close();
}

await shot(1440, 900, 'shot_desk');
await shot(390, 844, 'shot_mob');
await shot(768, 1024, 'shot_tab');

await browser.close();
