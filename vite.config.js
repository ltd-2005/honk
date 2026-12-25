import { defineConfig } from 'vite';
import { PAGE_FILES, renderPage } from './src/pages/render.js';
import { fileURLToPath } from 'node:url';
const r = p => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  base: './',
  plugins: [{ name: 'honk-pages', transformIndexHtml: { order: 'pre', handler: (html, ctx) => renderPage(ctx.filename.split('/').pop().replace('.html', ''), html) } }],
  build: { assetsInlineLimit: 0, target: 'es2022', rollupOptions: { input: Object.fromEntries(PAGE_FILES.map(f => [f, r(`./${f}.html`)])) } },
});
