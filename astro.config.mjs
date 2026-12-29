// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://alexaspinall.dev',
  // With barely any pages, a separate stylesheet is just an extra request before first paint
  build: { inlineStylesheets: 'always' },
  // Astro 7's default drops the spaces between inline elements, which joins up words in the headings
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()]
  }
});