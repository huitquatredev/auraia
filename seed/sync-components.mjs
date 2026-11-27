import fs from 'node:fs';
import { components } from './components.mjs';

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
  if (!res.ok) throw new Error(`${res.status} ${pathname}: ${(await res.text()).slice(0, 400)}`);
  return res.status === 204 ? null : res.json();
}

const existing = await api('/components?per_page=100');
const byName = new Map(existing.components.map((c) => [c.name, c]));

for (const definition of components) {
  const current = byName.get(definition.name);
  const payload = { component: definition };
  if (current) {
    await api(`/components/${current.id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    console.log('updated', definition.name, current.id);
  } else {
    const created = await api('/components', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    console.log('created', definition.name, created.component.id);
  }
  await new Promise((r) => setTimeout(r, 300));
}

fs.writeFileSync(new URL('./cache/components.json', import.meta.url), JSON.stringify(components, null, 2));
console.log('done');
