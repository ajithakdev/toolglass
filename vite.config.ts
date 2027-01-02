import { defineConfig, createServer, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import pkg from './package.json' with { type: 'json' };
import { allPages, applyMeta, sitemapXml } from './src/seo';

// Writes one HTML file per page (so each tool has its own title and meta for
// search engines and link previews), a 404.html SPA fallback, and sitemap.xml.
function seoPages(): Plugin {
  return {
    name: 'toolglass-seo-pages',
    apply: 'build',
    async closeBundle() {
      // The app rendered to a string; main.tsx replaces it with a fresh render, so nothing is hydrated.
      // A server, not runnerImport: lazy routes are imported while rendering.
      const server = await createServer({
        configFile: false,
        appType: 'custom',
        server: { middlewareMode: true, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true },
        plugins: [react()],
        define: { __APP_VERSION__: JSON.stringify(pkg.version) },
      });
      const { render } = (await server.ssrLoadModule('/src/prerender.tsx')) as typeof import('./src/prerender');
      const dist = 'dist';
      const shell = readFileSync(join(dist, 'index.html'), 'utf8');
      const pages = allPages();
      for (const page of pages) {
        // GitHub Pages serves /tools/json from tools/json.html without a redirect
        const file = page.path.endsWith('/') ? `${page.path.slice(1)}index.html` : `${page.path.slice(1)}.html`;
        mkdirSync(dirname(join(dist, file)), { recursive: true });
        const body = await render(page.path);
        const root = `<div id="root" data-prerendered>${body}</div>`;
        writeFileSync(join(dist, file), applyMeta(shell, page).replace('<div id="root"></div>', () => root));
      }
      // The service worker's fallback page (see workbox above)
      writeFileSync(join(dist, 'shell.html'), shell);
      writeFileSync(join(dist, '404.html'), shell.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />'));
      writeFileSync(join(dist, 'sitemap.xml'), sitemapXml(pages));
      await server.close();
    },
  };
}

export default defineConfig({
  base: '/',
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon-192.png', 'icon-512.png'],
      // Offline and repeat visits get the empty shell.html: 40+ prerendered pages would triple the precache
      workbox: { globPatterns: ['**/*.{js,css,woff2}', 'shell.html'], navigateFallback: 'shell.html' },
      manifest: {
        name: 'Toolglass',
        short_name: 'Toolglass',
        description: 'Frosted developer utilities. entirely in your browser.',
        theme_color: '#f3e7ff',
        background_color: '#f8fafc',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    }),
    seoPages(),
  ],
  build: { target: 'es2022', sourcemap: false },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
