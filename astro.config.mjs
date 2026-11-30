import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://standarddeviationcalculatorlab.com',
  trailingSlash: 'always',
  // The built sheet is about 9KB, over Vite's 4KB `auto` limit, so it was a
  // render-blocking request. One small global sheet is cheaper in the HTML.
  build: { format: 'directory', inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
