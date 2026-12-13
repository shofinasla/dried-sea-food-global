import { GoogleGenAI } from '@google/genai';
import type { Env } from './types';
import type { BlogPost, ContactInquiry, ExportCommodity, GalleryItem } from '../src/types';
import {
  authenticateRequest,
  changeAdminPasswordWithSupabase,
  createClearSessionCookie,
  createSessionCookie,
  loginAdminWithSupabase
} from './auth';
import { workerCountries, workerCouriers } from './data';
import {
  getSupabaseConfigStatus,
  getSupabaseServiceClient,
  getSupabaseStorageBucket,
  resolveEnvVar,
  SupabaseConfigError
} from './supabase';
import {
  addArticleComment,
  CategoryOperationError,
  createArticle,
  createGalleryItem,
  createInquiry,
  createProduct,
  createProductCategory,
  deleteArticle,
  deleteGalleryItem,
  deleteInquiry,
  deleteProduct,
  deleteProductCategory,
  getArticleByIdOrSlug,
  getArticles,
  getGalleryItems,
  getInquiries,
  getProductByIdOrSlug,
  getProductCategories,
  getProductCategoryByIdOrSlug,
  getProducts,
  getSeoSettings,
  getSiteContent,
  getWebsiteSettings,
  reorderProductCategories,
  resolveProductCategoryFromDb,
  saveSeoSettings,
  saveWebsiteSettings,
  updateArticle,
  updateGalleryItem,
  updateInquiryStatus,
  updateProduct,
  updateProductCategory,
  uploadMediaToSupabaseStorage
} from './supabase-data';

async function resolveCorsOrigin(request: Request, env: Env): Promise<string | null> {
  const reqOrigin = request.headers.get('origin');
  if (!reqOrigin) return null;

  const urlOrigin = new URL(request.url).origin;
  if (reqOrigin === urlOrigin) return reqOrigin;

  const configuredOrigin = await resolveEnvVar(env, 'ALLOWED_ORIGIN');
  if (configuredOrigin) {
    const allowed = configuredOrigin
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (allowed.includes(reqOrigin)) return reqOrigin;
  }

  try {
    const parsed = new URL(reqOrigin);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1') {
      return reqOrigin;
    }
  } catch {
    return null;
  }

  return null;
}

function applyStandardApiHeaders(headers: Headers, corsOrigin: string | null) {
  headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
  headers.set('Pragma', 'no-cache');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');

  if (corsOrigin) {
    headers.set('Access-Control-Allow-Origin', corsOrigin);
    headers.set('Access-Control-Allow-Credentials', 'true');
    headers.set('Vary', 'Origin');
  }
}

function jsonResponse(
  data: any,
  status: number = 200,
  extraHeaders: HeadersInit = {},
  corsOrigin: string | null = null
): Response {
  const headers = new Headers(extraHeaders);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json; charset=utf-8');
  }
  applyStandardApiHeaders(headers, corsOrigin);
  return new Response(JSON.stringify(data), { status, headers });
}

function methodNotAllowed(allowedMethods: string[], corsOrigin: string | null = null): Response {
  const headers = new Headers({
    Allow: allowedMethods.join(', ')
  });
  return jsonResponse(
    {
      success: false,
      error: 'Method Not Allowed',
      allowedMethods
    },
    405,
    headers,
    corsOrigin
  );
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function handleApiRequest(
  request: Request,
  env: Env,
  _ctx?: any
): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname;
  const method = request.method.toUpperCase();
  const corsOrigin = await resolveCorsOrigin(request, env);

  // Handle CORS Preflight cleanly
  if (method === 'OPTIONS') {
    const preflightHeaders = new Headers({
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Max-Age': '86400'
    });
    if (corsOrigin) {
      preflightHeaders.set('Access-Control-Allow-Origin', corsOrigin);
      preflightHeaders.set('Access-Control-Allow-Credentials', 'true');
      preflightHeaders.set('Vary', 'Origin');
    }
    return new Response(null, { status: 204, headers: preflightHeaders });
  }

  try {
    const bucket = await getSupabaseStorageBucket(env);

    // ----------------------------------------------------
    // 1. HEALTH & SUPABASE CONNECTIVITY CHECKS
    // ----------------------------------------------------
    if (pathname === '/api/health') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const status = await getSupabaseConfigStatus(env);
      return jsonResponse(
        {
          status: status.configured ? 'ok' : 'misconfigured',
          service: 'Dried Seafood Global API',
          architecture: 'supabase-only',
          supabaseConfigured: status.configured,
          storageBucket: status.bucket,
          timestamp: new Date().toISOString()
        },
        200,
        {},
        corsOrigin
      );
    }

    if (pathname === '/api/test-supabase') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const { count, error } = await supabase
        .from('products')
        .select('id', { count: 'exact', head: true });

      if (error) {
        return jsonResponse(
          {
            success: false,
            service: 'supabase',
            error: error.message
          },
          500,
          {},
          corsOrigin
        );
      }

      return jsonResponse(
        {
          success: true,
          service: 'supabase',
          database: 'connected',
          products_count: count ?? 0,
          storage_bucket: bucket
        },
        200,
        {},
        corsOrigin
      );
    }

    // ----------------------------------------------------
    // 2. GOOGLE MERCHANT CENTER XML FEED (SUPABASE LIVE)
    // ----------------------------------------------------
    if (pathname === '/feed/google-merchant-center.xml' || pathname === '/feed/gmc-products.xml') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const products = await getProducts(supabase, { includeDrafts: false });
      const nowUtc = new Date().toUTCString();

      const itemsXml = products
        .map((c) => {
          const priceUSD = Number(c.priceUSDPerKg || c.price || 15).toFixed(2);
          const cleanTitle = escapeXml(`${c.name} (${c.indonesianName})`);
          const cleanDesc = escapeXml(c.description || `${c.name} - Certified Indonesian Dried Seafood Trade Quality.`);
          const cleanCategory = escapeXml(c.category || 'Dried Seafood');
          const productLink = `https://www.driedseafoodglobal.com/products/${encodeURIComponent(c.slug || c.id)}`;
          const imageLink = c.imageUrl?.startsWith('http')
            ? c.imageUrl
            : `https://www.driedseafoodglobal.com${c.imageUrl?.startsWith('/') ? c.imageUrl : `/${c.imageUrl || ''}`}`;

          return `
    <item>
      <g:id>${escapeXml(`DSG-${c.id.toUpperCase()}`)}</g:id>
      <g:title>${cleanTitle}</g:title>
      <g:description>${cleanDesc}</g:description>
      <g:link>${escapeXml(productLink)}</g:link>
      <g:image_link>${escapeXml(imageLink)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${priceUSD} USD</g:price>
      <g:brand>Dried Seafood Global</g:brand>
      <g:mpn>${escapeXml(c.hsCode || '0305.59.21')}</g:mpn>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>Food &gt; Seafood &gt; Dried Fish &gt; ${cleanCategory}</g:product_type>
      <g:google_product_category>Food, Beverages &amp; Tobacco &gt; Food Items &gt; Meat, Seafood &amp; Eggs &gt; Seafood</g:google_product_category>
    </item>`;
        })
        .join('');

      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>PT Samdura Bara Persada (Dried Seafood Global) - B2B Product Catalog Feed</title>
    <link>https://www.driedseafoodglobal.com/</link>
    <description>Google Merchant Center Official Feed for Indonesian High-Grade Dried Seafood Commodities.</description>
    <lastBuildDate>${nowUtc}</lastBuildDate>${itemsXml}
  </channel>
