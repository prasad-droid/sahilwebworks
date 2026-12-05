import sharp from 'sharp';
import fs from 'fs';

const jobs = [
  { input: 'src/assets/images/ghee.jpg', output: 'src/assets/images/ghee.jpg', width: 1600, quality: 80 },
  { input: 'src/assets/images/ghee-product.jpg', output: 'src/assets/images/ghee-product.jpg', width: 1600, quality: 80 },
  { input: 'src/assets/images/about.jpg', output: 'src/assets/images/about.jpg', width: 1600, quality: 80 },
];

for (const job of jobs) {
  const buffer = await sharp(job.input)
    .resize({ width: job.width, withoutEnlargement: true })
    .jpeg({ quality: job.quality, chromaSubsampling: '4:2:0' })
    .toBuffer();

  const temp = job.output + '.tmp';
  fs.writeFileSync(temp, buffer);
  fs.renameSync(temp, job.output);
  console.log('Optimized ' + job.input);
}
