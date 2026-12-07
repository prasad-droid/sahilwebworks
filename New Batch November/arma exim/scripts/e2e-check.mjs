import { chromium } from 'playwright-core';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE = 'http://localhost:4173';

const results = [];
const check = (name, cond, extra = '') =>
  results.push(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);

const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('console', (m) => {
  if (m.type() === 'error') errors.push('console: ' + m.text());
});

await page.goto(BASE + '/', { waitUntil: 'networkidle' });

/* 1. Navbar transparent at top, solid on scroll */
check(
  'navbar transparent at top',
  !(await page.locator('header.navbar').evaluate((el) => el.classList.contains('navbar--solid')))
);
await page.evaluate(() => window.scrollTo(0, 600));
await page.waitForTimeout(500);
check(
  'navbar solid after scroll',
  await page.locator('header.navbar').evaluate((el) => el.classList.contains('navbar--solid'))
);

/* 2. Product modal */
await page.locator('.product-card').first().click();
await page.waitForTimeout(500);
check('modal opens on card click', await page.locator('[role="dialog"]').isVisible());
const modalTitle = await page.locator('#product-modal-title').textContent();
check('modal shows product name', modalTitle?.trim() === 'Rice', modalTitle?.trim());
const waHref = await page.locator('.modal__actions a').first().getAttribute('href');
check(
  'modal WhatsApp link includes product name',
  Boolean(waHref?.includes('Rice') && waHref?.includes('wa.me')),
  waHref?.slice(0, 70)
);
await page.keyboard.press('Escape');
await page.waitForTimeout(400);
check('modal closes on Escape', (await page.locator('[role="dialog"]').count()) === 0);

/* 3. "Send Inquiry" in modal pre-fills contact form */
await page.locator('.product-card').nth(2).click();
await page.waitForTimeout(400);
await page.locator('.modal__actions .btn--navy').click();
await page.waitForTimeout(900);
const selected = await page.locator('#product').inputValue();
check('enquire pre-fills product dropdown', selected === 'Fabrics', selected);

/* 4. Form validation on empty required fields */
await page.locator('#product').selectOption('');
await page.locator('button[type="submit"]').click();
await page.waitForTimeout(400);
const errCount = await page.locator('.form__error').count();
check('validation errors shown on empty submit', errCount >= 5, `${errCount} errors`);

/* 5. Valid submit opens WhatsApp (window.open intercepted) */
await page.evaluate(() => {
  window.__opened = [];
  window.open = (u) => {
    window.__opened.push(String(u));
    return null;
  };
});
await page.fill('#fullName', 'Test Buyer');
await page.fill('#email', 'buyer@example.com');
await page.fill('#phone', '+1 555 123 4567');
await page.fill('#country', 'Germany');
await page.selectOption('#product', 'Spices');
await page.fill('#quantity', '2 containers');
await page.locator('button[type="submit"]').click();
await page.waitForTimeout(500);
const opened = await page.evaluate(() => window.__opened);
check(
  'valid submit opens WhatsApp with inquiry',
  opened.some((u) => u.includes('wa.me/917020692104')),
  JSON.stringify(opened).slice(0, 100)
);
const status = await page.locator('.form__status').textContent();
check('honest status message (no fake success)', Boolean(status?.includes('WhatsApp')), status?.slice(0, 60));

/* 6. Nav link scrolls to section */
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.locator('.navbar__link', { hasText: 'Products' }).click();
await page.waitForTimeout(1200);
const nearProducts = await page
  .locator('#products')
  .evaluate((el) => Math.abs(el.getBoundingClientRect().top) < 160);
check('nav link scrolls to Products section', nearProducts);

/* 7. Mobile hamburger menu */
await page.setViewportSize({ width: 390, height: 844 });
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
check('burger visible on mobile', await page.locator('.navbar__burger').isVisible());
await page.locator('.navbar__burger').click();
await page.waitForTimeout(500);
check('mobile menu opens', await page.locator('.navbar__links--open').isVisible());
await page.locator('.navbar__link', { hasText: 'Contact Us' }).click();
await page.waitForTimeout(1200);
check(
  'mobile menu closes after link click',
  !(await page
    .locator('.navbar__links')
    .evaluate((el) => el.classList.contains('navbar__links--open')))
);

/* 8. Floating WhatsApp button */
const waFloat = await page.locator('.wa-float').getAttribute('href');
check(
  'floating WhatsApp button has default inquiry message',
  Boolean(waFloat?.includes('wa.me/917020692104') && waFloat?.includes('Hello%20ARMA%20EXIM')),
  waFloat?.slice(0, 80)
);

/* 9. Console / runtime errors */
check('no console or page errors', errors.length === 0, errors.join(' | '));

await browser.close();
console.log(results.join('\n'));
console.log(results.some((r) => r.startsWith('FAIL')) ? '\nRESULT: FAILURES' : '\nRESULT: ALL PASS');
