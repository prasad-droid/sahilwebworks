/**
 * SHANEXO website QA — runs against the vite preview server (localhost:4173).
 * Checks: layout overflow, image loading, navigation, scrollspy, reveal
 * animations, mobile menu, and the inquiry form (validation + WhatsApp handoff).
 */
import puppeteer from 'puppeteer-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = 'http://localhost:4173/';
const results = [];
const ok = (name, pass, detail = '') =>
  results.push({ name, pass: Boolean(pass), detail });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--no-first-run', '--disable-gpu'],
});

async function newPage(width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  page.__errors = [];
  page.on('pageerror', (e) => page.__errors.push(`pageerror: ${e.message}`));
  page.on('console', (msg) => {
    if (msg.type() === 'error') page.__errors.push(`console: ${msg.text()}`);
  });
  await page.evaluateOnNewDocument(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(String(url));
      return null;
    };
  });
  await page.goto(URL, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));
  return page;
}

/* ------------------------------------------------------------------ */
/* Desktop                                                             */
/* ------------------------------------------------------------------ */
const desk = await newPage(1440, 900);

const dLayout = await desk.evaluate(() => ({
  inner: window.innerWidth,
  scroll: document.documentElement.scrollWidth,
  active: document.querySelector('.header__link.is-active span')?.textContent,
  burgerDisplay: getComputedStyle(document.querySelector('.header__burger')).display,
  navVisible: getComputedStyle(document.querySelector('.header__nav')).visibility,
  anchorsOk: [...document.querySelectorAll('a[href^="#"]')].every((a) =>
    document.getElementById(a.getAttribute('href').slice(1))
  ),
  h1Count: document.querySelectorAll('h1').length,
  sections: [...document.querySelectorAll('section[id]')].map((s) => s.id),
}));

ok('desktop: no horizontal overflow', dLayout.scroll <= dLayout.inner, `${dLayout.scroll}/${dLayout.inner}`);
ok('desktop: scrollspy starts on Home', dLayout.active === 'Home', String(dLayout.active));
ok('desktop: burger hidden', dLayout.burgerDisplay === 'none', dLayout.burgerDisplay);
ok('desktop: all in-page anchors resolve', dLayout.anchorsOk);
ok('desktop: exactly one h1', dLayout.h1Count === 1, String(dLayout.h1Count));
ok('desktop: sections present', dLayout.sections.join(',') === 'home,about,products,markets,why,contact', dLayout.sections.join(','));

// Reveal animations fire while scrolling
await desk.evaluate(async () => {
  for (let y = 0; y <= document.body.scrollHeight; y += 700) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  window.scrollTo(0, document.body.scrollHeight);
});
await new Promise((r) => setTimeout(r, 900));
const reveal = await desk.evaluate(() => ({
  total: document.querySelectorAll('[data-reveal]').length,
  visible: document.querySelectorAll('[data-reveal].is-visible').length,
}));
ok('desktop: reveal animations trigger', reveal.total === reveal.visible, `${reveal.visible}/${reveal.total}`);

// All images (incl. lazy ones now in view) have loaded successfully
const imgCheck = await desk.evaluate(async () => {
  await Promise.all(
    [...document.images].map((i) =>
      i.complete
        ? null
        : new Promise((res) => {
            i.onload = i.onerror = res;
          })
    )
  );
  return [...document.images].map((i) => ({
    src: (i.currentSrc || i.src).split('/').pop(),
    loaded: i.complete && i.naturalWidth > 0,
  }));
});
ok(
  'desktop: all images loaded',
  imgCheck.length > 0 && imgCheck.every((i) => i.loaded),
  JSON.stringify(imgCheck.filter((i) => !i.loaded))
);

// Scrollspy after scrolling to contact
const activeAtContact = await desk.evaluate(
  () => document.querySelector('.header__link.is-active span')?.textContent
);
ok('desktop: scrollspy highlights Contact at bottom', activeAtContact === 'Contact Us', String(activeAtContact));

