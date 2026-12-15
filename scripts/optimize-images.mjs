// One-off asset optimisation: project screenshots PNG -> WebP, plus apple-touch-icon.
// Usage: node scripts/optimize-images.mjs
import { readdir, stat, unlink } from "fs/promises";
import path from "path";
import sharp from "sharp";

const root = path.resolve("public/images/projects");
const dirs = ["helix", "mediaport", "mngment", "sheetmind", "transapp"];

let before = 0;
let after = 0;
for (const dir of dirs) {
  for (const file of await readdir(path.join(root, dir))) {
    if (!file.endsWith(".png")) continue;
    const src = path.join(root, dir, file);
    const out = src.replace(/\.png$/, ".webp");
    await sharp(src).webp({ quality: 82, effort: 6 }).toFile(out);
    before += (await stat(src)).size;
    after += (await stat(out)).size;
    await unlink(src);
  }
}
console.log(
  `screenshots: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(
    0,
  )} KB`,
);

await sharp("public/favicon.svg", { density: 600 })
  .resize(140, 140)
  .extend({
    top: 20,
    bottom: 20,
    left: 20,
    right: 20,
    background: "#0e0d0c",
  })
  .flatten({ background: "#0e0d0c" })
  .png()
  .toFile("public/apple-touch-icon.png");
console.log("apple-touch-icon.png written");
