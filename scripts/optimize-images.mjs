import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMAGES_ROOT = path.join(process.cwd(), "public", "images");
const MAX_WIDTH = 1280;
const WEBP_QUALITY = 80;

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full));
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

async function run() {
  const files = walk(IMAGES_ROOT);
  let totalBefore = 0;
  let totalAfter = 0;
  let convertedCount = 0;

  for (const file of files) {
    const stat = fs.statSync(file);
    const sizeKB = stat.size / 1024;
    totalBefore += stat.size;

    const ext = path.extname(file);
    const webpPath =
      ext.toLowerCase() === ".webp"
        ? file
        : path.join(path.dirname(file), `${path.basename(file, ext)}.webp`);

    const inputBuffer = fs.readFileSync(file);
    const meta = await sharp(inputBuffer).metadata();
    const needsResize = (meta.width || 0) > MAX_WIDTH;

    let pipeline = sharp(inputBuffer).rotate();
    if (needsResize) {
      pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
    }

    const outputBuffer = await pipeline
      .webp({ quality: WEBP_QUALITY, effort: 5 })
      .toBuffer();

    if (outputBuffer.length < stat.size) {
      fs.writeFileSync(webpPath, outputBuffer);
      if (webpPath !== file && fs.existsSync(file)) {
        fs.unlinkSync(file);
      }
      totalAfter += outputBuffer.length;
      convertedCount++;
      console.log(
        `OK  ${path.relative(IMAGES_ROOT, file)} -> ${path.basename(webpPath)}: ${sizeKB.toFixed(1)} KB -> ${(outputBuffer.length / 1024).toFixed(1)} KB`
      );
    } else {
      totalAfter += stat.size;
      console.log(`SKIP ${path.relative(IMAGES_ROOT, file)} (${sizeKB.toFixed(1)} KB)`);
    }
  }

  console.log(
    `\nConverted ${convertedCount}/${files.length} files to WebP. Total: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