// Product CTA pre-fills the form and scrolls to contact
await desk.evaluate(() => window.scrollTo(0, 0));
await new Promise((r) => setTimeout(r, 300));
await desk.evaluate(() => {
  const cards = [...document.querySelectorAll('.product-card')];
  const tote = cards.find((c) => c.textContent.includes('Tote Bags'));
  tote.querySelector('a.product-card__cta').click();
});
await new Promise((r) => setTimeout(r, 900));
const prefill = await desk.evaluate(() => ({
  product: document.getElementById('c-product').value,
  inView: document.getElementById('contact').getBoundingClientRect().top < window.innerHeight,
}));
ok('desktop: product CTA pre-selects product', prefill.product === 'Tote Bags', prefill.product);
ok('desktop: product CTA scrolls to contact', prefill.inView);

// Empty submit -> validation errors
await desk.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await desk.click('.contact__form button[type="submit"]');
await new Promise((r) => setTimeout(r, 300));
const errCount = await desk.evaluate(
  () => document.querySelectorAll('.field__error').length
);
const noPopup = await desk.evaluate(() => window.__opened.length === 0);
ok('desktop: empty submit shows validation errors', errCount >= 5, String(errCount));
ok('desktop: invalid submit does not open WhatsApp', noPopup);

// Invalid email specifically
await desk.type('#c-email', 'not-an-email');
await desk.click('.contact__form button[type="submit"]');
await new Promise((r) => setTimeout(r, 250));
const emailErr = await desk.evaluate(
  () => document.getElementById('error-email')?.textContent || ''
);
ok('desktop: invalid email rejected', /valid email/i.test(emailErr), emailErr);

// Valid submit -> WhatsApp URL with all fields
await desk.type('#c-name', 'Ravi Sharma');
await desk.type('#c-company', 'Sample Traders');
await desk.evaluate(() => {
  const set = (id, v) => {
    const el = document.getElementById(id);
    const proto = Object.getPrototypeOf(el);
    const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;
    setter.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  };
  set('c-email', 'ravi@sampletraders.com');
  set('c-phone', '+91 9876543210');
  set('c-product', 'Both');
  set('c-type', 'Export');
  set('c-message', 'Please share your tote bag and agarbatti catalogue for bulk supply.');
});
await desk.click('.contact__form button[type="submit"]');
await new Promise((r) => setTimeout(r, 400));
const submitted = await desk.evaluate(() => ({
  opened: window.__opened,
  status: document.querySelector('.contact__status')?.textContent || '',
  errors: document.querySelectorAll('.field__error').length,
}));
const waUrl = submitted.opened[0] || '';
const decoded = decodeURIComponent(waUrl);
ok('desktop: valid submit opens WhatsApp', waUrl.startsWith('https://wa.me/919082936747?text='));
ok('desktop: WhatsApp message includes fields', ['Ravi Sharma', 'Sample Traders', 'ravi@sampletraders.com', '+91 9876543210', 'Both', 'Export'].every((f) => decoded.includes(f)), decoded.slice(0, 300));
ok('desktop: success status shown', submitted.status.includes('Send'), submitted.status.slice(0, 80));
ok('desktop: no errors left after valid submit', submitted.errors === 0, String(submitted.errors));

ok('desktop: no console/page errors', desk.__errors.length === 0, desk.__errors.join(' | '));
await desk.close();

/* ------------------------------------------------------------------ */
/* Mobile                                                              */
/* ------------------------------------------------------------------ */
const mob = await newPage(390, 844);

const mLayout = await mob.evaluate(() => {
  const overflow = [...document.querySelectorAll('body *')]
    .map((el) => {
      const r = el.getBoundingClientRect();
      return {
        cls: (el.className && String(el.className).slice(0, 60)) || el.tagName,
        right: Math.round(r.right),
        left: Math.round(r.left),
        w: Math.round(r.width),
      };
    })
    .filter((r) => r.right > window.innerWidth + 1 || r.left < -1)
    .sort((a, b) => b.right - a.right)
    .slice(0, 12);
  return {
    inner: window.innerWidth,
    scroll: document.documentElement.scrollWidth,
    bodyScroll: document.body.scrollWidth,
    burger: getComputedStyle(document.querySelector('.header__burger')).display,
    overflow,
  };
});

