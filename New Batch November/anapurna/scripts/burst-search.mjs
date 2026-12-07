/** Search Burst (Shopify free photos) and print candidate photo slugs. */
const q = process.argv.slice(2).join(' ') || 'family dinner';
const url = `https://burst.shopify.com/photos/search?q=${encodeURIComponent(q)}`;
const r = await fetch(url, {
  headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36' },
});
const t = await r.text();
console.log('status', r.status, 'len', t.length);
const slugs = [...t.matchAll(/burst\.shopifycdn\.com\/photos\/([a-z0-9\-]+)\.jpg/gi)].map((m) => m[1]);
console.log([...new Set(slugs)].slice(0, 30).join('\n'));