</rss>`;

      return new Response(xml, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300'
        }
      });
    }

    // ----------------------------------------------------
    // 3. ADMIN AUTHENTICATION (SUPABASE AUTH + ADMIN PROFILES)
    // ----------------------------------------------------
    if (pathname === '/api/admin/login' || pathname === '/api/admin/auth/login') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const body = (await request.json().catch(() => ({}))) as any;
      const identifier = String(body.username || body.email || '').trim();
      const password = String(body.password || '');

      const loginResult = await loginAdminWithSupabase(env, identifier, password);
      if (loginResult.ok === false) {
        return jsonResponse(
          {
            success: false,
            error: loginResult.error
          },
          loginResult.status,
          {},
          corsOrigin
        );
      }

      const isHttps = url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
      const cookieHeader = createSessionCookie(loginResult.token, isHttps);
      return jsonResponse(
        {
          success: true,
          message: 'Autentikasi admin berhasil via Supabase Auth.',
          token: loginResult.token,
          user: loginResult.user
        },
        200,
        { 'Set-Cookie': cookieHeader },
        corsOrigin
      );
    }

    if (pathname === '/api/admin/auth/check' || pathname === '/api/admin/me') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const user = await authenticateRequest(request, env);
      if (!user) {
        return jsonResponse(
          {
            success: false,
            authenticated: false,
            error: 'Sesi login tidak valid atau sudah kedaluwarsa.'
          },
          401,
          {},
          corsOrigin
        );
      }

      return jsonResponse(
        {
          success: true,
          authenticated: true,
          user
        },
        200,
        {},
        corsOrigin
      );
    }

    if (pathname === '/api/admin/auth/logout' || pathname === '/api/admin/logout') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const isHttps = url.protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https';
      return jsonResponse(
        {
          success: true,
          message: 'Logout berhasil.'
        },
        200,
        { 'Set-Cookie': createClearSessionCookie(isHttps) },
        corsOrigin
      );
    }

    if (pathname === '/api/admin/change-password') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const user = await authenticateRequest(request, env);
      if (!user) {
        return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      }

      const body = (await request.json().catch(() => ({}))) as any;
      const result = await changeAdminPasswordWithSupabase(
        env,
        user,
        String(body.oldPassword || ''),
        String(body.newPassword || '')
      );

      if (result.ok === false) {
        return jsonResponse({ success: false, error: result.error }, result.status, {}, corsOrigin);
      }

      return jsonResponse(
        {
          success: true,
          message: 'Kata sandi berhasil diperbarui di Supabase Auth.'
        },
        200,
        {},
        corsOrigin
      );
    }

    // ----------------------------------------------------
    // 4. ADMIN STATS & DASHBOARD
    // ----------------------------------------------------
    if (pathname === '/api/admin/dashboard/stats' || pathname === '/api/admin/stats') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);

      const supabase = await getSupabaseServiceClient(env);
      const [products, categories, articles, inquiries, gallery] = await Promise.all([
        getProducts(supabase, { includeDrafts: true }),
        getProductCategories(supabase, { includeInactive: true }),
        getArticles(supabase, { includeDrafts: true }),
        getInquiries(supabase),
        getGalleryItems(supabase, { includeDrafts: true })
      ]);

      return jsonResponse(
        {
          success: true,
          stats: {
            totalProducts: products.length,
            publishedProducts: products.filter((c) => c.status === 'published').length,
            draftProducts: products.filter((c) => c.status === 'draft').length,
            archivedProducts: products.filter((c) => c.status === 'archived').length,
            totalCategories: categories.length,
            activeCategories: categories.filter((cat) => cat.isActive !== false).length,
            totalArticles: articles.length,
            publishedArticles: articles.filter((p) => p.status === 'published').length,
            draftArticles: articles.filter((p) => p.status === 'draft').length,
            totalInquiries: inquiries.length,
            newInquiries: inquiries.filter((i) => i.status === 'new').length,
            totalGallery: gallery.length,
            publishedGallery: gallery.filter((g) => g.isPublished !== false).length,
            recentInquiries: inquiries.slice(0, 5),
            recentProducts: products.slice(0, 5),
            recentArticles: articles.slice(0, 5)
          }
        },
        200,
        {},
        corsOrigin
      );
    }

    // ----------------------------------------------------
    // 5. CATEGORIES & PUBLIC SITE CONTENT
    // ----------------------------------------------------
    if (pathname === '/api/categories') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const categories = await getProductCategories(supabase, {
        includeInactive: false,
        withCounts: true
      });
      return jsonResponse({ success: true, categories }, 200, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/categories/')) {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const slugOrId = decodeURIComponent(pathname.replace('/api/categories/', '').trim());
      if (!slugOrId) {
        return jsonResponse({ success: false, error: 'Slug kategori wajib diisi.' }, 400, {}, corsOrigin);
      }
      const supabase = await getSupabaseServiceClient(env);
      const category = await getProductCategoryByIdOrSlug(supabase, slugOrId, false);
      if (!category || !category.isActive) {
        return jsonResponse({ success: false, error: 'Kategori produk tidak ditemukan.' }, 404, {}, corsOrigin);
      }
      return jsonResponse({ success: true, category }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/categories') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const categories = await getProductCategories(supabase, {
          includeInactive: true,
          withCounts: true
        });
        return jsonResponse({ success: true, categories, total: categories.length }, 200, {}, corsOrigin);
      }

      if (method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as any;
        const created = await createProductCategory(supabase, {
          id: body.id,
          name: body.name,
          nameEn: body.nameEn,
          nameAr: body.nameAr,
          slug: body.slug,
          description: body.description,
          descriptionEn: body.descriptionEn,
          descriptionAr: body.descriptionAr,
          imageUrl: body.imageUrl,
          storagePath: body.storagePath,
          sortOrder: body.sortOrder != null ? Number(body.sortOrder) : undefined,
          isActive: body.isActive !== false,
          seoTitle: body.seoTitle,
          seoDescription: body.seoDescription
        });
        return jsonResponse({ success: true, category: created }, 201, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'POST'], corsOrigin);
    }

    if (pathname === '/api/admin/categories/reorder') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      if (method !== 'PUT' && method !== 'PATCH' && method !== 'POST') {
        return methodNotAllowed(['PUT', 'PATCH', 'POST'], corsOrigin);
      }
      const body = (await request.json().catch(() => ({}))) as any;
      const orderedIds = Array.isArray(body.orderedIds) ? body.orderedIds.map((v: any) => String(v)) : [];
      const supabase = await getSupabaseServiceClient(env);
      const categories = await reorderProductCategories(supabase, orderedIds);
      return jsonResponse({ success: true, categories }, 200, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/admin/categories/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const id = decodeURIComponent(pathname.replace('/api/admin/categories/', '').trim());

      if (method === 'GET') {
        const category = await getProductCategoryByIdOrSlug(supabase, id, true);
        if (!category) {
          return jsonResponse({ success: false, error: 'Kategori produk tidak ditemukan.' }, 404, {}, corsOrigin);
        }
        return jsonResponse({ success: true, category }, 200, {}, corsOrigin);
      }

      if (method === 'PUT' || method === 'PATCH') {
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateProductCategory(supabase, id, body, bucket);
        if (!updated) {
          return jsonResponse({ success: false, error: 'Kategori produk tidak ditemukan.' }, 404, {}, corsOrigin);
        }
        return jsonResponse({ success: true, category: updated }, 200, {}, corsOrigin);
      }

      if (method === 'DELETE') {
        const result = await deleteProductCategory(supabase, id, bucket);
        if (!result.deleted) {
          return jsonResponse({ success: false, error: 'Kategori produk tidak ditemukan.' }, 404, {}, corsOrigin);
        }
        return jsonResponse(
          { success: true, message: 'Kategori produk berhasil dihapus dari Supabase.' },
          200,
          {},
          corsOrigin
        );
      }

      return methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE'], corsOrigin);
    }

    if (pathname === '/api/site-content') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const siteContent = await getSiteContent(supabase);
      return jsonResponse({ success: true, ...siteContent }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/website-settings') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const settings = await getWebsiteSettings(supabase);
        return jsonResponse({ success: true, settings }, 200, {}, corsOrigin);
      }
      if (method === 'PUT' || method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as any;
        const saved = await saveWebsiteSettings(supabase, body);
        return jsonResponse({ success: true, settings: saved }, 200, {}, corsOrigin);
      }
      return methodNotAllowed(['GET', 'PUT', 'POST'], corsOrigin);
    }

    // ----------------------------------------------------
    // 6. PRODUCTS / COMMODITIES API
    // ----------------------------------------------------
    if (pathname === '/api/products') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const category = url.searchParams.get('category');
      const search = url.searchParams.get('search');
      const products = await getProducts(supabase, { category, search, includeDrafts: false });
      return jsonResponse({ success: true, products }, 200, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/products/')) {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const idOrSlug = decodeURIComponent(pathname.replace('/api/products/', ''));
      const supabase = await getSupabaseServiceClient(env);
      const [product, allCategories] = await Promise.all([
        getProductByIdOrSlug(supabase, idOrSlug),
        getProductCategories(supabase, { includeInactive: true }).catch(() => [])
      ]);
      const parentCategory = product
        ? allCategories.find((cat) => cat.id === product.categoryId || cat.name === product.category)
        : undefined;
      if (
        !product ||
        product.status === 'draft' ||
        product.status === 'archived' ||
        (parentCategory && !parentCategory.isActive)
      ) {
        return jsonResponse({ success: false, error: 'Produk tidak ditemukan.' }, 404, {}, corsOrigin);
      }
      return jsonResponse({ success: true, product }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/products') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const search = url.searchParams.get('search');
        const category = url.searchParams.get('category');
        const status = url.searchParams.get('status');
        const products = await getProducts(supabase, { search, category, status, includeDrafts: true });
        return jsonResponse({ success: true, products, total: products.length }, 200, {}, corsOrigin);
      }

      if (method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as any;
        if (!body.name || (!body.category && !body.categoryId)) {
          return jsonResponse({ success: false, error: 'Nama produk dan kategori wajib diisi.' }, 400, {}, corsOrigin);
        }

        const cat = await resolveProductCategoryFromDb(supabase, body.category, body.categoryId);
        const generatedId = body.id || `exp-prod-${Date.now()}`;
        const baseSlug = slugify(body.slug || body.name || generatedId);

        const newProduct: ExportCommodity & { storagePath?: string } = {
          id: generatedId,
          name: String(body.name).trim(),
          nameAr: body.nameAr || undefined,
          nameZh: body.nameZh || undefined,
          latinName: body.latinName || undefined,
          indonesianName: String(body.indonesianName || body.name).trim(),
          slug: baseSlug,
          sku: body.sku || `DSG-${Math.floor(1000 + Math.random() * 9000)}`,
          category: cat.name,
          categoryId: cat.id,
          hsCode: body.hsCode || '0305.59.21',
          origin: body.origin || 'Perairan Indonesia',
          originEn: body.originEn || undefined,
          originAr: body.originAr || undefined,
          specification: {
            grade: body.specification?.grade || body.specifications?.grade || 'Grade AAA',
            moisture: body.specification?.moisture || body.specifications?.moisture || '18% - 22%',
            packaging: body.packaging || body.specification?.packaging || body.specifications?.packaging || 'Master Carton Vacuum Pack',
            moq: body.specification?.moq || body.specifications?.moq || (body.moqKg ? `${body.moqKg} Kg` : '1 Ton'),
            shelfLife: body.specification?.shelfLife || body.specifications?.shelfLife || '12 Bulan',
            colorTexture: body.specification?.colorTexture || body.specifications?.colorTexture || 'Alami Kering'
          },
          packaging: body.packaging || body.specification?.packaging || undefined,
          supplyCapacity: body.supplyCapacity || '25 Ton / Bulan',
          certifications: Array.isArray(body.certifications) ? body.certifications : ['HACCP', 'Health Certificate KKP', 'Halal Indonesia'],
          keyMarkets: Array.isArray(body.keyMarkets) ? body.keyMarkets : ['Singapura', 'Malaysia', 'Taiwan', 'Arab Saudi', 'Amerika Serikat'],
          imageUrl: body.imageUrl || '/images/products/exp-teri-nasi-1.png',
          storagePath: body.storagePath || undefined,
          galleryImages: Array.isArray(body.galleryImages) ? body.galleryImages : [],
          description: body.description || 'Komoditas perikanan hasil laut kering standar ekspor internasional.',
          descriptionEn: body.descriptionEn || undefined,
          descriptionAr: body.descriptionAr || undefined,
          shortDescription: body.shortDescription || undefined,
          priceUSDPerKg: body.priceUSDPerKg != null ? Number(body.priceUSDPerKg) : undefined,
          priceIDRPerKg: body.priceIDRPerKg != null ? Number(body.priceIDRPerKg) : undefined,
          moqKg: body.moqKg != null ? Number(body.moqKg) : undefined,
          status: body.status || (body.isPublished === false ? 'draft' : 'published'),
          isPublished: body.status ? body.status === 'published' : body.isPublished !== false,
          featured: Boolean(body.featured),
          metaTitle: body.metaTitle || `${body.name} | Supplier Ekspor Indonesia`,
          metaDescription: body.metaDescription || (body.description ? String(body.description).slice(0, 160) : ''),
          canonicalUrl: body.canonicalUrl || undefined,
          ogImageUrl: body.ogImageUrl || undefined
        };

        const saved = await createProduct(supabase, newProduct);
        return jsonResponse({ success: true, product: saved }, 201, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'POST'], corsOrigin);
    }

    if (pathname.startsWith('/api/admin/products/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const id = decodeURIComponent(pathname.replace('/api/admin/products/', ''));

      if (method === 'GET') {
        const product = await getProductByIdOrSlug(supabase, id);
        if (!product) return jsonResponse({ success: false, error: 'Produk tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, product }, 200, {}, corsOrigin);
      }

      if (method === 'PUT' || method === 'PATCH') {
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateProduct(supabase, id, body);
        if (!updated) return jsonResponse({ success: false, error: 'Produk tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, product: updated }, 200, {}, corsOrigin);
      }

      if (method === 'DELETE') {
        const deleted = await deleteProduct(supabase, id, bucket);
        if (!deleted) return jsonResponse({ success: false, error: 'Produk tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, message: 'Produk berhasil dihapus dari Supabase.' }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE'], corsOrigin);
    }

    // ----------------------------------------------------
    // 7. BLOG ARTICLES & COMMENTS API
    // ----------------------------------------------------
    if (pathname === '/api/blog') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const category = url.searchParams.get('category');
      const search = url.searchParams.get('search');
      const posts = await getArticles(supabase, { category, search, includeDrafts: false });
      return jsonResponse({ success: true, posts }, 200, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/blog/') && pathname.endsWith('/comments')) {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const parts = pathname.split('/');
      const idOrSlug = decodeURIComponent(parts[3] || '');
      const supabase = await getSupabaseServiceClient(env);
      const post = await getArticleByIdOrSlug(supabase, idOrSlug);
      if (!post || post.status === 'draft') {
        return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
      }

      const body = (await request.json().catch(() => ({}))) as any;
      const author = String(body.author || '').trim();
      const content = String(body.content || '').trim();
      if (!author || !content) {
        return jsonResponse({ success: false, error: 'Nama dan komentar wajib diisi.' }, 400, {}, corsOrigin);
      }

      const savedComment = await addArticleComment(supabase, post.id, {
        id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        author,
        email: String(body.email || '').trim(),
        content,
        createdAt: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
      });

      return jsonResponse({ success: true, comment: savedComment }, 201, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/blog/')) {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const idOrSlug = decodeURIComponent(pathname.replace('/api/blog/', ''));
      const supabase = await getSupabaseServiceClient(env);
      const post = await getArticleByIdOrSlug(supabase, idOrSlug);
      if (!post || post.status === 'draft') {
        return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
      }
      return jsonResponse({ success: true, post }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/articles') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const articles = await getArticles(supabase, { includeDrafts: true });
        return jsonResponse({ success: true, articles }, 200, {}, corsOrigin);
      }

      if (method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as any;
        if (!body.title || !body.content) {
          return jsonResponse({ success: false, error: 'Judul dan konten wajib diisi.' }, 400, {}, corsOrigin);
        }

        const generatedId = `blog-${Date.now()}`;
        const newPost: BlogPost & { storagePath?: string } = {
          id: generatedId,
          title: String(body.title).trim(),
          titleEn: body.titleEn || undefined,
          titleAr: body.titleAr || undefined,
          slug: slugify(body.slug || body.title || generatedId),
          excerpt: String(body.excerpt || String(body.content).slice(0, 160)).trim(),
          excerptEn: body.excerptEn || undefined,
          excerptAr: body.excerptAr || undefined,
          content: String(body.content),
          contentEn: body.contentEn || undefined,
          contentAr: body.contentAr || undefined,
          coverImage: body.coverImage || '',
          storagePath: body.storagePath || undefined,
          author: body.author?.name
            ? body.author
            : {
                name: user.name,
                role: 'Fisheries & Trade Intelligence Desk',
                avatar: user.avatarUrl || ''
              },
          category: body.category || 'Ekspor & Pasar',
          tags: Array.isArray(body.tags) ? body.tags : ['Dried Seafood', 'Ekspor Perikanan'],
          readTime: body.readTime || '5 menit baca',
          publishedAt: body.publishedAt || new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
          status: body.status === 'draft' ? 'draft' : 'published',
          featured: Boolean(body.featured),
          seoKeywords: Array.isArray(body.seoKeywords) ? body.seoKeywords : [],
          metaTitle: body.metaTitle || undefined,
          metaDescription: body.metaDescription || undefined,
          canonicalUrl: body.canonicalUrl || undefined,
          ogImageUrl: body.ogImageUrl || undefined,
          comments: []
        };

        const saved = await createArticle(supabase, newPost);
        return jsonResponse({ success: true, article: saved }, 201, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'POST'], corsOrigin);
    }

    if (pathname.startsWith('/api/admin/articles/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      const rawPath = pathname.replace('/api/admin/articles/', '');
      const id = decodeURIComponent(rawPath.split('/')[0]);

      if (pathname.endsWith('/status')) {
        if (method !== 'PATCH') return methodNotAllowed(['PATCH'], corsOrigin);
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateArticle(supabase, id, {
          status: body.status === 'draft' ? 'draft' : 'published'
        });
        if (!updated) return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, article: updated }, 200, {}, corsOrigin);
      }

      if (method === 'GET') {
        const article = await getArticleByIdOrSlug(supabase, id);
        if (!article) return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, article }, 200, {}, corsOrigin);
      }

      if (method === 'PUT' || method === 'PATCH') {
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateArticle(supabase, id, body);
        if (!updated) return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, article: updated }, 200, {}, corsOrigin);
      }

      if (method === 'DELETE') {
        const deleted = await deleteArticle(supabase, id, bucket);
        if (!deleted) return jsonResponse({ success: false, error: 'Artikel tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, message: 'Artikel berhasil dihapus dari Supabase.' }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE'], corsOrigin);
    }

    // ----------------------------------------------------
    // 8. GALLERY API (SUPABASE DB + STORAGE)
    // ----------------------------------------------------
    if (pathname === '/api/gallery') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const category = url.searchParams.get('category');
      const items = await getGalleryItems(supabase, { includeDrafts: false, category });
      return jsonResponse({ success: true, items }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/gallery') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const items = await getGalleryItems(supabase, { includeDrafts: true });
        return jsonResponse({ success: true, items }, 200, {}, corsOrigin);
      }

      if (method === 'POST') {
        const body = (await request.json().catch(() => ({}))) as any;
        if (!body.title || !body.imageUrl) {
          return jsonResponse({ success: false, error: 'Judul dan URL gambar galeri wajib diisi.' }, 400, {}, corsOrigin);
        }

        const newItem: GalleryItem & { isPublished?: boolean; sortOrder?: number; storagePath?: string } = {
          id: body.id || `gal-${Date.now()}`,
          title: String(body.title).trim(),
          titleEn: body.titleEn || undefined,
          titleAr: body.titleAr || undefined,
          category: body.category || 'operations',
          imageUrl: String(body.imageUrl).trim(),
          storagePath: body.storagePath || undefined,
          location: String(body.location || 'Sentra Produksi Jawa Tengah').trim(),
          locationEn: body.locationEn || undefined,
          locationAr: body.locationAr || undefined,
          date: body.date || new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
          description: String(body.description || '').trim(),
          descriptionEn: body.descriptionEn || undefined,
          descriptionAr: body.descriptionAr || undefined,
          tags: Array.isArray(body.tags) ? body.tags : [],
          dimensions: body.dimensions || undefined,
          sortOrder: Number(body.sortOrder ?? 0),
          isPublished: body.isPublished !== false
        };

        const saved = await createGalleryItem(supabase, newItem);
        return jsonResponse({ success: true, item: saved }, 201, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'POST'], corsOrigin);
    }

    if (pathname.startsWith('/api/admin/gallery/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const id = decodeURIComponent(pathname.replace('/api/admin/gallery/', ''));

      if (method === 'PUT' || method === 'PATCH') {
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateGalleryItem(supabase, id, body);
        if (!updated) return jsonResponse({ success: false, error: 'Item galeri tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, item: updated }, 200, {}, corsOrigin);
      }

      if (method === 'DELETE') {
        const deleted = await deleteGalleryItem(supabase, id, bucket);
        if (!deleted) return jsonResponse({ success: false, error: 'Item galeri tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, message: 'Item galeri berhasil dihapus dari Supabase.' }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['PUT', 'PATCH', 'DELETE'], corsOrigin);
    }

    // ----------------------------------------------------
    // 9. MEDIA UPLOAD API (SUPABASE STORAGE ONLY)
    // ----------------------------------------------------
    if (pathname === '/api/admin/upload') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);

      const body = (await request.json().catch(() => ({}))) as any;
      const { dataUrl, filename, folder } = body;
      if (!dataUrl || typeof dataUrl !== 'string') {
        return jsonResponse({ success: false, error: 'Data gambar (dataUrl base64) wajib dikirim.' }, 400, {}, corsOrigin);
      }

      const supabase = await getSupabaseServiceClient(env);
      const uploaded = await uploadMediaToSupabaseStorage(supabase, bucket, {
        dataUrl,
        filename,
        folder: typeof folder === 'string' && folder.trim() ? folder.trim() : 'uploads'
      });

      return jsonResponse(
        {
          success: true,
          url: uploaded.url,
          storagePath: uploaded.storagePath,
          bucket: uploaded.bucket,
          filename: uploaded.filename,
          message: 'Gambar berhasil diunggah ke Supabase Storage.'
        },
        201,
        {},
        corsOrigin
      );
    }

    // ----------------------------------------------------
    // 10. INQUIRIES & CONTACT MESSAGES API
    // ----------------------------------------------------
    if (pathname === '/api/contact' || pathname === '/api/contact/messages') {
      if (method === 'POST') {
        const body = (await request.json().catch(() => null)) as any;
        if (!body || typeof body !== 'object') {
          return jsonResponse({ success: false, error: 'Format data JSON tidak valid.' }, 400, {}, corsOrigin);
        }

        const name = String(body.name || body.contactPerson || '').trim();
        const email = String(body.email || '').trim();
        const message = String(body.message || '').trim();
        const phone = String(body.phone || body.whatsapp || '').trim();
        const companyName = String(body.companyName || body.company || '').trim();
        const inquiryType = String(body.inquiryType || 'Permintaan Penawaran (RFQ)').trim();
        const commodity = String(
          body.commodity || body.commodityInterest || body.selectedProduct || body.product || body.service || ''
        ).trim();
        const destinationCountry = String(body.destinationCountry || body.country || '').trim();
        const originCountry = String(body.originCountry || 'ID').trim();
        const estimatedWeight = Number(body.estimatedWeight) || (body.quantity ? parseFloat(String(body.quantity)) : 0) || 0;
        const volumeTons = body.volumeTons != null ? Number(body.volumeTons) : undefined;
        const shippingTerms = body.shippingTerms ? String(body.shippingTerms).trim() : undefined;

        if (!name || !email || !message) {
          return jsonResponse({ success: false, error: 'Nama, email, dan pesan wajib diisi.' }, 400, {}, corsOrigin);
        }
        if (!email.includes('@') || !email.includes('.')) {
          return jsonResponse({ success: false, error: 'Format email tidak valid.' }, 400, {}, corsOrigin);
        }

        const now = new Date().toISOString();
        const newInquiry: ContactInquiry = {
          id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name,
          contactPerson: String(body.contactPerson || name).trim(),
          email,
          phone: phone || '-',
          companyName: companyName || '-',
          inquiryType,
          commodity: commodity || 'General Inquiry',
          destinationCountry: destinationCountry || 'Global',
          originCountry,
          estimatedWeight,
          volumeTons,
          shippingTerms,
          message,
          createdAt: now,
          submittedAt: now,
          status: 'new',
          sslEncrypted: true,
          ipLocation: 'Secured Client Endpoint (TLS 1.3)'
        };

        const supabase = await getSupabaseServiceClient(env);
        const saved = await createInquiry(supabase, newInquiry);

        return jsonResponse(
          {
            success: true,
            message: 'Pesan dan data formulir RFQ Anda berhasil disimpan di database perusahaan.',
            inquiry: saved
          },
          201,
          {},
          corsOrigin
        );
      }

      // Listing messages via /api/contact or /api/contact/messages REQUIRES admin authentication
      if (method === 'GET') {
        const user = await authenticateRequest(request, env);
        if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
        const supabase = await getSupabaseServiceClient(env);
        const inquiries = await getInquiries(supabase);
        return jsonResponse({ success: true, inquiries }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['POST', 'GET'], corsOrigin);
    }

    if (pathname.startsWith('/api/contact/messages/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      if (method !== 'PATCH') return methodNotAllowed(['PATCH'], corsOrigin);

      const id = decodeURIComponent(pathname.replace('/api/contact/messages/', ''));
      const body = (await request.json().catch(() => ({}))) as any;
      const supabase = await getSupabaseServiceClient(env);
      const updated = await updateInquiryStatus(supabase, id, {
        status: body.status,
        replyNotes: body.replyNotes
      });
      if (!updated) return jsonResponse({ success: false, error: 'Inquiry tidak ditemukan.' }, 404, {}, corsOrigin);
      return jsonResponse({ success: true, inquiry: updated }, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/inquiries') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);

      const supabase = await getSupabaseServiceClient(env);
      const inquiries = await getInquiries(supabase);
      return jsonResponse({ success: true, inquiries }, 200, {}, corsOrigin);
    }

    if (pathname.startsWith('/api/admin/inquiries/')) {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      let id = decodeURIComponent(pathname.replace('/api/admin/inquiries/', ''));
      if (id.endsWith('/status')) id = id.slice(0, -7);
      id = id.replace(/\/$/, '');

      if (method === 'PATCH' || method === 'PUT') {
        const body = (await request.json().catch(() => ({}))) as any;
        const updated = await updateInquiryStatus(supabase, id, {
          status: body.status,
          replyNotes: body.replyNotes
        });
        if (!updated) return jsonResponse({ success: false, error: 'Inquiry tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, inquiry: updated }, 200, {}, corsOrigin);
      }

      if (method === 'DELETE') {
        const deleted = await deleteInquiry(supabase, id);
        if (!deleted) return jsonResponse({ success: false, error: 'Inquiry tidak ditemukan.' }, 404, {}, corsOrigin);
        return jsonResponse({ success: true, message: 'Inquiry berhasil dihapus dari Supabase.' }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['PATCH', 'PUT', 'DELETE'], corsOrigin);
    }

    // ----------------------------------------------------
    // 11. SEO SETTINGS API
    // ----------------------------------------------------
    if (pathname === '/api/seo') {
      if (method !== 'GET') return methodNotAllowed(['GET'], corsOrigin);
      const supabase = await getSupabaseServiceClient(env);
      const settings = await getSeoSettings(supabase);
      return jsonResponse(settings, 200, {}, corsOrigin);
    }

    if (pathname === '/api/admin/seo') {
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);
      const supabase = await getSupabaseServiceClient(env);

      if (method === 'GET') {
        const settings = await getSeoSettings(supabase);
        return jsonResponse({ success: true, settings, seo: settings }, 200, {}, corsOrigin);
      }

      if (method === 'POST' || method === 'PUT') {
        const body = (await request.json().catch(() => ({}))) as any;
        const saved = await saveSeoSettings(supabase, body);
        return jsonResponse({ success: true, settings: saved, seo: saved }, 200, {}, corsOrigin);
      }

      return methodNotAllowed(['GET', 'POST', 'PUT'], corsOrigin);
    }

    // ----------------------------------------------------
    // 12. SHIPPING ESTIMATOR API (200+ Countries)
    // ----------------------------------------------------
    if (pathname === '/api/shipping/estimate') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const body = (await request.json().catch(() => ({}))) as any;
      const {
        originCode = 'ID',
        destinationCode = 'US',
        weightKg = 5,
        lengthCm = 30,
        widthCm = 20,
        heightCm = 20,
        itemType = 'parcel',
        declaredValueUSD = 250,
        includeInsurance = true,
        expressClearance = false
      } = body;

      const origin = workerCountries.find((c) => c.code === originCode) || workerCountries[0];
      const destination = workerCountries.find((c) => c.code === destinationCode) || workerCountries[13];

      const volumeCm3 = Math.max(1, Number(lengthCm) || 1) * Math.max(1, Number(widthCm) || 1) * Math.max(1, Number(heightCm) || 1);
      const volumetricWeightKg = Number((volumeCm3 / 5000).toFixed(2));
      const actualWeightKg = Math.max(0.5, Number(weightKg) || 1);
      const chargeableWeightKg = Math.max(actualWeightKg, volumetricWeightKg);

      const isSameRegion = origin.region === destination.region;
      const zoneFactor = isSameRegion ? 1.0 : (origin.deliveryBaseFactor + destination.deliveryBaseFactor) * 0.65;

      let itemTypeMultiplier = 1.0;
      if (itemType === 'fragile') itemTypeMultiplier = 1.25;
      if (itemType === 'perishable') itemTypeMultiplier = 1.35;
      if (itemType === 'dangerous_goods') itemTypeMultiplier = 1.6;

      const USD_TO_IDR = 15850;
      const quotes = workerCouriers.map((courier) => {
        let speedFactor = 1.0;
        if (courier.serviceTier === 'Express Air') speedFactor = 1.3;
        if (courier.serviceTier === 'Ocean Cargo') speedFactor = 0.45;

        let basePriceUSD = courier.baseRatePerKgUSD * chargeableWeightKg * zoneFactor * itemTypeMultiplier * speedFactor;
        basePriceUSD = courier.serviceTier === 'Ocean Cargo' ? Math.max(120, basePriceUSD) : Math.max(28, basePriceUSD);

        const fuelSurchargeUSD = Number((basePriceUSD * 0.14).toFixed(2));
        const customsDutyEstimatedUSD = Number(
          (
            Number(declaredValueUSD || 0) *
              (destination.customsRisk === 'high' ? 0.12 : destination.customsRisk === 'medium' ? 0.08 : 0.05) +
            courier.customsHandlingUSD
          ).toFixed(2)
        );
        const insuranceUSD = includeInsurance ? Number(Math.max(12, Number(declaredValueUSD || 0) * 0.015).toFixed(2)) : 0;

        const totalUSD = Number((basePriceUSD + fuelSurchargeUSD + (expressClearance ? 15 : 0) + insuranceUSD).toFixed(2));
        const totalIDR = Math.round(totalUSD * USD_TO_IDR);

        const minDays = Math.round(courier.transitDaysMin * (isSameRegion ? 0.8 : 1.2));
        const maxDays = Math.round(courier.transitDaysMax * (isSameRegion ? 0.8 : 1.2));

        return {
          courierId: courier.id,
          courierName: courier.name,
          serviceTier: courier.serviceTier,
          estimatedDeliveryDays: `${minDays} - ${maxDays} Hari Kerja`,
          basePriceUSD: Number(basePriceUSD.toFixed(2)),
          fuelSurchargeUSD,
          customsDutyEstimatedUSD,
          insuranceUSD,
          totalUSD,
          totalIDR,
          carbonNeutral: courier.co2OffsetKg > 0,
          features: courier.trackingFeatures,
          bookingReference: `NGL-${destination.code}-${Math.floor(100000 + Math.random() * 900000)}`
        };
      });

      return jsonResponse(
        {
          chargeableWeightKg,
          volumetricWeightKg,
          actualWeightKg,
          origin,
          destination,
          quotes,
          calculatedAt: new Date().toISOString()
        },
        200,
        {},
        corsOrigin
      );
    }

    // ----------------------------------------------------
    // 13. ANALYTICS EVENT/TELEMETRY (NO FAKE RAM DATA)
    // ----------------------------------------------------
    if (pathname === '/api/analytics/realtime' && method === 'GET') {
      return jsonResponse({ success: true, activeVisitorsNow: 1 }, 200, {}, corsOrigin);
    }
    if (pathname === '/api/analytics/ping' && method === 'POST') {
      return jsonResponse({ success: true }, 200, {}, corsOrigin);
    }
    if (pathname === '/api/analytics/event' && method === 'POST') {
      return jsonResponse({ success: true }, 200, {}, corsOrigin);
    }

    // ----------------------------------------------------
    // 14. GEMINI AI ASSISTANT API (ADMIN AUTH REQUIRED)
    // ----------------------------------------------------
    if (pathname === '/api/ai/assistant') {
      if (method !== 'POST') return methodNotAllowed(['POST'], corsOrigin);
      const user = await authenticateRequest(request, env);
      if (!user) return jsonResponse({ success: false, error: 'Unauthorized' }, 401, {}, corsOrigin);

      const apiKey = await resolveEnvVar(env, 'GEMINI_API_KEY');
      if (!apiKey) {
        return jsonResponse(
          {
            success: false,
            error: 'GEMINI_API_KEY belum dikonfigurasi di environment server.'
          },
          503,
          {},
          corsOrigin
        );
      }

      const body = (await request.json().catch(() => ({}))) as any;
      const { mode, topic, targetAudience, originCountry, destinationCountry } = body;
      const ai = new GoogleGenAI({ apiKey });

      if (mode === 'generate-blog') {
        const prompt = `Anda adalah Direktur Komunikasi Korporat dan Pakar Ekspor Hasil Laut di "Dried Seafood Global" (PT Samdura Bara Persada).
