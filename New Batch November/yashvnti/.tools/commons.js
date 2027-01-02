/* Dev helper: search Wikimedia Commons for bitmap files.
   Usage: node .tools/commons.js "search terms" [limit] */
const { execFileSync } = require('child_process');

const query = process.argv[2];
const limit = process.argv[3] || 10;
if (!query) {
  console.error('usage: node commons.js <query> [limit]');
  process.exit(1);
}

const url =
  'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=' +
  encodeURIComponent('filetype:bitmap ' + query) +
  '&gsrnamespace=6&gsrlimit=' +
  limit +
  '&prop=imageinfo&iiprop=url|size&iiurlwidth=1800&format=json';

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function fetchJson(attempts) {
  for (let i = 0; i < attempts; i++) {
    const raw = execFileSync(
      'curl.exe',
      ['-s', '--max-time', '40', '-H', 'User-Agent: YashvntiSite/1.0 (contact: yashvntiexim@gmail.com)', url],
      { encoding: 'utf8', maxBuffer: 1024 * 1024 * 16 },
    );
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      parsed = null;
    }
    if (parsed && !parsed.error) return parsed;
    if (i < attempts - 1) sleep(4000);
  }
  return null;
}

const j = fetchJson(6);
if (!j) {
  console.error('search unavailable after retries');
  process.exit(1);
}

const pages = (j.query && j.query.pages) || {};
const list = Object.values(pages).sort((a, b) => (a.index || 0) - (b.index || 0));
console.log('query:', query, '| results:', list.length);
list.forEach((p, i) => {
  const info = (p.imageinfo || [])[0] || {};
  console.log(
    String(i + 1).padStart(2) + '.',
    p.title.replace('File:', '').slice(0, 70),
    '||',
    info.width + 'x' + info.height,
    '||',
    (info.thumburl || info.url || '').split('?')[0],
  );
});