ok('mobile: no horizontal overflow', mLayout.scroll <= mLayout.inner, `scroll=${mLayout.scroll} inner=${mLayout.inner}`);
ok('mobile: burger visible', mLayout.burger !== 'none', mLayout.burger);
if (mLayout.scroll > mLayout.inner) {
  console.log('OVERFLOW ELEMENTS:', JSON.stringify(mLayout.overflow, null, 2));
}

// Open menu, verify links, close on click
await mob.click('.header__burger');
await new Promise((r) => setTimeout(r, 450));
const menuOpen = await mob.evaluate(() => {
  const nav = document.querySelector('.header__nav');
  const r = nav.getBoundingClientRect();
  return {
    open: nav.classList.contains('is-open'),
    visible: getComputedStyle(nav).visibility,
    height: Math.round(r.height),
    expanded: document.querySelector('.header__burger').getAttribute('aria-expanded'),
  };
});
ok('mobile: menu opens', menuOpen.open && menuOpen.visible === 'visible', JSON.stringify(menuOpen));
ok('mobile: aria-expanded true', menuOpen.expanded === 'true', menuOpen.expanded);

await mob.evaluate(() => {
  [...document.querySelectorAll('.header__link')].find((a) =>
    a.textContent.includes('About Us')
  ).click();
});
await new Promise((r) => setTimeout(r, 700));
const afterNav = await mob.evaluate(() => ({
  open: document.querySelector('.header__nav').classList.contains('is-open'),
  aboutTop: Math.round(document.getElementById('about').getBoundingClientRect().top),
}));
ok('mobile: menu closes after navigation', !afterNav.open);
ok('mobile: About section scrolled into view', afterNav.aboutTop >= 0 && afterNav.aboutTop < 200, String(afterNav.aboutTop));

// Buttons full-width on small screens, contact form single column
const mDetails = await mob.evaluate(() => ({
  heroBtnW: Math.round(document.querySelector('.hero__actions .btn').getBoundingClientRect().width),
  heroColW: Math.round(document.querySelector('.hero__content').getBoundingClientRect().width),
  formRowCols: getComputedStyle(document.querySelector('.field-row')).gridTemplateColumns,
  productCols: getComputedStyle(document.querySelector('.products__grid')).gridTemplateColumns,
  channelCols: getComputedStyle(document.querySelector('.channels__grid')).gridTemplateColumns,
}));
ok('mobile: hero buttons full width', Math.abs(mDetails.heroBtnW - mDetails.heroColW) < 2, JSON.stringify(mDetails));
ok('mobile: form single column', mDetails.formRowCols.split(' ').length === 1, mDetails.formRowCols);
ok('mobile: products single column', mDetails.productCols.split(' ').length === 1, mDetails.productCols);
ok('mobile: channels single column', mDetails.channelCols.split(' ').length === 1, mDetails.channelCols);

ok('mobile: no console/page errors', mob.__errors.length === 0, mob.__errors.join(' | '));
await mob.close();

/* ------------------------------------------------------------------ */
/* Tablet                                                              */
/* ------------------------------------------------------------------ */
const tab = await newPage(768, 1024);
const tLayout = await tab.evaluate(() => ({
  inner: window.innerWidth,
  scroll: document.documentElement.scrollWidth,
  burger: getComputedStyle(document.querySelector('.header__burger')).display,
}));
ok('tablet: no horizontal overflow', tLayout.scroll <= tLayout.inner, `${tLayout.scroll}/${tLayout.inner}`);
ok('tablet: burger visible', tLayout.burger !== 'none', tLayout.burger);
ok('tablet: no console/page errors', tab.__errors.length === 0, tab.__errors.join(' | '));
await tab.close();

await browser.close();

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */
let failed = 0;
for (const r of results) {
  if (!r.pass) failed++;
  console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? `  [${r.detail}]` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