Tulis artikel blog perusahaan profesional tentang: "${topic || 'Inovasi Standar Mutu Ekspor Hasil Laut Kering Indonesia'}".
Target pembaca: ${targetAudience || 'Importir Internasional, Distributor Makanan Asia, Manajer Pengadaan Pangan Global'}.
Kembalikan JSON valid:
{
  "title": "Judul artikel profesional",
  "excerpt": "Ringkasan 2 kalimat",
  "category": "Ekspor & Pasar",
  "readTime": "5 menit baca",
  "tags": ["Dried Seafood", "Ekspor Ikan Asin"],
  "seoKeywords": ["dried seafood exporter indonesia"],
  "content": "Konten artikel lengkap dalam format Markdown dengan heading (###) dan poin-poin teknis."
}`;
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        const parsed = JSON.parse(response.text || '{}');
        return jsonResponse({ success: true, result: parsed }, 200, {}, corsOrigin);
      }

      if (mode === 'optimize-seo' || mode === 'seo-audit') {
        const prompt = `Anda adalah pakar Enterprise SEO Internasional untuk eksportir komoditas pangan dan perikanan Dried Seafood Global.
Evaluasi deskripsi berikut:
"${topic || 'Eksportir resmi hasil laut kering Indonesia bersertifikasi HACCP & KKP.'}"
Kembalikan JSON valid:
{
  "title": "Title tag optimal (50-60 karakter)",
  "metaTitle": "Title tag optimal (50-60 karakter)",
  "metaDescription": "Meta description persuasif (150-160 karakter) dengan ajakan RFQ",
  "focusKeywords": ["dried seafood supplier indonesia", "ikan asin indonesia"],
  "structuredDataType": "Corporation",
  "seoScore": 95,
  "actionableTips": ["Tip 1", "Tip 2", "Tip 3"]
}`;
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        const parsed = JSON.parse(response.text || '{}');
        if (!parsed.title && parsed.metaTitle) parsed.title = parsed.metaTitle;
        if (!parsed.metaTitle && parsed.title) parsed.metaTitle = parsed.title;
        return jsonResponse({ success: true, result: parsed }, 200, {}, corsOrigin);
      }

      if (mode === 'customs-advisory') {
        const prompt = `Anda adalah Spesialis Karantina Perikanan & Regulasi Ekspor Hasil Laut di Dried Seafood Global.
