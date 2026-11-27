import { marked } from 'marked';

const token = import.meta.env.STORYBLOK_TOKEN;
export const isPreview =
  String(import.meta.env.IS_PREVIEW ?? 'FALSE').toUpperCase() === 'TRUE';
const version = import.meta.env.DEV || isPreview ? 'draft' : 'published';
const useCache = !import.meta.env.DEV && !isPreview;
const base = 'https://api.storyblok.com/v2/cdn';

if (!token) {
  throw new Error('STORYBLOK_TOKEN is missing. Add it to your environment.');
}

marked.use({
  gfm: true,
  breaks: false,
});

const cache = new Map();

async function request(path, params = {}) {
  const url = new URL(base + path);
  url.searchParams.set('token', token);
  url.searchParams.set('version', version);
  if (import.meta.env.DEV || isPreview) url.searchParams.set('cv', String(Date.now()));
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
  }

  const key = url.toString();
  if (useCache && cache.has(key)) return cache.get(key);

  const promise = fetch(url, {
    headers: { Accept: 'application/json' },
  }).then(async (res) => {
    if (!res.ok) {
      throw new Error(`Storyblok ${res.status} for ${path}: ${(await res.text()).slice(0, 300)}`);
    }
    return res.json();
  });

  if (useCache) cache.set(key, promise);
  return promise;
}

export async function getStory(slug) {
  const data = await request(`/stories/${slug}`);
  return data.story;
}

export async function getStories() {
  const data = await request('/stories', { per_page: 100 });
  return data.stories;
}

/**
 * Storyblok Visual Editor attributes.
 * `_editable` only exists on draft payloads, so production output is untouched.
 */
export function storyblokEditable(blok) {
  if (!blok || typeof blok !== 'object' || typeof blok._editable !== 'string') return {};
  try {
    const options = JSON.parse(
      blok._editable.replace(/^<!--#storyblok#/, '').replace(/-->$/, '')
    );
    if (!options) return {};
    return {
      'data-blok-c': JSON.stringify(options),
      'data-blok-uid': `${options.id}-${options.uid}`,
    };
  } catch {
    return {};
  }
}

export function renderMarkdown(value) {
  if (!value) return '';
  return marked.parse(value);
}

export function assetUrl(asset, width, format = 'avif', quality = 78) {
  if (!asset?.filename) return '';
  const clean = asset.filename.split('?')[0].replace(/\/m\/.*$/, '');
  if (!width) return clean;
  return `${clean}/m/${Math.round(width)}x0/filters:format(${format}):quality(${quality})`;
}

export function assetSrcset(asset, widths, format, quality) {
  return widths
    .map((width) => `${assetUrl(asset, width, format, quality)} ${width}w`)
    .join(', ');
}

export function ogImageUrl(asset) {
  if (!asset?.filename) return undefined;
  const clean = asset.filename.split('?')[0].replace(/\/m\/.*$/, '');
  return `${clean}/m/1200x630/filters:format(jpeg):quality(82)`;
}
