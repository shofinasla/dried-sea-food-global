/**
 * Centralized SEO Configuration & Schema.org Helpers
 * Dried Seafood Global (PT Samdura Bara Persada)
 * Primary Host: https://www.driedseafoodglobal.com
 */

import { buildLocalizedPath, parseLocalePath } from '../i18n/config';

export const SITE_CONFIG = {
  name: 'Dried Seafood Global',
  legalName: 'PT Samdura Bara Persada',
  domain: 'https://www.driedseafoodglobal.com',
  defaultTitle: 'Dried Seafood Global | Premium Indonesian Dried Seafood Exporter',
  defaultDescription: 'Direct Indonesian exporter of Grade AAA dried anchovies, salted fish, sun-dried squid, and fish maw. HACCP & BKIPM certified. Request a wholesale B2B quote.',
  defaultOgImage: 'https://www.driedseafoodglobal.com/images/hero/tempat-penjemuran-ikan.png',
  phone: '+62 889-8558-2838',
  email: 'info@driedseafoodglobal.com',
  salesEmail: 'sales@driedseafoodglobal.com',
  address: {
    street: 'Lapangan, Morodemak, Kec. Bonang',
    city: 'Kabupaten Demak',
    region: 'Jawa Tengah',
    postalCode: '59552',
    country: 'ID'
  }
};

/**
 * Builds absolute canonical URL for any subpath and optional language code across all 11 locales
 */
export function buildCanonicalUrl(path: string, langPrefix = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!langPrefix) {
    return `${SITE_CONFIG.domain}${buildLocalizedPath('en', cleanPath)}`;
  }
  const { lang } = parseLocalePath(langPrefix.startsWith('/') ? langPrefix : `/${langPrefix}`);
  return `${SITE_CONFIG.domain}${buildLocalizedPath(lang, cleanPath)}`;
}

/**
 * Generates Organization Schema
 */
export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'WholesaleStore'],
    '@id': `${SITE_CONFIG.domain}/#organization`,
    name: SITE_CONFIG.name,
    legalName: SITE_CONFIG.legalName,
    url: `${SITE_CONFIG.domain}/`,
    logo: `${SITE_CONFIG.domain}/logo-dsg.png`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.region,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -6.824927,
      longitude: 110.525486
    },
    hasMap: 'https://maps.app.goo.gl/FPr8vRSe7E3dz3xZA',
    sameAs: [
      'https://www.instagram.com/driedseafoodglobal/',
      'https://www.facebook.com/profile.php?id=61594404034774',
      'https://www.threads.com/@driedseafoodglobal',
      'https://maps.app.goo.gl/FPr8vRSe7E3dz3xZA'
    ]
  };
}

/**
 * Generates BreadcrumbList Schema
 */
export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.domain}${item.url}`
    }))
  };
}
