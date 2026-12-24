// Se ejecuta después de `vite build`. Genera un index.html por ruta (con su título, descripción e imagen)
// porque WhatsApp, Instagram y Facebook no ejecutan JavaScript al crear la vista previa de un enlace.
// También genera sitemap.xml y robots.txt.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadEnv } from 'vite';
import { DEFAULT_SITE_URL, PAGES, absolute, itemMeta, metaTags, staticMeta } from '../src/seo/meta.js';

const env = loadEnv('production', process.cwd(), '');
const trim = (u) => u.replace(/\/$/, '');
const SITE = trim(env.VITE_SITE_URL || DEFAULT_SITE_URL);
const API = trim(env.SEO_API_URL || env.VITE_API_URL || SITE);
const IMAGE_BASE = trim(env.VITE_API_URL || SITE);
const DIST = path.resolve('dist');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const template = await readFile(path.join(DIST, 'index.html'), 'utf8');
const BLOCK = /<!--seo:start-->[\s\S]*<!--seo:end-->/;
if (!BLOCK.test(template)) throw new Error('index.html no tiene los marcadores <!--seo:start--> / <!--seo:end-->');

function render(meta) {
  // La portada también es la respuesta de respaldo de la SPA: sin canonical ni og:url fijos.
  const home = meta.path === '/';
  const tags = metaTags(meta, SITE)
    .filter(([, name, content]) => content != null && !(home && name === 'og:url'))
    .map(([attr, name, content]) => `<meta ${attr}="${name}" content="${esc(content)}" />`);
  if (!home) tags.push(`<link rel="canonical" href="${esc(absolute(meta.path, SITE))}" />`);
  for (const data of meta.jsonLd) {
    tags.push(`<script type="application/ld+json" data-seo>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`);
  }
  const block = `<!--seo:start-->\n    <title>${esc(meta.title)}</title>\n    ${tags.join('\n    ')}\n    <!--seo:end-->`;
  return template.replace(BLOCK, () => block);
}

async function write(meta) {
  const dir = path.join(DIST, ...meta.path.split('/').filter(Boolean));
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), render(meta));
}

async function get(url) {
  const res = await fetch(`${API}${url}`, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} en ${url}`);
  return res.json();
}

const paths = Object.keys(PAGES);
for (const p of paths) await write(staticMeta(p, SITE));

let items = 0;
for (const [kind, endpoint] of [['caja', '/api/boxes'], ['producto', '/api/products']]) {
  try {
    for (const summary of await get(endpoint)) {
      if (!/^[a-z0-9-]+$/.test(summary.slug)) continue;
      const detail = await get(`${endpoint}/${summary.slug}`).catch(() => summary);
      const meta = itemMeta(kind, { ...summary, ...detail }, SITE, IMAGE_BASE);
      await write(meta);
      paths.push(meta.path);
      items += 1;
    }
  } catch (e) {
    console.warn(`[seo] No se pudo leer ${API}${endpoint} (${e.message}). Esas fichas quedan sin vista previa propia.`);
  }
}

await writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((p) => `  <url><loc>${esc(absolute(p, SITE))}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
// /api y /media no se bloquean: Google los necesita para ver el contenido y las fotos.
await writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`[seo] ${paths.length} páginas generadas (${items} fichas) para ${SITE}`);
