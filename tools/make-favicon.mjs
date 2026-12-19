import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import fs from 'node:fs';
const src = process.argv[2];
const sq = await sharp(src).resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const sizes = await Promise.all([16, 32, 48].map((s) => sharp(sq).resize(s, s).png().toBuffer()));
fs.writeFileSync('public/favicon.ico', await pngToIco(sizes));
await sharp(sq).resize(180, 180).flatten({ background: '#eef1ec' }).png().toFile('public/apple-icon.png');
await sharp(sq).resize(128,128).png().toFile('/home/user/work/fav/preview.png');
