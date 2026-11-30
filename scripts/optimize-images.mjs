// Chuyển ảnh gốc trong assets-src/ thành ảnh nhẹ trong public/images/.
// Chạy lại khi thay ảnh: npm run images
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SRC = new URL('../assets-src/', import.meta.url);
const OUT = new URL('../public/images/', import.meta.url);

// [file nguồn, tên ra, chiều rộng tối đa]
const jobs = [
  ['hero.png', 'hero', 1200],
  ['play.png', 'play', 700],
  ['nanny-baby.png', 'nanny-baby', 640],
  ['vu-thi-thuy.png', 'vu-thi-thuy', 480],
  ['hoang-thi-hien.png', 'hoang-thi-hien', 480],
  ['tran-dieu-anh.png', 'tran-dieu-anh', 480],
  ['pkg-so-sinh.png', 'pkg-so-sinh', 380],
  ['pkg-tre-nho.png', 'pkg-tre-nho', 380],
  ['pkg-24h.jpg', 'pkg-24h', 512],
];

await mkdir(OUT, { recursive: true });
for (const [src, name, width] of jobs) {
  const img = sharp(new URL(src, SRC).pathname).resize({ width, withoutEnlargement: true });
  await img.clone().webp({ quality: 78 }).toFile(new URL(`${name}.webp`, OUT).pathname);
  console.log('✓', name);
}
// Ảnh chia sẻ mạng xã hội phải là JPG/PNG (nhiều bot không đọc WebP).
await sharp(new URL('hero.png', SRC).pathname).resize(1200, 630).jpeg({ quality: 82 }).toFile(new URL('og.jpg', OUT).pathname);
// Logo giữ PNG nhỏ.
for (const f of ['logo.png', 'logo-footer.png', 'ina.png']) {
  await sharp(new URL(f, SRC).pathname).png({ compressionLevel: 9 }).toFile(new URL(f, OUT).pathname);
}
console.log('✓ og, logo');
