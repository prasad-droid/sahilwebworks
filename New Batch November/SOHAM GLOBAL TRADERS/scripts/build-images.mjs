import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const candidatesDir = path.join(root, 'public', 'images', 'candidates');
const productsDir = path.join(root, 'public', 'images', 'products');
if (!fs.existsSync(productsDir)) fs.mkdirSync(productsDir, { recursive: true });

const jobs = [
  // Hero + social / section images
  { src: 'c01.jpg', out: 'images/hero-cotton-tote.jpg', width: 1600, height: 1200 },
  { src: 'c05.jpg', out: 'images/about-cotton-bags.jpg', width: 1120, height: 1400 },
  { src: 'c11.png', out: 'images/customization-printed-tote.jpg', width: 1400, height: 1050 },
  { src: 'c36.jpg', out: 'images/why-cotton-fabric.jpg', width: 1400, height: 1050 },
  { src: 'c43.jpg', out: 'images/sustainability-cotton.jpg', width: 1400, height: 1050 },
  { src: 'c01.jpg', out: 'images/og-cotton-tote.jpg', width: 1200, height: 630 },

  // Product images
  { src: 'c25.png', out: 'images/products/everyday-cotton-handbags.jpg', width: 1200, height: 900 },
  { src: 'c02.jpg', out: 'images/products/tote-style-handbags.jpg', width: 1200, height: 900 },
  { src: 'c39.jpg', out: 'images/products/reusable-cotton-bags.jpg', width: 1200, height: 900 },
  { src: 'c07.jpg', out: 'images/products/fashion-lifestyle-bags.jpg', width: 1200, height: 900 },
  { src: 'c18.jpg', out: 'images/products/customized-cotton-handbags.jpg', width: 1200, height: 900 },
  { src: 'c41.jpg', out: 'images/products/reusable-shopping-bags.jpg', width: 1200, height: 900 },
  { src: 'c16.jpg', out: 'images/products/retail-shopping-bags.jpg', width: 1200, height: 900 },
  { src: 'c13.jpg', out: 'images/products/promotional-shopping-bags.jpg', width: 1200, height: 900 },
  { src: 'c14.jpg', out: 'images/products/printed-cotton-bags.jpg', width: 1200, height: 900 },
  { src: 'c15.jpg', out: 'images/products/customized-shopping-bags.jpg', width: 1200, height: 900 },
  { src: 'c31.jpg', out: 'images/products/eco-conscious-reusable-bags.jpg', width: 1200, height: 900 },
];

for (const job of jobs) {
  const input = path.join(candidatesDir, job.src);
  const output = path.join(root, 'public', job.out);
  await sharp(input)
    .resize(job.width, job.height, { fit: 'cover' })
    .jpeg({ quality: 82 })
    .toFile(output);
  console.log('built', job.out);
}
