import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import sharp from "sharp";

// Shrinks the downloaded card images in place. Run it once after downloading.
// 600 px wide is enough: the biggest image we show is 240 px, doubled for sharp screens.
const DIR = new URL("../public/cards/", import.meta.url);
const WIDTH = 600;
const QUALITY = 75; // lower = smaller files; 70 to 80 looks fine for these scans

let totalBefore = 0;
let totalAfter = 0;

for (const name of readdirSync(DIR).filter((file) => file.endsWith(".jpg"))) {
  const file = new URL(name, DIR);
  totalBefore += statSync(file).size;

  // Read the whole file first, then overwrite it with the smaller version
  const smaller = await sharp(readFileSync(file))
    .resize({ width: WIDTH, withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toBuffer();

  writeFileSync(file, smaller);
  totalAfter += smaller.length;
}

const mb = (bytes: number) => (bytes / 1024 / 1024).toFixed(1);
console.log(`Before: ${mb(totalBefore)} MB, after: ${mb(totalAfter)} MB`);
