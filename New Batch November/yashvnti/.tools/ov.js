/* Dev helper: query the Openverse image API for commercial-use stock photos.
   Usage: node .tools/ov.js "query" [source1,source2]  */
const { execFileSync } = require('child_process');

const query = process.argv[2];
const sources = process.argv[3] || 'stocksnap,wordpress,nappy,rawpixel';
if (!query) {
  console.error('usage: node ov.js <query> [sources]');
  process.exit(1);
}

const url =
  'https://api.openverse.org/v1/images/?q=' +
  encodeURIComponent(query) +
  '&source=' +
  sources +
  '&license_type=commercial&page_size=12';

const raw = execFileSync(
  'curl.exe',
  [
    '-s',
    '--max-time',
    '40',
    '-H',
    'User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36',
    '-H',
    'Accept: application/json',
    url,
  ],
  { encoding: 'utf8', maxBuffer: 1024 * 1024 * 16 },
);

let j;
try {
  j = JSON.parse(raw);
} catch (e) {
  console.error('parse error:', raw.slice(0, 200));
  process.exit(1);
}

console.log('query:', query, '| results:', j.result_count);
(j.results || []).forEach((r, i) => {
  console.log(
    String(i + 1).padStart(2) + '.',
    (r.title || '').slice(0, 70),
    '||',
    r.source,
    '|',
    r.license,
    '|',
    r.width + 'x' + r.height,
    '||',
    r.url,
  );
});