Berikan panduan ringkas dokumen & kepatuhan ekspor hasil laut kering dari ${originCountry || 'Indonesia'} ke ${destinationCountry || 'Amerika Serikat'}.
Kembalikan JSON valid:
{
  "route": "${originCountry || 'Indonesia'} -> ${destinationCountry || 'Amerika Serikat'}",
  "riskLevel": "Rendah / Sedang / Tinggi",
  "requiredDocuments": ["Health Certificate BKIPM", "Certificate of Origin (COO)", "Packing List & Invoice", "COA"],
  "customsTips": ["Tip 1", "Tip 2", "Tip 3"],
  "estimatedClearanceHours": "4 - 24 Jam"
}`;
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
        const parsed = JSON.parse(response.text || '{}');
        return jsonResponse({ success: true, result: parsed }, 200, {}, corsOrigin);
      }

      return jsonResponse({ success: false, error: 'Mode AI assistant tidak dikenali.' }, 400, {}, corsOrigin);
    }

    // ----------------------------------------------------
    // UNMATCHED /api/* ROUTE
    // ----------------------------------------------------
    return jsonResponse(
      {
        success: false,
        error: 'Endpoint API tidak ditemukan.',
        pathname
      },
      404,
      {},
      corsOrigin
    );
  } catch (err: any) {
    if (err instanceof CategoryOperationError) {
      return jsonResponse(
        {
          success: false,
          code: err.code,
          productCount: err.productCount,
          error: err.message
        },
        err.status,
        {},
        corsOrigin
      );
    }

    if (err instanceof SupabaseConfigError) {
      return jsonResponse(
        {
          success: false,
          code: 'SUPABASE_NOT_CONFIGURED',
          error: err.message
        },
        503,
        {},
        corsOrigin
      );
    }

    console.error(`[API Error] ${method} ${pathname}:`, err);
    return jsonResponse(
      {
        success: false,
        error: err?.message || 'Terjadi kesalahan internal pada server API.'
      },
      500,
      {},
      corsOrigin
    );
  }
}
