// Textos y datos estructurados de SEO. Los usan el navegador (useSeo) y el build (scripts/prerender.mjs),
// así que este archivo no puede importar nada con alias "@" ni tocar el DOM.
export const SITE_NAME = 'Pretty Store';
export const DEFAULT_SITE_URL = 'https://prettystore.site';
export const INSTAGRAM = 'https://instagram.com/prettystore.site';
export const DEFAULT_IMAGE = '/og.png';

export const PAGES = {
  '/': {
    title: 'Pretty Store | Cajitas de regalo y detalles para ellas',
    description: 'Cajitas, regalos y detalles lindos para ellas en El Salvador. Reserva en línea sin pagar ahora y retira en el punto que elijas.',
  },
  '/cajas': {
    title: 'Cajitas de regalo para ella | Pretty Store',
    description: 'Cajitas armadas listas para regalar o regalarte. Mira qué trae cada una, su precio y resérvala para retirar.',
  },
  '/productos': {
    title: 'Productos sueltos y detalles lindos | Pretty Store',
    description: 'Elige cositas sueltas y arma tu propio detalle. Reserva en línea y paga al retirar.',
  },
  '/retiro': {
    title: 'Puntos de retiro y horarios | Pretty Store',
    description: 'Consulta los lugares y horarios donde puedes retirar tu reserva de Pretty Store, con mapa.',
  },
  '/terminos-y-condiciones': {
    title: 'Términos y Condiciones | Pretty Store',
    description: 'Condiciones para reservar y retirar pedidos en Pretty Store.',
  },
  '/politica-de-datos': {
    title: 'Uso de Datos | Pretty Store',
    description: 'Qué datos personales recoge Pretty Store, para qué los usa y cuáles son tus derechos.',
  },
  '/politica-de-cookies': {
    title: 'Política de Cookies | Pretty Store',
    description: 'Cómo Pretty Store usa cookies y medición de visitas.',
  },
  '/almacenamiento': {
    title: 'Almacenamiento Local | Pretty Store',
    description: 'Qué guarda Pretty Store en tu navegador y cómo borrarlo.',
  },
};

const CRUMB_NAMES = { '/cajas': 'Cajitas', '/productos': 'Productos' };

export const absolute = (src, base) => new URL(src, `${base}/`).href;

export function clip(text = '', max = 155) {
  const t = String(text).replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

const breadcrumbs = (siteUrl, items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absolute(path, siteUrl),
  })),
});

export function staticMeta(path, siteUrl) {
  const page = PAGES[path];
  if (!page) return null;
  let jsonLd = [];
  if (path === '/') {
    jsonLd = [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: `${siteUrl}/`, inLanguage: 'es-SV' },
      {
        '@context': 'https://schema.org',
        '@type': 'OnlineStore',
        name: SITE_NAME,
        url: `${siteUrl}/`,
        logo: absolute('/icon-512.png', siteUrl),
        sameAs: [INSTAGRAM],
      },
    ];
  } else if (CRUMB_NAMES[path] || path === '/retiro') {
    jsonLd = [breadcrumbs(siteUrl, [['Inicio', '/'], [CRUMB_NAMES[path] || 'Retiro', path]])];
  }
  return { ...page, path, jsonLd };
}

// kind = 'caja' | 'producto'. `imageBase` es el origen que sirve /media.
export function itemMeta(kind, item, siteUrl, imageBase = siteUrl) {
  const path = `/${kind}/${item.slug}`;
  const price = (item.priceCents / 100).toFixed(2);
  const src = item.photos?.find((p) => p.src)?.src;
  const image = src ? absolute(src, imageBase) : absolute(DEFAULT_IMAGE, siteUrl);
  const description = clip(`${item.description || item.short || `${item.name} en ${SITE_NAME}.`} $${price}. Reserva y retira.`);
  const parent = kind === 'caja' ? '/cajas' : '/productos';
  return {
    path,
    title: `${item.name} · $${price} | ${SITE_NAME}`,
    description,
    image,
    imageAlt: item.name,
    ogType: 'product',
    jsonLd: [
      breadcrumbs(siteUrl, [['Inicio', '/'], [CRUMB_NAMES[parent], parent], [item.name, path]]),
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: item.name,
        description,
        image,
        url: absolute(path, siteUrl),
        offers: {
          '@type': 'Offer',
          price,
          priceCurrency: 'USD',
          url: absolute(path, siteUrl),
          // Solo se declara la disponibilidad cuando la API la informa.
          ...(typeof item.soldOut === 'boolean'
            ? { availability: `https://schema.org/${item.soldOut ? 'OutOfStock' : 'InStock'}` }
            : {}),
        },
      },
    ],
  };
}

// Lista de [atributo, nombre, contenido] para las etiquetas <meta>.
export function metaTags(meta, siteUrl) {
  const image = meta.image || absolute(DEFAULT_IMAGE, siteUrl);
  const isDefault = image === absolute(DEFAULT_IMAGE, siteUrl);
  return [
    ['name', 'description', meta.description],
    ['name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:locale', 'es_LA'],
    ['property', 'og:type', meta.ogType || 'website'],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:url', meta.noindex || !meta.path ? null : absolute(meta.path, siteUrl)],
    ['property', 'og:image', image],
    ['property', 'og:image:width', isDefault ? '1200' : null],
    ['property', 'og:image:height', isDefault ? '630' : null],
    ['property', 'og:image:alt', meta.imageAlt || SITE_NAME],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
    ['name', 'twitter:image', image],
  ];
}
