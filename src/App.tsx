import { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutServices from './components/AboutServices';
import ExportCommodities from './components/ExportCommodities';
import ExportProcessWorkflow from './components/ExportProcessWorkflow';
import GlobalShippingCalculator from './components/GlobalShippingCalculator';
import PhotoGallery from './components/PhotoGallery';
import BuyerTestimonials from './components/BuyerTestimonials';
import LocationMap from './components/LocationMap';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SSLSecurityModal from './components/SSLSecurityModal';
import ExportCatalogModal from './components/ExportCatalogModal';
import NotFoundPage from './components/NotFoundPage';
import PartnersPage from './components/PartnersPage';
import WhatsAppFloatingWidget from './components/WhatsAppFloatingWidget';
import AdminLayout from './components/admin/AdminLayout';
import AdminLogin from './components/admin/AdminLogin';

// Dedicated New Architecture Pages
import ProductsPage from './components/pages/ProductsPage';
import ProductDetailPage from './components/pages/ProductDetailPage';
import ExportProcessPage from './components/pages/ExportProcessPage';
import QualityPage from './components/pages/QualityPage';
import FacilityPage from './components/pages/FacilityPage';
import AboutPage from './components/pages/AboutPage';
import MarketsPage from './components/pages/MarketsPage';
import InsightsPage from './components/pages/InsightsPage';
import ArticleDetailPage from './components/pages/ArticleDetailPage';
import RequestQuotePage from './components/pages/RequestQuotePage';

import { BlogPost, BlogComment, GalleryItem, SEOSettings, ExportCommodity, ProductCategory } from './types';
import { initGoogleAnalytics, initGoogleTagManager, pingVisitorPresence, trackMetaPageView } from './utils/analytics';
import { adminFetch, clearAdminAccessToken, setAdminAccessToken } from './utils/adminAuth';
import { useTranslation } from './i18n/LanguageContext';
import { buildCanonicalUrl, buildLocalizedPath, parseLocalePath } from './i18n/config';
import { SITE_CONFIG, getBreadcrumbSchema } from './data/seoConfig';
import { getLocalizedArticle, getLocalizedCommodity, getLocalizedProductCategory } from './utils/localizedData';

const LEGACY_DEFAULT_META_TITLES = new Set([
  'Dried Seafood Global - Eksportir Resmi Produk Ikan & Hasil Laut Khas Indonesia',
  'Dried Seafood Global | Supplier Ekspor Ikan Asin & Hasil Laut Kering Indonesia',
  'Dried Seafood Global - Certified Indonesian Dried Fish & Seafood Supplier',
  'Dried Seafood Global | Eksportir Ikan Asin Higienis Indonesia'
]);

const LEGACY_DEFAULT_META_DESCRIPTIONS = new Set([
  'Eksportir resmi terpercaya produk ikan asin, teri nasi super, cumi kering, gelembung ikan (fish maw), dan hasil laut Nusantara berstandar HACCP dan KKP ke 28+ negara.',
  'Eksportir resmi hasil laut kering Indonesia bersertifikasi HACCP & Health Certificate KKP.'
]);

function upsertMetaTag(attribute: 'name' | 'property', key: string, content?: string) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertDynamicJsonLd(payload: unknown | null) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('dynamic-page-jsonld');
  if (!payload) {
    if (existing) existing.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-page-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export default function App() {
  const { currentLang, ui } = useTranslation();

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [products, setProducts] = useState<ExportCommodity[]>([]);
  const [categories, setCategories] = useState<ProductCategory[]>([]);
  const [seoSettings, setSeoSettings] = useState<SEOSettings | null>(null);
  const [publicDataLoading, setPublicDataLoading] = useState<boolean>(true);
  const [publicDataError, setPublicDataError] = useState<string | null>(null);
  const [liveVisitors] = useState<number>(46);

  // Admin Auth State (memory-only token + HttpOnly cookie, zero localStorage)
  const [adminUser, setAdminUser] = useState<{ id: string; username: string; name: string; role: string } | null>(null);
  const [checkingAdminAuth, setCheckingAdminAuth] = useState(false);

  const [isSSLModalOpen, setIsSSLModalOpen] = useState(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [prefilledBooking, setPrefilledBooking] = useState<{
    origin: string;
    destination: string;
    weight: number;
    courierName: string;
    estimatedPriceUSD: number;
  } | null>(null);

  // Selected commodity for quotation (synced with ?commodity= query param when present)
  const [activeQuoteCommodity, setActiveQuoteCommodity] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('commodity') || '';
  });

  // Client-side route detection
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return typeof window !== 'undefined' ? window.location.pathname : '/';
  });

  // Track Meta Pixel PageView on subsequent SPA route transitions (skip initial mount to avoid duplicate)
  const isFirstMountRef = useRef(true);
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }
    trackMetaPageView();
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      const commodityParam = new URLSearchParams(window.location.search).get('commodity');
      if (commodityParam !== null) {
        setActiveQuoteCommodity(commodityParam);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window === 'undefined') return;

    const rawNoHashQuery = (path || '/').split('?')[0].split('#')[0];
    const hasAdmin = rawNoHashQuery === '/admin' || rawNoHashQuery.startsWith('/admin/');
    const targetUrl = hasAdmin
      ? path
      : /^\/(id|en|zh|ja|ko|ar|es|fr|de|vi|ru)(\/|$)/i.test(rawNoHashQuery)
        ? buildLocalizedPath(parseLocalePath(rawNoHashQuery).lang, path)
        : buildLocalizedPath(currentLang, path);

    const nextPathname = targetUrl.split('?')[0].split('#')[0];
    window.history.pushState({}, '', targetUrl);
    setCurrentPath(nextPathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  // Safe Route Parser using centralized regex config (never corrupts /ja/ into /a)
  const { langPrefix: currentLangPrefix, subPath: parsedSubPath } = parseLocalePath(currentPath);
  const subPath = parsedSubPath.toLowerCase();

  // Exact or prefix checks for pages
  const isHome = subPath === '/' || subPath === '/index.html';
  const isProducts = subPath === '/products';
  const isProductCategory = subPath.startsWith('/products/category/');
  const isProductDetail = subPath.startsWith('/products/') && !isProductCategory;
  const isExport = subPath === '/export' || subPath === '/export-process';
  const isQuality = subPath === '/quality';
  const isFacility = subPath === '/facility';
  const isAbout = subPath === '/about' || subPath === '/company';
  const isMarkets = subPath === '/markets';
  const isInsights = subPath === '/insights' || subPath === '/blog';
  const isArticleDetail = subPath.startsWith('/insights/') || subPath.startsWith('/blog/');
  const isRequestQuote = subPath === '/request-quote';
  const isBuyerInquiry = subPath === '/buyer-inquiry' || subPath === '/sample-request';
  const isPartners = subPath === '/partners';
  const isAdminRoute = subPath === '/admin' || subPath.startsWith('/admin/');

  const isKnownRoute =
    isHome ||
    isProducts ||
    isProductCategory ||
    isProductDetail ||
    isExport ||
    isQuality ||
    isFacility ||
    isAbout ||
    isMarkets ||
    isInsights ||
    isArticleDetail ||
    isRequestQuote ||
    isBuyerInquiry ||
    isPartners ||
    isAdminRoute;

  const homeUrl = currentLangPrefix ? `${currentLangPrefix}/` : '/';

  // Check admin session with backend only when visiting /admin routes
  useEffect(() => {
    if (!isAdminRoute || adminUser) {
      setCheckingAdminAuth(false);
      return;
    }

    let isMounted = true;
    setCheckingAdminAuth(true);

    adminFetch('/api/admin/me')
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => {
        if (!isMounted) return;
        if (data.authenticated && data.user) {
          setAdminUser(data.user);
        } else {
          setAdminUser(null);
        }
      })
      .catch(() => {
        if (isMounted) setAdminUser(null);
      })
      .finally(() => {
        if (isMounted) setCheckingAdminAuth(false);
      });

    return () => {
      isMounted = false;
    };
  }, [isAdminRoute, adminUser]);

  const activeCategories = categories
    .filter((cat) => cat.isActive !== false)
    .sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || a.name.localeCompare(b.name));

  // Resolve targeted product category for /products/category/:slug
  let selectedCategoryObj: ProductCategory | undefined;
  let activeCategorySlug: string | undefined;
  if (isProductCategory) {
    activeCategorySlug = decodeURIComponent(subPath.replace('/products/category/', '').replace(/\/+$/, '').trim()).toLowerCase();
    selectedCategoryObj = activeCategories.find(
      (cat) =>
        cat.slug.toLowerCase() === activeCategorySlug ||
        cat.id.toLowerCase() === activeCategorySlug
    );
  }

  // Find targeted product for ProductDetailPage (strict match)
  let selectedProduct: ExportCommodity | undefined;
  if (isProductDetail) {
    const slugOrId = decodeURIComponent(subPath.replace('/products/', '').trim()).toLowerCase();
    selectedProduct = products.find(
      (p) => (p.slug || '').toLowerCase() === slugOrId || (p.id || '').toLowerCase() === slugOrId
    );
  }

  // Find targeted article for ArticleDetailPage (strict match)
  let selectedArticle: BlogPost | undefined;
  if (isArticleDetail) {
    const artIdOrSlug = decodeURIComponent(
      subPath.replace('/insights/', '').replace('/blog/', '').trim()
    ).toLowerCase();
    selectedArticle = blogPosts.find(
      (b) => (b.slug || '').toLowerCase() === artIdOrSlug || (b.id || '').toLowerCase() === artIdOrSlug
    );
  }

  const is404 =
    !isKnownRoute ||
    (!publicDataLoading && isProductCategory && !selectedCategoryObj) ||
    (!publicDataLoading && isProductDetail && !selectedProduct) ||
    (!publicDataLoading && isArticleDetail && !selectedArticle);

  // Fetch initial public data from Supabase-backed APIs
  useEffect(() => {
    if (isAdminRoute) return;

    let isMounted = true;
    setPublicDataLoading(true);
    setPublicDataError(null);

    const fetchJson = async (url: string) => {
      const response = await fetch(url, { cache: 'no-store' });
      const data = await response.json().catch(() => null);
      return { ok: response.ok, status: response.status, data };
    };

    Promise.all([
      fetchJson('/api/categories'),
      fetchJson('/api/products'),
      fetchJson('/api/blog'),
      fetchJson('/api/gallery'),
      fetchJson('/api/seo')
    ])
      .then(([catRes, prodRes, blogRes, galRes, seoRes]) => {
        if (!isMounted) return;

        const errors: string[] = [];

        if (catRes.ok && catRes.data && Array.isArray(catRes.data.categories)) {
          setCategories(catRes.data.categories);
        } else {
          setCategories([]);
          errors.push(catRes.data?.error || `Categories API HTTP ${catRes.status}`);
        }

        if (prodRes.ok && prodRes.data && Array.isArray(prodRes.data.products)) {
          setProducts(prodRes.data.products);
        } else {
          setProducts([]);
          errors.push(prodRes.data?.error || `Products API HTTP ${prodRes.status}`);
        }

        if (blogRes.ok && blogRes.data && Array.isArray(blogRes.data.posts)) {
          setBlogPosts(blogRes.data.posts);
        } else {
          setBlogPosts([]);
          errors.push(blogRes.data?.error || `Articles API HTTP ${blogRes.status}`);
        }

        if (galRes.ok && galRes.data && Array.isArray(galRes.data.items)) {
          setGalleryItems(galRes.data.items);
        } else {
          setGalleryItems([]);
          errors.push(galRes.data?.error || `Gallery API HTTP ${galRes.status}`);
        }

        if (seoRes.ok && seoRes.data && seoRes.data.metaTitle) {
          setSeoSettings(seoRes.data);
        } else if (!seoRes.ok) {
          errors.push(seoRes.data?.error || `SEO API HTTP ${seoRes.status}`);
        }

        setPublicDataError(errors.length > 0 ? errors[0] : null);
      })
      .catch((err: any) => {
        if (!isMounted) return;
        setCategories([]);
        setProducts([]);
        setBlogPosts([]);
        setGalleryItems([]);
        setPublicDataError(err?.message || 'Failed to load website data from Supabase.');
      })
      .finally(() => {
        if (isMounted) setPublicDataLoading(false);
      });

    pingVisitorPresence();

    return () => {
      isMounted = false;
    };
  }, [isAdminRoute]);

  // Synchronize Document Head Title, Meta Tags, Robots, Search Console & Tracking Scripts
  // (Canonical & hreflang alternates are owned by LanguageContext for 11-locale consistency)
  useEffect(() => {
    if (isAdminRoute) return;

    const rawDbTitle = seoSettings?.metaTitle?.trim() || '';
    const rawDbDesc = seoSettings?.metaDescription?.trim() || '';
    const hasCustomDbTitle = Boolean(rawDbTitle && !LEGACY_DEFAULT_META_TITLES.has(rawDbTitle));
    const hasCustomDbDesc = Boolean(rawDbDesc && !LEGACY_DEFAULT_META_DESCRIPTIONS.has(rawDbDesc));

    const baseTitle =
      currentLang === 'en' && hasCustomDbTitle
        ? rawDbTitle
        : ui.seo.homeTitle;
    const baseDescription =
      currentLang === 'en' && hasCustomDbDesc
        ? rawDbDesc
        : ui.seo.homeDesc;

    const rawDbOgImage = seoSettings?.ogImageUrl?.trim() || '';
    const resolvedDefaultImage =
      rawDbOgImage && !rawDbOgImage.includes('unsplash.com') && !rawDbOgImage.includes('hero-facility.jpg')
        ? rawDbOgImage
        : SITE_CONFIG.defaultOgImage;

    let activeTitle = baseTitle;
    let activeDescription = baseDescription;
    let activeImage = resolvedDefaultImage;
    let activeOgType: 'website' | 'article' | 'product' = 'website';
    let dynamicJsonLd: unknown | null = null;

    if (is404) {
      activeTitle = ui.seo.notFoundTitle;
      activeDescription = ui.notFound.description;
    } else if (isProductCategory && selectedCategoryObj) {
      const locCat = getLocalizedProductCategory(selectedCategoryObj, currentLang);
      activeTitle =
        currentLang === 'en' && selectedCategoryObj.seoTitle
          ? selectedCategoryObj.seoTitle
          : `${locCat.name} | Dried Seafood Global`;
      activeDescription =
        currentLang === 'en' && selectedCategoryObj.seoDescription
          ? selectedCategoryObj.seoDescription
          : locCat.description || ui.seo.productsDesc;
      activeImage = selectedCategoryObj.imageUrl || activeImage;

      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          getBreadcrumbSchema([
            { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
            { name: ui.common.products, url: buildCanonicalUrl(currentLang, '/products') },
            { name: locCat.name, url: buildCanonicalUrl(currentLang, `/products/category/${selectedCategoryObj.slug}`) }
          ]),
          {
            '@type': 'CollectionPage',
            name: activeTitle,
            description: activeDescription,
            url: buildCanonicalUrl(currentLang, `/products/category/${selectedCategoryObj.slug}`),
            isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` }
          }
        ]
      };
    } else if (isProductDetail && selectedProduct) {
      const locProd = getLocalizedCommodity(selectedProduct, currentLang);
      activeTitle =
        currentLang === 'en' && selectedProduct.metaTitle
          ? selectedProduct.metaTitle
          : `${locProd.name} | Dried Seafood Global`;
      activeDescription =
        currentLang === 'en' && selectedProduct.metaDescription
          ? selectedProduct.metaDescription
          : locProd.description || baseDescription;
      activeImage = selectedProduct.ogImageUrl || selectedProduct.imageUrl || activeImage;
      activeOgType = 'product';

      const productCanonical = buildCanonicalUrl(currentLang, `/products/${selectedProduct.slug || selectedProduct.id}`);
      const absProdImage = activeImage.startsWith('http')
        ? activeImage
        : `${SITE_CONFIG.domain}${activeImage.startsWith('/') ? activeImage : `/${activeImage}`}`;

      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          getBreadcrumbSchema([
            { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
            { name: ui.common.products, url: buildCanonicalUrl(currentLang, '/products') },
            { name: locProd.name, url: productCanonical }
          ]),
          {
            '@type': 'Product',
            name: locProd.name,
            description: activeDescription,
            image: absProdImage,
            sku: selectedProduct.id,
            mpn: selectedProduct.hsCode || undefined,
            category: selectedProduct.category,
            brand: {
              '@type': 'Brand',
              name: 'Dried Seafood Global'
            },
            offers: {
              '@type': 'Offer',
              url: productCanonical,
              priceCurrency: 'USD',
              price: Number(selectedProduct.priceUSDPerKg || selectedProduct.price || 15).toFixed(2),
              availability: 'https://schema.org/InStock',
              itemCondition: 'https://schema.org/NewCondition'
            }
          }
        ]
      };
    } else if (isProducts) {
      activeTitle = ui.seo.productsTitle;
      activeDescription = ui.seo.productsDesc;
      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          getBreadcrumbSchema([
            { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
            { name: ui.common.products, url: buildCanonicalUrl(currentLang, '/products') }
          ]),
          {
            '@type': 'CollectionPage',
            name: activeTitle,
            description: activeDescription,
            url: buildCanonicalUrl(currentLang, '/products'),
            isPartOf: { '@id': `${SITE_CONFIG.domain}/#website` }
          }
        ]
      };
    } else if (isExport) {
      activeTitle = ui.seo.exportTitle;
      activeDescription = `${ui.seo.exportTitle} - Dried Seafood Global (PT Samdura Bara Persada).`;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.seo.exportTitle.split(' | ')[0], url: buildCanonicalUrl(currentLang, '/export-process') }
      ]);
    } else if (isQuality) {
      activeTitle = ui.seo.qualityTitle;
      activeDescription = `${ui.seo.qualityTitle} - HACCP Grade A & BKIPM Quarantine certified.`;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.seo.qualityTitle.split(' | ')[0], url: buildCanonicalUrl(currentLang, '/quality') }
      ]);
    } else if (isFacility) {
      activeTitle = ui.seo.facilityTitle;
      activeDescription = `${ui.seo.facilityTitle} - Solar Dome & cold-storage processing hubs in Indonesia.`;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.seo.facilityTitle.split(' | ')[0], url: buildCanonicalUrl(currentLang, '/facility') }
      ]);
    } else if (isAbout) {
      activeTitle = ui.seo.aboutTitle;
      activeDescription = ui.aboutPage.subtitle || baseDescription;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.common.about, url: buildCanonicalUrl(currentLang, '/about') }
      ]);
    } else if (isMarkets) {
      activeTitle = ui.seo.marketsTitle;
      activeDescription = `${ui.seo.marketsTitle} - Wholesale dried seafood exports worldwide.`;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.seo.marketsTitle.split(' | ')[0], url: buildCanonicalUrl(currentLang, '/markets') }
      ]);
    } else if (isInsights) {
      activeTitle = ui.seo.insightsTitle;
      activeDescription = ui.insightsPage.subtitle || baseDescription;
      dynamicJsonLd = getBreadcrumbSchema([
        { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
        { name: ui.common.articles, url: buildCanonicalUrl(currentLang, '/insights') }
      ]);
    } else if (isArticleDetail && selectedArticle) {
      const locArt = getLocalizedArticle(selectedArticle, currentLang);
      activeTitle =
        currentLang === 'en' && selectedArticle.metaTitle
          ? selectedArticle.metaTitle
          : `${locArt.title} | Dried Seafood Global`;
      activeDescription =
        currentLang === 'en' && selectedArticle.metaDescription
          ? selectedArticle.metaDescription
          : locArt.excerpt || baseDescription;
      activeImage = selectedArticle.ogImageUrl || selectedArticle.coverImage || activeImage;
      activeOgType = 'article';

      const articleCanonical = buildCanonicalUrl(currentLang, `/insights/${selectedArticle.slug || selectedArticle.id}`);
      const absArtImage = activeImage.startsWith('http')
        ? activeImage
        : `${SITE_CONFIG.domain}${activeImage.startsWith('/') ? activeImage : `/${activeImage}`}`;

      dynamicJsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
          getBreadcrumbSchema([
            { name: ui.common.home, url: buildCanonicalUrl(currentLang, '/') },
            { name: ui.common.articles, url: buildCanonicalUrl(currentLang, '/insights') },
            { name: locArt.title, url: articleCanonical }
          ]),
          {
            '@type': 'BlogPosting',
            headline: locArt.title,
            description: activeDescription,
            image: absArtImage,
            datePublished: selectedArticle.publishedAt || undefined,
            dateModified: selectedArticle.updatedAt || selectedArticle.publishedAt || undefined,
            author: {
              '@type': 'Person',
              name: selectedArticle.author?.name || 'Dried Seafood Global Editorial'
            },
            publisher: {
              '@type': 'Organization',
              name: 'Dried Seafood Global',
              logo: {
                '@type': 'ImageObject',
                url: `${SITE_CONFIG.domain}/logo-dsg.png`
              }
            },
            mainEntityOfPage: articleCanonical
          }
        ]
      };
    } else if (isRequestQuote) {
      activeTitle = ui.seo.quoteTitle;
      activeDescription = ui.quotePage.subtitle || baseDescription;
    } else if (isBuyerInquiry) {
      activeTitle = ui.seo.sampleTitle;
      activeDescription = `${ui.seo.sampleTitle} - Dried Seafood Global.`;
    } else if (isPartners) {
      activeTitle = ui.seo.partnersTitle;
      activeDescription = ui.partnersPage.desc || baseDescription;
    }

    const absOgImage = activeImage.startsWith('http')
      ? activeImage
      : `${SITE_CONFIG.domain}${activeImage.startsWith('/') ? activeImage : `/${activeImage}`}`;

    document.title = activeTitle;
    upsertMetaTag('name', 'description', activeDescription);
    upsertMetaTag('property', 'og:type', activeOgType);
    upsertMetaTag('property', 'og:site_name', 'Dried Seafood Global');
    upsertMetaTag('property', 'og:title', activeTitle);
    upsertMetaTag('property', 'og:description', activeDescription);
    upsertMetaTag('property', 'og:image', absOgImage);
    upsertMetaTag('name', 'twitter:title', activeTitle);
    upsertMetaTag('name', 'twitter:description', activeDescription);
    upsertMetaTag('name', 'twitter:image', absOgImage);
    upsertDynamicJsonLd(dynamicJsonLd);

    if (is404) {
      upsertMetaTag('name', 'robots', 'noindex, nofollow');
    } else if (seoSettings) {
      const robotsRule = `${seoSettings.robotsIndex !== false ? 'index' : 'noindex'},${seoSettings.robotsFollow !== false ? 'follow' : 'nofollow'}`;
      upsertMetaTag('name', 'robots', robotsRule);
    } else {
      upsertMetaTag('name', 'robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
    }

    if (seoSettings) {
      const kwList = seoSettings.keywords?.length ? seoSettings.keywords : seoSettings.focusKeywords;
      if (kwList && kwList.length > 0) {
        upsertMetaTag('name', 'keywords', kwList.join(', '));
      }
      if (seoSettings.author) {
        upsertMetaTag('name', 'author', seoSettings.author);
      }
      if (seoSettings.googleSearchConsoleKey) {
        const cleanVerification = seoSettings.googleSearchConsoleKey.replace(/^google-site-verification=/i, '').trim();
        if (cleanVerification) {
          upsertMetaTag('name', 'google-site-verification', cleanVerification);
        }
      }
      if (seoSettings.googleAnalyticsId) {
        initGoogleAnalytics(seoSettings.googleAnalyticsId);
      }
      if (seoSettings.googleTagManagerId) {
        initGoogleTagManager(seoSettings.googleTagManagerId);
      }
    }
  }, [
    isAdminRoute,
    is404,
    currentLang,
    ui,
    seoSettings,
    currentPath,
    selectedProduct,
    selectedCategoryObj,
    selectedArticle,
    isProducts,
    isProductCategory,
    isProductDetail,
    isExport,
    isQuality,
    isFacility,
    isAbout,
    isMarkets,
    isInsights,
    isArticleDetail,
    isRequestQuote,
    isBuyerInquiry,
    isPartners,
    isHome
  ]);

  // Active section tracking for homepage
  const [activeSection, setActiveSection] = useState<string>('hero');
  useEffect(() => {
    if (!isHome) return;
    const handleScroll = () => {
      const sections = ['hero', 'tentang', 'komoditas', 'alur-ekspor', 'kalkulator', 'galeri', 'testimoni', 'lokasi', 'blog', 'kontak'];
      const scrollPosition = window.scrollY + 250;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const handleScrollTo = (id: string) => {
    if (!isHome) {
      navigateTo(homeUrl);
      setTimeout(() => {
        const targetElement = document.querySelector(id);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    const targetElement = document.querySelector(id);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    setActiveQuoteCommodity(serviceTitle);
    navigateTo(`/request-quote?commodity=${encodeURIComponent(serviceTitle)}`);
  };

  const handleSelectCommodityForQuote = (commodityName: string) => {
    setActiveQuoteCommodity(commodityName);
    navigateTo(`/request-quote?commodity=${encodeURIComponent(commodityName)}`);
  };

  const handleBookFromCalculator = (bookingDetails: {
    origin: string;
    destination: string;
    weight: number;
    courierName: string;
    estimatedPriceUSD: number;
  }) => {
    setPrefilledBooking(bookingDetails);
    setPrefilledService('');
    navigateTo('/request-quote');
  };

  const handleAddBlogComment = async (
    postId: string,
    comment: { author: string; email: string; content: string }
  ): Promise<BlogComment> => {
    const response = await fetch(`/api/blog/${encodeURIComponent(postId)}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(comment)
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success || !data.comment) {
      throw new Error(data.error || 'Failed to save comment to database.');
    }

    const savedComment: BlogComment = data.comment;
    setBlogPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...(post.comments || []), savedComment]
          };
        }
        return post;
      })
    );

    return savedComment;
  };

  // Admin Route: completely isolated from public pages
  if (isAdminRoute) {
    if (checkingAdminAuth) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-2 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
          <div className="text-xs font-mono text-slate-400">Verifying Supabase Auth session...</div>
        </div>
      );
    }

    if (!adminUser) {
      return (
        <AdminLogin
          onLoginSuccess={(user, token) => {
            if (token) setAdminAccessToken(token);
            setAdminUser(user);
          }}
        />
      );
    }

    return (
      <AdminLayout
        currentUser={adminUser}
        onLogout={() => {
          clearAdminAccessToken();
          setAdminUser(null);
          window.history.pushState({}, '', '/');
          setCurrentPath('/');
        }}
      />
    );
  }

  // Detail Loading Screen while resolving Product/Category/Article slug directly from Supabase
  if (publicDataLoading && (isProductDetail || isProductCategory || isArticleDetail)) {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-800 font-sans">
        <Navbar
          categories={activeCategories}
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
          onScrollTo={handleScrollTo}
          onNavigate={navigateTo}
          currentPath={currentPath}
          activeSection={activeSection}
          activeVisitors={liveVisitors}
        />
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 py-12">
          <div className="w-10 h-10 border-2 border-[#009bb3]/30 border-t-[#009bb3] rounded-full animate-spin" />
          <div className="text-xs font-medium text-slate-500">{ui.common.loadingSupabase}</div>
        </div>
        <Footer
          categories={activeCategories}
          onScrollTo={handleScrollTo}
          onNavigate={navigateTo}
          onOpenCompany={() => navigateTo('/about')}
          onOpenPartners={() => navigateTo('/partners')}
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpen404={() => navigateTo('/404')}
        />
      </div>
    );
  }

  // 404 Handler
  if (is404) {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-800 font-sans selection:bg-[#009bb3] selection:text-white">
        <Navbar
          categories={activeCategories}
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
          onScrollTo={handleScrollTo}
          onNavigate={navigateTo}
          currentPath={currentPath}
          activeSection={activeSection}
          activeVisitors={liveVisitors}
        />
        <NotFoundPage
          onBackToHome={() => navigateTo(homeUrl)}
          onScrollToSection={(sectionId) => {
            navigateTo(homeUrl);
            setTimeout(() => {
              handleScrollTo(sectionId);
            }, 120);
          }}
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
        />
        <Footer
          categories={activeCategories}
          onScrollTo={handleScrollTo}
          onNavigate={navigateTo}
          onOpenCompany={() => navigateTo('/about')}
          onOpenPartners={() => navigateTo('/partners')}
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpen404={() => navigateTo('/404')}
        />
      </div>
    );
  }

  // Public Layout rendering Header + Active Page + Footer
  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-800 font-sans selection:bg-[#009bb3] selection:text-white">
      {/* Top Fixed Header Navbar */}
      <Navbar
        categories={activeCategories}
        onOpenSSLModal={() => setIsSSLModalOpen(true)}
        onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
        onScrollTo={handleScrollTo}
        onNavigate={navigateTo}
        currentPath={currentPath}
        activeSection={activeSection}
        activeVisitors={liveVisitors}
      />

      {publicDataError && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs text-amber-900">
          Supabase connection unavailable ({publicDataError}). Please check active environment configuration.
        </div>
      )}

      {/* Main Content Router */}
      <main>
        {isHome && (
          <>
            <Hero
              onScrollTo={handleScrollTo}
              onOpenSSLModal={() => setIsSSLModalOpen(true)}
              onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
            />
            <AboutServices
              onSelectServiceForQuote={handleSelectServiceForQuote}
              onNavigate={navigateTo}
            />
            <ExportCommodities
              products={products}
              categories={activeCategories}
              onSelectCommodityForQuote={handleSelectCommodityForQuote}
              onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
              onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
              onNavigateProducts={() => navigateTo(`${currentLangPrefix}/products`)}
            />
            <ExportProcessWorkflow />
            <GlobalShippingCalculator onBookInquiry={handleBookFromCalculator} />
            <PhotoGallery
              items={galleryItems}
              onNavigateFacility={() => navigateTo('/facility')}
            />
            <BuyerTestimonials />
            <LocationMap />
            <BlogSection
              posts={blogPosts}
              onAddComment={handleAddBlogComment}
              onNavigateInsights={() => navigateTo('/insights')}
            />
            <ContactSection
              prefilledService={prefilledService}
              prefilledBooking={prefilledBooking}
              onOpenSSLModal={() => setIsSSLModalOpen(true)}
            />
          </>
        )}

        {(isProducts || (isProductCategory && selectedCategoryObj)) && (
          <ProductsPage
            products={products}
            categories={activeCategories}
            activeCategorySlug={selectedCategoryObj?.slug}
            onSelectCategorySlug={(slug) =>
              navigateTo(slug ? `/products/category/${encodeURIComponent(slug)}` : '/products')
            }
            onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
            onRequestQuote={handleSelectCommodityForQuote}
            onRequestSample={(p) => {
              const loc = getLocalizedCommodity(p, currentLang);
              setActiveQuoteCommodity(loc.name);
              navigateTo(`/buyer-inquiry?commodity=${encodeURIComponent(loc.name)}`);
            }}
            onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isProductDetail && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            categories={activeCategories}
            onSelectCategorySlug={(slug) =>
              navigateTo(`/products/category/${encodeURIComponent(slug)}`)
            }
            onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
            onRequestQuote={handleSelectCommodityForQuote}
            onRequestSample={(prodName) => {
              setActiveQuoteCommodity(prodName);
              navigateTo(`/buyer-inquiry?commodity=${encodeURIComponent(prodName)}`);
            }}
            onNavigateProducts={() => navigateTo(`${currentLangPrefix}/products`)}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isExport && (
          <ExportProcessPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onRequestSample={() => navigateTo('/buyer-inquiry')}
            onNavigateProducts={() => navigateTo('/products')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isQuality && (
          <QualityPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onRequestSample={() => navigateTo('/buyer-inquiry')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isFacility && (
          <FacilityPage
            items={galleryItems}
            loading={publicDataLoading}
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isAbout && (
          <AboutPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo(homeUrl)}
            onNavigateProducts={() => navigateTo('/products')}
          />
        )}

        {isMarkets && (
          <MarketsPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isInsights && (
          <InsightsPage
            articles={blogPosts}
            onSelectArticle={(a) => navigateTo(`/insights/${a.slug || a.id}`)}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isArticleDetail && selectedArticle && (
          <ArticleDetailPage
            article={selectedArticle}
            allArticles={blogPosts}
            onSelectArticle={(a) => navigateTo(`/insights/${a.slug || a.id}`)}
            onAddComment={handleAddBlogComment}
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateInsights={() => navigateTo('/insights')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isRequestQuote && (
          <RequestQuotePage
            initialCommodity={activeQuoteCommodity}
            isSampleMode={false}
            products={products}
            onNavigateHome={() => navigateTo(homeUrl)}
            onNavigateProducts={() => navigateTo('/products')}
          />
        )}

        {isBuyerInquiry && (
          <RequestQuotePage
            initialCommodity={activeQuoteCommodity}
            isSampleMode={true}
            products={products}
            onNavigateHome={() => navigateTo(homeUrl)}
            onNavigateProducts={() => navigateTo('/products')}
          />
        )}

        {isPartners && (
          <PartnersPage
            onBackToHome={() => navigateTo(homeUrl)}
            onOpenContact={() => navigateTo('/request-quote')}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        categories={activeCategories}
        onScrollTo={handleScrollTo}
        onNavigate={navigateTo}
        onOpenCompany={() => navigateTo('/about')}
        onOpenPartners={() => navigateTo('/partners')}
        onOpenSSLModal={() => setIsSSLModalOpen(true)}
        onOpen404={() => navigateTo('/404')}
      />

      {/* Modals & Floating Tools */}
      <SSLSecurityModal
        isOpen={isSSLModalOpen}
        onClose={() => setIsSSLModalOpen(false)}
      />

      <ExportCatalogModal
        isOpen={isCatalogModalOpen}
        products={products}
        onClose={() => setIsCatalogModalOpen(false)}
        onSelectCommodityForQuote={handleSelectCommodityForQuote}
      />

      <WhatsAppFloatingWidget />
    </div>
  );
}
