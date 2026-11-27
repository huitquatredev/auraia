import { sequence } from 'astro:middleware';
import { storyblokPreviewMiddleware } from '@storyblok/astro';

// Captures the Visual Editor's live-preview POST payload in `Astro.locals`,
// so pages can render unsaved content while the editor is open.
export const onRequest = sequence(storyblokPreviewMiddleware);
