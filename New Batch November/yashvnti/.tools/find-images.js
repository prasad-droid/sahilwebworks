/* Dev helper: harvest candidate stock photo URLs from Pexels search pages.
   Usage: node .tools/find-images.js "millet grains" */
const { execFileSync } = require('child_process');

const query = process.argv.slice(2).join(' ');
if (!query) {
  console.error('usage: node find-images.js <query>');
  process.exit(1);
}

const url = 'https://www.pexels.com/search/' + encodeURIComponent(query) + '/';

const html = execFileSync('curl.exe', [
  '-s',
  '-L',
  '--max-time',
  '40',
  '-H',
  'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
  '-H',
  'Accept: text/html,application/xhtml+xml',
  url,
], { encoding: 'utf8', maxBuffer: 1024 * 1024 * 32 });

const seen = new Set();
const out = [];
const re = /https:\/\/images\.pexels\.com\/photos\/\d+\/[a-z0-9-]+\.(?:jpe?g|png)[^"'\s\\]*/g;
let m;
while ((m = re.exec(html))) {
  const clean = m[0].replace(/&amp;/g, '&').split('?')[0];
  if (seen.has(clean)) continue;
  seen.add(clean);
  out.push(clean);
}

// grab alt text nearby for context
const altRe = /alt="([^"]{5,140})"/g;
const alts = [];
let a;
while ((a = altRe.exec(html))) alts.push(a[1]);

console.log('query:', query, '| found:', out.length);
out.slice(0, 14).forEach((u, i) => console.log(String(i + 1).padStart(2) + '.', u, '||', alts[i] || ''));
