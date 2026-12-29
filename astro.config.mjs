import { defineConfig } from 'astro/config';
import { sito } from './src/sito.ts';

export default defineConfig({
  site: sito.url,
  build: { format: 'file', inlineStylesheets: 'always' },
});
