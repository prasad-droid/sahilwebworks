import { chromium } from 'playwright-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:4173';
const WIDTHS = [360, 390, 480, 640, 768, 1024, 1280, 1440, 1920];

const browser = await chromium.launch({ executablePath: EDGE, headless: true });
let failed = false;

for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const result = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    /* content containers must stay inside the viewport (hero decorations are
       intentionally clipped by .hero { overflow: hidden }) */
    widest: Array.from(
      document.querySelectorAll('.navbar__inner, main .container, .form, .products__grid, .footer__grid, .modal__dialog')
    )
      .map((el) => ({ tag: el.className?.toString?.().split(' ')[0] || el.tagName, right: Math.round(el.getBoundingClientRect().right) }))
      .filter((e) => e.right > window.innerWidth + 2)
      .slice(0, 3),
  }));
  const overflow = result.scrollWidth - result.innerWidth;
  const ok = overflow <= 2 && result.widest.length === 0;
  if (!ok) failed = true;
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  ${width}px  overflow=${overflow}px` +
      (result.widest.length ? `  offenders: ${JSON.stringify(result.widest)}` : '')
  );
  await page.close();
}

await browser.close();
console.log(failed ? '\nRESULT: FAILURES' : '\nRESULT: ALL PASS');
process.exit(failed ? 1 : 0);
