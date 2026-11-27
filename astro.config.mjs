import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { loadEnv } from 'vite';

// IS_PREVIEW=TRUE  -> SSR sur Vercel (contenu Storyblok en draft, rendu à la demande)
// IS_PREVIEW=FALSE -> SSG (contenu publié, build statique)
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const isPreview =
  String(process.env.IS_PREVIEW ?? env.IS_PREVIEW ?? 'FALSE').toUpperCase() === 'TRUE';

export default defineConfig({
  site: 'https://auraiastudio.fr',
  output: isPreview ? 'server' : 'static',
  ...(isPreview ? { adapter: vercel() } : {}),
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
});
