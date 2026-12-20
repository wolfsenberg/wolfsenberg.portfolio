// Generates 480px and 960px WebP thumbnails for grid and card images.
// Output: public/assets/thumbs/<same path>-<width>.webp
// Full-size originals stay untouched for the lightbox viewers.
import sharp from "sharp";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, "..", "public", "assets");
const thumbsDir = path.join(assetsDir, "thumbs");
const sourceDirs = ["flex-images", "projects", "gallery"];
const widths = [480, 960];

sharp.cache(false);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    })
  );
  return files.flat();
}

async function isFresh(source, target) {
  try {
    const [s, t] = await Promise.all([stat(source), stat(target)]);
    return t.mtimeMs >= s.mtimeMs;
  } catch {
    return false;
  }
}

let created = 0;
let skipped = 0;

for (const dir of sourceDirs) {
  const files = (await walk(path.join(assetsDir, dir))).filter((file) => /\.(webp|png|jpe?g)$/i.test(file));

  for (const file of files) {
    const relative = path.relative(assetsDir, file);
    const { width } = await sharp(file).metadata();

    for (const target of widths) {
      const out = path.join(thumbsDir, relative.replace(/\.[^.]+$/, `-${target}.webp`));
      if (await isFresh(file, out)) {
        skipped += 1;
        continue;
      }
      await mkdir(path.dirname(out), { recursive: true });
      await sharp(file)
        .resize({ width: Math.min(target, width), withoutEnlargement: true })
        .webp({ quality: 74, effort: 5 })
        .toFile(out);
      created += 1;
    }
  }
}

console.log(`Thumbnails: ${created} created, ${skipped} up to date.`);
