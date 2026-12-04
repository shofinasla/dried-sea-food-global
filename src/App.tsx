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

import { BlogPost, BlogComment, GalleryItem, SEOSettings, ExportCommodity } from './types';
import { initGoogleAnalytics, initGoogleTagManager, pingVisitorPresence, trackMetaPageView } from './utils/analytics';
import { adminFetch, clearAdminAccessToken, setAdminAccessToken } from './utils/adminAuth';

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

function upsertLinkTag(rel: string, href?: string) {
  if (typeof document === 'undefined' || !href) return;
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function App() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [products, setProducts] = useState<ExportCommodity[]>([]);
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

  // Selected commodity for quotation
  const [activeQuoteCommodity, setActiveQuoteCommodity] = useState<string>('');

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
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  // Route Parser: Extracts language subdirectory and page subpath
  const normalizedRaw = currentPath.toLowerCase().replace(/\/+$/, '') || '/';

  let currentLangPrefix = '';
  let subPath = normalizedRaw;

  const langMatch = normalizedRaw.match(/^\/(id|zh|ja|ko|ar|es|fr|de|vi|ru)(\/|$)/);
  if (langMatch) {
    currentLangPrefix = `/${langMatch[1]}`;
    subPath = normalizedRaw.slice(langMatch[0].length - 1) || '/';
    if (!subPath.startsWith('/')) subPath = `/${subPath}`;
  }

  // Exact or prefix checks for pages
  const isHome = subPath === '/' || subPath === '/index.html';
  const isProducts = subPath === '/products';
  const isProductDetail = subPath.startsWith('/products/');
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
  const isAdminRoute = subPath === '/admin' || normalizedRaw === '/admin' || normalizedRaw.startsWith('/admin/');

  const isKnownRoute =
    isHome ||
    isProducts ||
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

  // Find targeted product for ProductDetailPage (strict match, never silently fall back to wrong product)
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
    (!publicDataLoading && isProductDetail && !selectedProduct) ||
    (!publicDataLoading && isArticleDetail && !selectedArticle);

  // Fetch initial public data from Supabase-backed APIs (no fallback to seed/localStorage)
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
      fetchJson('/api/products'),
      fetchJson('/api/blog'),
      fetchJson('/api/gallery'),
      fetchJson('/api/seo')
    ])
      .then(([prodRes, blogRes, galRes, seoRes]) => {
        if (!isMounted) return;

        const errors: string[] = [];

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
        setProducts([]);
        setBlogPosts([]);
        setGalleryItems([]);
        setPublicDataError(err?.message || 'Gagal memuat data website dari Supabase.');
      })
      .finally(() => {
        if (isMounted) setPublicDataLoading(false);
      });

    pingVisitorPresence();

    return () => {
      isMounted = false;
    };
  }, [isAdminRoute]);

  // Synchronize Document Head Title, Meta Tags, Canonical, Search Console & Tracking Scripts from Supabase SEO
  useEffect(() => {
    if (isAdminRoute) return;

    const baseTitle = seoSettings?.metaTitle || 'Dried Seafood Global | Indonesian Dried Seafood Exporter | PT Samdura Bara Persada';
    const baseDescription =
      seoSettings?.metaDescription ||
      'Eksportir hasil laut dan ikan asin kering higienis standar ekspor dari Indonesia bersertifikasi HACCP & BKIPM.';

    let activeTitle = baseTitle;
    let activeDescription = baseDescription;
    let activeImage = seoSettings?.ogImageUrl;

    if (isProductDetail && selectedProduct) {
      activeTitle = selectedProduct.metaTitle || `${selectedProduct.name} Supplier & Exporter | Dried Seafood Global`;
      activeDescription = selectedProduct.metaDescription || selectedProduct.description || baseDescription;
      activeImage = selectedProduct.ogImageUrl || selectedProduct.imageUrl || activeImage;
    } else if (isProducts) {
      activeTitle = `Export Dried Seafood Products Catalog | Dried Seafood Global`;
    } else if (isExport) {
      activeTitle = `9-Step B2B Dried Seafood Export Process & Compliance | Dried Seafood Global`;
    } else if (isQuality) {
      activeTitle = `HACCP Quality Standards & Solar Dome Processing | Dried Seafood Global`;
    } else if (isFacility) {
      activeTitle = `Muara Baru Processing & Storage Facilities | Dried Seafood Global`;
    } else if (isAbout) {
      activeTitle = `About PT Samdura Bara Persada - Indonesian Marine Exporter | Dried Seafood Global`;
    } else if (isMarkets) {
      activeTitle = `Global Export Markets & International Shipping Ports | Dried Seafood Global`;
    } else if (isInsights) {
      activeTitle = `Export Insights & Seafood Buyer Intelligence | Dried Seafood Global`;
    } else if (isArticleDetail && selectedArticle) {
      activeTitle = selectedArticle.metaTitle || `${selectedArticle.title} | Dried Seafood Global Insights`;
      activeDescription = selectedArticle.metaDescription || selectedArticle.excerpt || baseDescription;
      activeImage = selectedArticle.ogImageUrl || selectedArticle.coverImage || activeImage;
    } else if (isRequestQuote) {
      activeTitle = `Request Official B2B Export Quotation (RFQ) | Dried Seafood Global`;
    } else if (isBuyerInquiry) {
      activeTitle = `Buyer Inquiry & Quality Sample Request | Dried Seafood Global`;
    }

    document.title = activeTitle;
    upsertMetaTag('name', 'description', activeDescription);
    upsertMetaTag('property', 'og:title', activeTitle);
    upsertMetaTag('property', 'og:description', activeDescription);
    if (activeImage) {
      upsertMetaTag('property', 'og:image', activeImage);
    }
    if (seoSettings) {
      const kwList = seoSettings.keywords?.length ? seoSettings.keywords : seoSettings.focusKeywords;
      if (kwList && kwList.length > 0) {
        upsertMetaTag('name', 'keywords', kwList.join(', '));
      }
      if (seoSettings.author) {
        upsertMetaTag('name', 'author', seoSettings.author);
      }
      const robotsRule = `${seoSettings.robotsIndex !== false ? 'index' : 'noindex'},${seoSettings.robotsFollow !== false ? 'follow' : 'nofollow'}`;
      upsertMetaTag('name', 'robots', robotsRule);
      if (seoSettings.canonicalUrl) {
        upsertLinkTag('canonical', seoSettings.canonicalUrl);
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
    seoSettings,
    currentPath,
    selectedProduct,
    selectedArticle,
    isProducts,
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
    navigateTo('/request-quote');
  };

  const handleSelectCommodityForQuote = (commodityName: string) => {
    setActiveQuoteCommodity(commodityName);
    navigateTo('/request-quote');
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
      throw new Error(data.error || 'Gagal menyimpan komentar ke database.');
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
          navigateTo('/');
        }}
      />
    );
  }

  // Detail Loading Screen while resolving Product/Article slug directly from Supabase
  if (publicDataLoading && (isProductDetail || isArticleDetail)) {
    return (
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-800 font-sans">
        <Navbar
          onOpenSSLModal={() => setIsSSLModalOpen(true)}
          onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
          onScrollTo={handleScrollTo}
          onNavigate={navigateTo}
          currentPath={currentPath}
          activeSection={activeSection}
          activeVisitors={liveVisitors}
        />
        <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 pt-24">
          <div className="w-10 h-10 border-2 border-[#009bb3]/30 border-t-[#009bb3] rounded-full animate-spin" />
          <div className="text-xs font-medium text-slate-500">Memuat data dari Supabase...</div>
        </div>
        <Footer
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
          Koneksi database Supabase belum tersedia ({publicDataError}). Pastikan konfigurasi environment Supabase sudah aktif.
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
              onSelectCommodityForQuote={handleSelectCommodityForQuote}
              onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
              onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
              onNavigateProducts={() => navigateTo(currentLangPrefix ? `${currentLangPrefix}/products` : '/products')}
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

        {isProducts && (
          <ProductsPage
            products={products}
            onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
            onRequestQuote={handleSelectCommodityForQuote}
            onRequestSample={(p) => {
              setActiveQuoteCommodity(p.name);
              navigateTo(`${currentLangPrefix}/buyer-inquiry`);
            }}
            onOpenCatalogModal={() => setIsCatalogModalOpen(true)}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isProductDetail && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            onSelectProduct={(p) => navigateTo(`${currentLangPrefix}/products/${p.slug || p.id}`)}
            onRequestQuote={handleSelectCommodityForQuote}
            onRequestSample={(prodName) => {
              setActiveQuoteCommodity(prodName);
              navigateTo(`${currentLangPrefix}/buyer-inquiry`);
            }}
            onNavigateProducts={() => navigateTo(currentLangPrefix ? `${currentLangPrefix}/products` : '/products')}
            onNavigateHome={() => navigateTo(homeUrl)}
          />
        )}

        {isExport && (
          <ExportProcessPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onRequestSample={() => navigateTo('/buyer-inquiry')}
            onNavigateProducts={() => navigateTo('/products')}
            onNavigateHome={() => navigateTo('/')}
          />
        )}

        {isQuality && (
          <QualityPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onRequestSample={() => navigateTo('/buyer-inquiry')}
            onNavigateHome={() => navigateTo('/')}
          />
        )}

        {isFacility && (
          <FacilityPage
            items={galleryItems}
            loading={publicDataLoading}
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo('/')}
          />
        )}

        {isAbout && (
          <AboutPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo('/')}
            onNavigateProducts={() => navigateTo('/products')}
          />
        )}

        {isMarkets && (
          <MarketsPage
            onRequestQuote={() => navigateTo('/request-quote')}
            onNavigateHome={() => navigateTo('/')}
          />
        )}

        {isInsights && (
          <InsightsPage
            articles={blogPosts}
            onSelectArticle={(a) => navigateTo(`/insights/${a.slug || a.id}`)}
            onNavigateHome={() => navigateTo('/')}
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
            onNavigateHome={() => navigateTo('/')}
          />
        )}

        {isRequestQuote && (
          <RequestQuotePage
            initialCommodity={activeQuoteCommodity}
            isSampleMode={false}
            products={products}
            onNavigateHome={() => navigateTo('/')}
            onNavigateProducts={() => navigateTo('/products')}
          />
        )}

        {isBuyerInquiry && (
          <RequestQuotePage
            initialCommodity={activeQuoteCommodity}
            isSampleMode={true}
            products={products}
            onNavigateHome={() => navigateTo('/')}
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
