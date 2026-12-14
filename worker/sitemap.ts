import type { BlogPost, ExportCommodity, ProductCategory } from '../src/types';

export const SITEMAP_BASE_URL = 'https://www.driedseafoodglobal.com';
export const SITEMAP_LOCALES = ['en', 'id', 'zh', 'ja', 'ko', 'ar', 'es', 'fr', 'de', 'vi', 'ru'] as const;

export const STATIC_PUBLIC_PATHS: Array<{
  path: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}> = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/products', changefreq: 'daily', priority: '0.9' },
  { path: '/export-process', changefreq: 'monthly', priority: '0.8' },
  { path: '/quality', changefreq: 'monthly', priority: '0.8' },
  { path: '/facility', changefreq: 'weekly', priority: '0.8' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/markets', changefreq: 'monthly', priority: '0.8' },
  { path: '/insights', changefreq: 'daily', priority: '0.85' },
  { path: '/request-quote', changefreq: 'monthly', priority: '0.8' },
  { path: '/partners', changefreq: 'monthly', priority: '0.7' }
];

function escapeXml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function localizedUrl(locale: string, subPath: string): string {
  const cleanSub = subPath.startsWith('/') ? subPath : `/${subPath}`;
  if (locale === 'en') {
    return `${SITEMAP_BASE_URL}${cleanSub}`;
  }
  if (cleanSub === '/') {
    return `${SITEMAP_BASE_URL}/${locale}/`;
  }
  return `${SITEMAP_BASE_URL}/${locale}${cleanSub}`;
}

function buildHreflangBlock(subPath: string): string {
  const defaultHref = escapeXml(localizedUrl('en', subPath));
  const lines = [
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultHref}" />`
  ];
  for (const locale of SITEMAP_LOCALES) {
    lines.push(
      `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(localizedUrl(locale, subPath))}" />`
    );
  }
  return lines.join('\n');
}

function buildUrlEntry(
  subPath: string,
  locale: string,
  lastMod: string,
  changefreq: string,
  priority: string,
  imageLoc?: string,
  imageTitle?: string
): string {
  const loc = escapeXml(localizedUrl(locale, subPath));
  const hreflangs = buildHreflangBlock(subPath);
  const adjustedPriority =
    locale === 'en'
      ? priority
      : (Math.max(0.5, Number(priority) - 0.05)).toFixed(2).replace(/0$/, '');

  const imageXml = imageLoc
    ? `\n    <image:image>\n      <image:loc>${escapeXml(
        imageLoc.startsWith('http')
          ? imageLoc
          : `${SITEMAP_BASE_URL}${imageLoc.startsWith('/') ? imageLoc : `/${imageLoc}`}`
      )}</image:loc>${imageTitle ? `\n      <image:title>${escapeXml(imageTitle)}</image:title>` : ''}\n    </image:image>`
    : '';

  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${adjustedPriority}</priority>
${hreflangs}${imageXml}
  </url>`;
}

export function buildSitemapXml(
  products: ExportCommodity[] = [],
  articles: BlogPost[] = [],
  categories: ProductCategory[] = []
): string {
  const today = new Date().toISOString().split('T')[0];
  const entries: string[] = [];

  for (const route of STATIC_PUBLIC_PATHS) {
    for (const locale of SITEMAP_LOCALES) {
      entries.push(
        buildUrlEntry(
          route.path,
          locale,
          today,
          route.changefreq,
          route.priority,
          route.path === '/' ? '/images/hero/tempat-penjemuran-ikan.png' : undefined,
          route.path === '/' ? 'Dried Seafood Global | Premium Indonesian Dried Seafood Exporter' : undefined
        )
      );
    }
  }

  for (const cat of categories) {
    if (cat.isActive === false || !cat.slug) {
      continue;
    }
    const subPath = `/products/category/${encodeURIComponent(cat.slug)}`;
    const lastMod = cat.updatedAt ? String(cat.updatedAt).split('T')[0] : today;

    for (const locale of SITEMAP_LOCALES) {
      entries.push(
        buildUrlEntry(
          subPath,
          locale,
          lastMod,
          'weekly',
          '0.85',
          cat.imageUrl || undefined,
          cat.nameEn || cat.name
        )
      );
    }
  }

  for (const product of products) {
    if (product.status === 'draft' || product.status === 'archived' || product.isPublished === false) {
      continue;
    }
    const slug = encodeURIComponent(product.slug || product.id);
    const subPath = `/products/${slug}`;
    const lastMod = product.updatedAt
      ? String(product.updatedAt).split('T')[0]
      : today;

    for (const locale of SITEMAP_LOCALES) {
      entries.push(
        buildUrlEntry(
          subPath,
          locale,
          lastMod,
          'weekly',
          '0.8',
          product.imageUrl || undefined,
          product.name
        )
      );
    }
  }

  for (const article of articles) {
    if (article.status === 'draft') {
      continue;
    }
    const slug = encodeURIComponent(article.slug || article.id);
    const subPath = `/insights/${slug}`;
    const lastMod = article.updatedAt
      ? String(article.updatedAt).split('T')[0]
      : today;

    for (const locale of SITEMAP_LOCALES) {
      entries.push(
        buildUrlEntry(
          subPath,
          locale,
          lastMod,
          'weekly',
          '0.75',
          article.coverImage || undefined,
          article.title
        )
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`;
}

export function buildRobotsTxt(): string {
  const allowLocales = SITEMAP_LOCALES.filter((l) => l !== 'en')
    .map((l) => `Allow: /${l}/`)
    .join('\n');

  return `# Robots.txt for Dried Seafood Global (PT Samdura Bara Persada)
User-agent: *
Allow: /
${allowLocales}
Allow: /products
Allow: /insights
Allow: /about
Allow: /partners
Disallow: /admin
Disallow: /admin/
Disallow: /api/admin/
Disallow: /api/cms/

User-agent: Googlebot
Allow: /
${allowLocales}
Disallow: /admin
Disallow: /admin/
Disallow: /api/admin/
Disallow: /api/cms/

Sitemap: ${SITEMAP_BASE_URL}/sitemap.xml
`;
}
