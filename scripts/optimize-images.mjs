/**
 * Pre-renders each PNG of public/realisations as WebP at every width of `imageWidths`, into
 * public/_optimized/ (gitignored): GitHub Pages has no image server, so `src/image-loader.ts` points
 * next/image at these files. Runs before `next build` (npm's prebuild); skips files already up to date.
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import { join, parse } from "node:path";
import sharp from "sharp";
import { imageWidths } from "./image-widths.mjs";

const sourceDir = "public/realisations";
const outputDir = "public/_optimized/realisations";

await mkdir(outputDir, { recursive: true });
const files = (await readdir(sourceDir)).filter((file) => file.endsWith(".png"));

let written = 0;
for (const file of files) {
  const source = join(sourceDir, file);
  const { mtimeMs } = await stat(source);
  for (const width of imageWidths) {
    const target = join(outputDir, `${parse(file).name}-${width}.webp`);
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= mtimeMs) continue;
    // Never upscale: a source narrower than `width` is written at its own size under that name.
    await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    written += 1;
  }
}
console.log(`optimize-images: ${files.length} mockups, ${written} WebP files written.`);
