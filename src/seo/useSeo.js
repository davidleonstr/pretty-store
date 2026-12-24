import { useEffect } from 'react';
import { DEFAULT_SITE_URL, absolute, metaTags, staticMeta } from './meta';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');

function upsert(selector, create, value, attr) {
  let el = document.head.querySelector(selector);
  if (value == null) return el?.remove();
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function apply(meta) {
  document.title = meta.title;
  for (const [attr, name, content] of metaTags(meta, SITE_URL)) {
    upsert(
      `meta[${attr}="${name}"]`,
      () => {
        const el = document.createElement('meta');
        el.setAttribute(attr, name);
        return el;
      },
      content,
      'content',
    );
  }
  upsert(
    'link[rel="canonical"]',
    () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
    meta.noindex || !meta.path ? null : absolute(meta.path, SITE_URL),
    'href',
  );
  document.head.querySelectorAll('script[data-seo]').forEach((el) => el.remove());
  for (const data of meta.jsonLd || []) {
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.seo = '';
    el.textContent = JSON.stringify(data);
    document.head.appendChild(el);
  }
}

// Pasa `null` mientras los datos cargan para conservar las etiquetas que ya trae el HTML.
export function useSeo(meta) {
  const key = meta ? JSON.stringify(meta) : '';
  useEffect(() => {
    if (key) apply(JSON.parse(key));
  }, [key]);
}

export const usePageSeo = (path) => useSeo(staticMeta(path, SITE_URL));

// Páginas privadas, de búsqueda o de error: no deben aparecer en buscadores.
export const useNoIndex = (title) =>
  useSeo({ title: `${title} | Pretty Store`, description: 'Pretty Store: cajitas, regalos y detalles lindos para ellas.', noindex: true });
