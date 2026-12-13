import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import * as R from './build/render.js';

const root = import.meta.dirname;
const pages = [
  'index', 'it-services', 'automation-services', 'ac-services', 'electrical-services', 'fitout-services',
  'portfolio-gallery', 'video-testimonials', 'thank-you',
];

// Expands <!-- @name arg --> placeholders into static HTML at build and dev time.
function partials() {
  return {
    name: 'auxonium-partials',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = ctx.path.replace(/^\//, '') || 'index.html';
        return html.replace(/<!--\s*@(\w+)\s*([^>]*?)\s*-->/g, (m, name, arg) => {
          switch (name) {
            case 'head': return R.head(JSON.parse(arg));
            case 'header': return R.header(file === 'index.html' ? '/' : file);
            case 'footer': return R.footer();
            case 'plates': return R.plates();
            case 'projects': return R.projectSheets();
            case 'tradeBands': return R.tradeBands();
            case 'heroMosaic': return R.heroMosaic();
            case 'service': return R.servicePage(arg);
            case 'serviceSchema': return `<script type="application/ld+json">${R.serviceSchema(arg)}</script>`;
            default: return m;
          }
        });
      },
    },
  };
}

export default defineConfig({
  plugins: [partials()],
  build: {
    target: 'es2020',
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, resolve(root, `${p}.html`)])),
    },
  },
  server: { port: 5180, strictPort: true },
  preview: { port: 5181, strictPort: true },
});
