// Builds width-specific AVIF and WebP copies of public/images/guides/*.png.
// Source PNGs are kept: OG, Twitter, JSON-LD and the guide sitemap still use them.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { GUIDE_FORMATS, GUIDE_WIDTHS, guideHeight } from '../src/lib/guide-images.js';

const dir = path.resolve('public/images/guides');
const stampPath = path.join(dir, '.variants.json');
const encode = {
  avif: { quality: 50, effort: 4, chromaSubsampling: '4:4:4' },
  webp: { quality: 82, effort: 4, smartSubsample: false },
};

function variantName(id, width, ext) {
  return `${id}-${width}.${ext}`;
}

function expectedNames(id) {
  return GUIDE_FORMATS.flatMap((ext) => GUIDE_WIDTHS.map((w) => variantName(id, w, ext)));
}

function fresh(pngPath, id) {
  const srcTime = fs.statSync(pngPath).mtimeMs;
  return expectedNames(id).every((name) => {
    const out = path.join(dir, name);
    return fs.existsSync(out) && fs.statSync(out).mtimeMs >= srcTime;
  });
}

async function writeVariant(pngPath, id, width, ext) {
  const out = path.join(dir, variantName(id, width, ext));
  let pipeline = sharp(pngPath).resize(width, guideHeight(width), { fit: 'fill' });
  pipeline = ext === 'avif' ? pipeline.avif(encode.avif) : pipeline.webp(encode.webp);
  await pipeline.toFile(out);
}

async function pool(items, limit, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}

export async function generateGuideVariants() {
  const pngs = fs.readdirSync(dir).filter((name) => name.endsWith('.png')).sort();
  const settings = JSON.stringify({ widths: GUIDE_WIDTHS, encode });
  const previous = fs.existsSync(stampPath) ? fs.readFileSync(stampPath, 'utf8') : '';
  const settingsMatch = previous === settings;
  const jobs = [];
  let skipped = 0;
  for (const name of pngs) {
    const id = name.slice(0, -'.png'.length);
    const pngPath = path.join(dir, name);
    if (settingsMatch && fresh(pngPath, id)) {
      skipped++;
      continue;
    }
    for (const ext of GUIDE_FORMATS) {
      for (const width of GUIDE_WIDTHS) jobs.push({ pngPath, id, width, ext });
    }
  }
  await pool(jobs, 6, (job) => writeVariant(job.pngPath, job.id, job.width, job.ext));

  const keep = new Set(pngs.flatMap((name) => expectedNames(name.slice(0, -'.png'.length))));
  for (const name of fs.readdirSync(dir)) {
    if (/-\d+\.(avif|webp)$/.test(name) && !keep.has(name)) fs.unlinkSync(path.join(dir, name));
  }
  fs.writeFileSync(stampPath, settings);

  const sample = 'how-to-find-mean-median-mode-and-range';
  const samplePng = path.join(dir, `${sample}.png`);
  if (fs.existsSync(samplePng)) {
    const pngBytes = fs.statSync(samplePng).size;
    const card = path.join(dir, variantName(sample, 640, 'avif'));
    const featured = path.join(dir, variantName(sample, 800, 'avif'));
    console.log(
      `guide images: ${pngs.length} png, ${jobs.length} encoded, ${skipped} fresh; ` +
      `${sample} png ${pngBytes}B, card 640w avif ${fs.statSync(card).size}B, featured 800w avif ${fs.statSync(featured).size}B`,
    );
  } else {
    console.log(`guide images: ${pngs.length} png, ${jobs.length} encoded, ${skipped} fresh`);
  }
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  generateGuideVariants().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
