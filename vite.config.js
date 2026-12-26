import { defineConfig } from 'vite';
import { PAGE_FILES, renderPage } from './src/pages/render.js';
import { fileURLToPath } from 'node:url';
const r = p => fileURLToPath(new URL(p, import.meta.url));
// what a page needs besides the main script is fetched alongside it instead of after it: its own code, and on the pages that open on the live burger the 3D code
const early = { name: 'honk-early', apply: 'build', transformIndexHtml: { order: 'post', handler: (html, { bundle, filename }) => {
  const all = Object.values(bundle || {}), own = n => all.find(c => c.type === 'chunk' && c.facadeModuleId?.endsWith(`/src/js/${n}.js`)), main = own(/index\.html$/.test(filename) ? 'home' : 'pages');
  const files = new Set([main, /(index|big-honk)\.html$/.test(filename) && own('burger')].filter(Boolean).flatMap(c => [c.fileName, ...c.imports]).filter(f => !html.includes(f)));
  return html.replace('</head>', [...files].map(f => `<link rel="modulepreload" crossorigin href="./${f}">\n`).join('') + '</head>');
} } };
export default defineConfig({
  base: './',
  plugins: [{ name: 'honk-pages', transformIndexHtml: { order: 'pre', handler: (html, ctx) => renderPage(ctx.filename.split('/').pop().replace('.html', ''), html) } }, early],
  build: { assetsInlineLimit: 0, target: 'es2022', rollupOptions: { input: Object.fromEntries(PAGE_FILES.map(f => [f, r(`./${f}.html`)])) } },
});
