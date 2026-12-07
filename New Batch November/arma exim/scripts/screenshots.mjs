import { chromium } from 'playwright-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:4173';

const browser = await chromium.launch({ executablePath: EDGE, headless: true });

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(BASE + '/', { waitUntil: 'networkidle' });
await desktop.evaluate(async () => {
  await new Promise((resolve) => {
    let y = 0;
    const step = () => {
      y += 700;
      window.scrollTo(0, y);
      if (y < document.body.scrollHeight) setTimeout(step, 90);
      else resolve();
    };
    step();
  });
  window.scrollTo(0, 0);
});
await desktop.waitForTimeout(1200);
await desktop.screenshot({ path: 'screenshots/desktop-full.png', fullPage: true });
await desktop.screenshot({ path: 'screenshots/desktop-hero.png' });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(BASE + '/', { waitUntil: 'networkidle' });
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: 'screenshots/mobile-hero.png' });
await mobile.locator('.navbar__burger').click();
await mobile.waitForTimeout(600);
await mobile.screenshot({ path: 'screenshots/mobile-menu.png' });

await browser.close();
console.log('screenshots saved');
