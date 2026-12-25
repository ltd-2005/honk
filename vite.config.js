import { defineConfig } from 'vite';
import { PAGE_FILES, renderPage } from './src/pages/render.js';
import { fileURLToPath } from 'node:url';
const r = p => fileURLToPath(new URL(p, import.meta.url));
// the pages that open on the live burger fetch the 3D code alongside the main script instead of after it
const early = { name: 'honk-early-3d', apply: 'build', transformIndexHtml: { order: 'post', handler: (html, { bundle, filename }) => {
  const chunk = /(index|big-honk)\.html$/.test(filename) && Object.values(bundle || {}).find(c => c.type === 'chunk' && c.facadeModuleId?.endsWith('/src/js/burger.js'));
  return chunk ? html.replace('</head>', `<link rel="modulepreload" crossorigin href="./${chunk.fileName}">\n</head>`) : html;
} } };
export default defineConfig({
  base: './',
  plugins: [{ name: 'honk-pages', transformIndexHtml: { order: 'pre', handler: (html, ctx) => renderPage(ctx.filename.split('/').pop().replace('.html', ''), html) } }, early],
  build: { assetsInlineLimit: 0, target: 'es2022', rollupOptions: { input: Object.fromEntries(PAGE_FILES.map(f => [f, r(`./${f}.html`)])) } },
});
