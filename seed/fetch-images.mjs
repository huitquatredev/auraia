import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = new URL('.', import.meta.url).pathname;
const images = JSON.parse(fs.readFileSync(path.join(root, 'images.json'), 'utf8'));
const outDir = path.join(root, 'cache');
fs.mkdirSync(outDir, { recursive: true });

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

function originalUrl(url) {
  return url.replace(/-\d+x\d+(?=\.(?:jpe?g|png|webp)$)/i, '');
}

const manifest = {};

for (const [key, entry] of Object.entries(images)) {
  const candidates = [...new Set([originalUrl(entry.url), entry.url])];
  let buffer = null;
  let used = null;
  for (const url of candidates) {
    const res = await fetch(url, { headers: { 'user-agent': UA } });
    if (res.ok) {
      buffer = Buffer.from(await res.arrayBuffer());
      used = url;
      break;
    }
    console.warn('miss', res.status, url);
  }
  if (!buffer) throw new Error(`No image for ${key}`);

  const image = sharp(buffer, { animated: false });
  const meta = await image.metadata();
  let pipeline = image;
  if (meta.width && meta.width > entry.maxWidth) {
    pipeline = pipeline.resize({ width: entry.maxWidth, withoutEnlargement: true });
  }

  const hasAlpha = Boolean(meta.hasAlpha);
  let ext = meta.format === 'png' || hasAlpha ? 'png' : meta.format === 'webp' ? 'webp' : 'jpg';
  if (entry.kind === 'photo' && ext === 'webp') ext = 'webp';
  if (entry.kind === 'photo' && ext === 'png' && !hasAlpha) ext = 'jpg';

  if (ext === 'jpg') pipeline = pipeline.jpeg({ quality: 86, mozjpeg: true, progressive: true });
  else if (ext === 'png') pipeline = pipeline.png({ compressionLevel: 9, palette: true });
  else pipeline = pipeline.webp({ quality: 90 });

  const filename = `${key}.${ext}`;
  const filePath = path.join(outDir, filename);
  const info = await pipeline.toFile(filePath);
  const outMeta = await sharp(filePath).metadata();

  manifest[key] = {
    key,
    file: path.relative(root, filePath),
    filename,
    source: used,
    width: outMeta.width,
    height: outMeta.height,
    bytes: info.size,
    format: outMeta.format,
    alt: entry.alt,
    kind: entry.kind,
  };
  console.log(
    key.padEnd(26),
    `${outMeta.width}x${outMeta.height}`.padEnd(12),
    `${(info.size / 1024).toFixed(0)} Ko`.padStart(8),
    entry.kind
  );
}

fs.writeFileSync(path.join(root, 'cache', 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log('\nTotal:', Object.values(manifest).reduce((n, i) => n + i.bytes, 0) / 1024 / 1024, 'Mo');
