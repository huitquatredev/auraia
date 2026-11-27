import fs from 'node:fs';
import pages from './content.mjs';

const space = process.env.STORYBLOK_SPACE_ID;
const token = process.env.STORYBLOK_MANAGEMENT_TOKEN;
if (!space || !token) throw new Error('Missing STORYBLOK credentials');

const base = `https://mapi.storyblok.com/v1/spaces/${space}`;

async function api(pathname, options = {}) {
  const res = await fetch(base + pathname, {
    ...options,
    headers: {
      Authorization: token,
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${pathname}: ${(await res.text()).slice(0, 500)}`);
  return res.status === 204 ? null : res.json();
}

const list = await api('/stories?per_page=100');
const bySlug = new Map(list.stories.map((s) => [s.slug, s]));

for (const [key, page] of Object.entries(pages)) {
  const content = {
    component: 'page',
    body: page.body,
    seo_title: page.seo_title,
    seo_description: page.seo_description,
    og_image: page.og_image,
  };
  const payload = {
    story: {
      name: page.name,
      slug: page.slug,
      content,
      parent_id: 0,
      is_startpage: false,
    },
  };

  let story = bySlug.get(page.slug);
  if (story) {
    const res = await api(`/stories/${story.id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    story = res.story;
    console.log('updated', page.slug, story.id);
  } else {
    const res = await api('/stories', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    story = res.story;
    console.log('created', page.slug, story.id);
  }

  try {
    await api(`/stories/${story.id}/publish`);
    console.log('published', page.slug);
  } catch (error) {
    console.error('publish failed', page.slug, String(error).slice(0, 200));
  }
  await new Promise((r) => setTimeout(r, 400));
}

fs.writeFileSync(
  new URL('./cache/pages.json', import.meta.url),
  JSON.stringify(
    Object.fromEntries(Object.entries(pages).map(([k, p]) => [k, { slug: p.slug, name: p.name }])),
    null,
    2
  )
);
console.log('done');
