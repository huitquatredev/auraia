import fs from 'node:fs';
import path from 'node:path';

const root = new URL('.', import.meta.url).pathname;
const space = process.env.STORYBLOK_SPACE_ID;
const token = process.env.STORYBLOK_MANAGEMENT_TOKEN;
if (!space || !token) throw new Error('Missing STORYBLOK_SPACE_ID / STORYBLOK_MANAGEMENT_TOKEN');

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'cache', 'manifest.json'), 'utf8'));
const storePath = path.join(root, 'cache', 'storyblok-assets.json');
const store = fs.existsSync(storePath) ? JSON.parse(fs.readFileSync(storePath, 'utf8')) : {};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(pathname, options = {}) {
  const res = await fetch(`https://mapi.storyblok.com/v1/spaces/${space}${pathname}`, {
    ...options,
    headers: {
      Authorization: token,
      ...(options.body && typeof options.body === 'string' ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${pathname}: ${text.slice(0, 300)}`);
  }
  const type = res.headers.get('content-type') || '';
  return type.includes('json') ? res.json() : null;
}

async function upload(key, item) {
  if (store[key]?.filename) {
    console.log('skip ', key);
    return store[key];
  }
  const filePath = path.join(root, item.file);
  const buffer = fs.readFileSync(filePath);
  const filename = item.filename;

  const signed = await api('/assets', {
    method: 'POST',
    body: JSON.stringify({ filename }),
  });

  const form = new FormData();
  for (const [k, v] of Object.entries(signed.fields)) form.append(k, v);
  form.append('file', new Blob([buffer], { type: mime(item.format) }), filename);

  const uploadRes = await fetch(signed.post_url, { method: 'POST', body: form });
  if (!uploadRes.ok) throw new Error(`S3 ${uploadRes.status} for ${key}`);

  let asset = null;
  for (let i = 0; i < 8; i++) {
    await sleep(400);
    try {
      asset = await api(`/assets/${signed.id}`);
      if (asset?.filename) break;
    } catch {}
  }
  if (!asset?.filename) {
    asset = { id: signed.id, filename: `https://a.storyblok.com/${signed.fields.key}` };
  }

  // Metadata: alt + title, useful in the asset library.
  try {
    await api(`/assets/${asset.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        asset: {
          alt: item.alt || null,
          title: item.alt || key,
        },
      }),
    });
  } catch (error) {
    console.warn('meta', key, String(error).slice(0, 120));
  }

  const record = {
    id: asset.id,
    filename: asset.filename,
    alt: item.alt || '',
    width: item.width,
    height: item.height,
    key,
  };
  store[key] = record;
  fs.writeFileSync(storePath, JSON.stringify(store, null, 2));
  console.log('up   ', key.padEnd(26), asset.filename.split('/').pop(), item.width + 'x' + item.height);
  await sleep(350);
  return record;
}

function mime(format) {
  if (format === 'png') return 'image/png';
  if (format === 'webp') return 'image/webp';
  return 'image/jpeg';
}

for (const [key, item] of Object.entries(manifest)) {
  await upload(key, item);
}
console.log('\nAssets:', Object.keys(store).length);
