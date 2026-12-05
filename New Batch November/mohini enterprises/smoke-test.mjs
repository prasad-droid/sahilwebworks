import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const html = renderToString(React.createElement(App));

  const checks = [
    ['H1 hero heading', html.includes('Pure Goodness. Natural Quality. Trusted Taste.')],
    ['Hero supporting text', html.includes('carefully selected natural food products')],
    ['About heading', html.includes('Bringing Natural Goodness to Every Home')],
    ['Mission card', html.includes('Our Mission')],
    ['Vision card', html.includes('Our Vision')],
    ['Values grid', html.includes('Authenticity')],
    ['Products heading', html.includes('Discover Our Natural Goodness')],
    ['Product: Desi Cow Ghee', html.includes('Premium Desi Cow Ghee')],
    ['Product: Organic Honey', html.includes('Natural Organic Honey')],
    ['WhatsApp product link (ghee)', html.includes('Premium%20Desi%20Cow%20Ghee')],
    ['WhatsApp product link (honey)', html.includes('Natural%20Organic%20Honey')],
    ['WhatsApp generic link', (html.match(/wa\.me\/919307047921/g) || []).length >= 4],
    ['Why choose heading', html.includes('Why Choose Mohini Enterprises?')],
    ['Why cards (6)', (html.match(/why-card/g) || []).length >= 6],
    ['Testimonials heading', html.includes('Trusted by Customers. Built on Quality.')],
    ['Testimonials placeholder (no fake reviews)', html.includes('Customer Stories Coming Soon')],
    ['Contact heading', html.includes("Let&#x27;s Connect Over Quality.") || html.includes("Let's Connect Over Quality.")],
    ['Phone tel link', html.includes('tel:+918999738779')],
    ['WhatsApp contact link', html.includes('https://wa.me/919307047921')],
    ['Email link', html.includes('mailto:ingalevijay6419@gmail.com')],
    ['Enquiry form present', html.includes('Send Us an Enquiry')],
    ['Form field: fullName', html.includes('id="fullName"')],
    ['Form field: email', html.includes('id="email"')],
    ['Form field: phone', html.includes('id="phone"')],
    ['Form field: country', html.includes('id="country"')],
    ['Form field: product select', html.includes('id="productInterestedIn"')],
    ['Form field: enquiry type', html.includes('id="enquiryType"')],
    ['Form field: message', html.includes('id="message"')],
    ['Footer tagline', html.includes('Quality You Can Trust')],
    ['Footer nav links', html.includes('Why Choose Us')],
    ['Footer legal placeholders', html.includes('Privacy Policy') && html.includes('Terms &amp; Conditions')],
    ['Back to top button', html.includes('Back to top')],
    ['Floating WhatsApp button', html.includes('Chat with Mohini Enterprises on WhatsApp')],
    ['Section id: home', html.includes('id="home"')],
    ['Section id: about', html.includes('id="about"')],
    ['Section id: products', html.includes('id="products"')],
    ['Section id: why-choose-us', html.includes('id="why-choose-us"')],
    ['Section id: testimonials', html.includes('id="testimonials"')],
    ['Section id: contact', html.includes('id="contact"')],
    ['Nav: Enquire Now CTA', html.includes('Enquire Now')],
    ['Hero CTA buttons', html.includes('Explore Our Products') && html.includes('Contact Us')],
    ['Logo alt/aria', html.includes('Mohini Enterprises - Home')],
    ['Images resolve to real assets', (html.match(/src="\/(src\/assets|assets)\//g) || []).length >= 4],
    ['All images have alt text', (html.match(/<img[^>]*alt="[^"]+"/g) || []).length === (html.match(/<img/g) || []).length],
  ];

  let failed = 0;
  for (const [name, ok] of checks) {
    if (!ok) failed += 1;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  }
  console.log(`\n${checks.length - failed}/${checks.length} checks passed`);
  if (failed > 0) process.exitCode = 1;
} finally {
  await server.close();
}
