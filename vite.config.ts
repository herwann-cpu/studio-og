import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { ALL_ROUTES, SITE_URL, metaOf } from './src/routes';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Écrit une page HTML par adresse (titre, description et image de partage) et le plan du site. */
function staticRoutes(): Plugin {
  let outDir = 'dist';
  return {
    name: 'static-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8');
      const block = /<!-- meta:debut -->[\s\S]*<!-- meta:fin -->/;
      if (!block.test(template)) throw new Error('index.html : repères meta:debut / meta:fin introuvables');

      for (const route of ALL_ROUTES) {
        const meta = metaOf(route);
        const url = SITE_URL + meta.path;
        const isDome = meta.image.endsWith('og-portrait-dome.jpg');
        const tags = [
          `<title>${escapeHtml(meta.title)}</title>`,
          `<meta name="description" content="${escapeHtml(meta.description)}" />`,
          `<link rel="canonical" href="${url}" />`,
          `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
          `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
          `<meta property="og:url" content="${url}" />`,
          `<meta property="og:image" content="${SITE_URL}${meta.image}" />`,
          `<meta property="og:image:width" content="${isDome ? 1125 : 900}" />`,
          `<meta property="og:image:height" content="${isDome ? 1500 : 1200}" />`,
          `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt)}" />`,
        ].join('\n    ');
        const file = join(outDir, meta.path === '/' ? 'index.html' : `${meta.path}.html`);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, template.replace(block, () => tags));
      }

      const urls = [...ALL_ROUTES.map((r) => metaOf(r).path), '/StudioOG-Dossier-de-Presse.pdf'];
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE_URL}${u}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRoutes()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
