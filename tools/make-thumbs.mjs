import sharp from 'sharp';
import fs from 'node:fs';
const skip = new Set(['favicon.ico', 'apple-icon.png', 'og-image.jpg', 'og-image-plain.jpg']);
fs.mkdirSync('public/thumbs', { recursive: true });
for (const f of fs.readdirSync('public')) {
  if (!/\.(jpe?g|png|webp)$/i.test(f) || skip.has(f)) continue;
  await sharp(`public/${f}`).rotate().resize(1200, 1200, { fit: 'inside' }).webp({ quality: 80 }).toFile(`public/thumbs/${f.replace(/\.[^.]+$/, '.webp')}`);
}
// 共有用の画像
const hero = 'public/IMG_1263.jpg';
const plain = await sharp(hero).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 85 }).toBuffer();
fs.writeFileSync('public/og-image-plain.jpg', plain);
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1d3527" stop-opacity=".96"/><stop offset=".42" stop-color="#1d3527" stop-opacity=".75"/><stop offset=".7" stop-color="#1d3527" stop-opacity="0"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<text x="64" y="520" font-family="Shippori Mincho B1 ExtraBold" font-size="96" fill="#fff" letter-spacing="6">高尾山登山</text>
<rect x="66" y="546" width="56" height="5" fill="#b3261e"/>
<text x="64" y="594" font-family="IPAPGothic, sans-serif" font-weight="500" font-size="28" fill="#fff">裏高尾・日影沢から、紅葉と富士山の山頂へ</text>
</svg>`;
await sharp(plain).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 85 }).toFile('public/og-image.jpg');
console.log('done');
