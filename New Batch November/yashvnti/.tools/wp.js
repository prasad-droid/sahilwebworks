/* Dev helper: search the WordPress Photo Directory (CC0) via its REST API.
   Usage: node .tools/wp.js "query" [per_page] */
const { execFileSync } = require('child_process');

const query = process.argv[2];
const perPage = process.argv[3] || 10;
if (!query) {
  console.error('usage: node wp.js <query> [per_page]');
  process.exit(1);
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36';

function get(url) {
  return execFileSync('curl.exe', ['-s', '--max-time', '40', '-H', 'User-Agent: ' + UA, url], {
    encoding: 'utf8',
    maxBuffer: 1024 * 1024 * 32,
  });
}

const searchUrl =
  'https://wordpress.org/photos/wp-json/wp/v2/photos?search=' +
  encodeURIComponent(query) +
  '&per_page=' +
  perPage;

let list;
try {
  list = JSON.parse(get(searchUrl));
} catch (e) {
  console.error('search parse error');
  process.exit(1);
}

if (!Array.isArray(list)) {
  console.error('unexpected response');
  process.exit(1);
}

console.log('query:', query, '| results:', list.length);
for (const item of list) {
  const strip = (s) => s.replace(/&#\d+;/g, ' ').replace(/<[^>]+>/g, '').replace(/&hellip;/g, '…').replace(/&amp;/g, '&');
  let url = '';
  let dims = '';
  try {
    const media = JSON.parse(get('https://wordpress.org/photos/wp-json/wp/v2/media/' + item.featured_media));
    url = media.source_url || '';
    dims = (media.media_details && media.media_details.width + 'x' + media.media_details.height) || '';
  } catch (e) {
    url = 'lookup-failed';
  }
  console.log('-', strip(item.title.rendered).slice(0, 80), '||', dims, '||', url);
}
