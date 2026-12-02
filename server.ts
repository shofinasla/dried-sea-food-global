import 'dotenv/config';
import express, { Request as ExpressRequest, Response as ExpressResponse } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { handleApiRequest } from './worker/router';
import { getSupabaseConfigStatus, getSupabaseServiceClient } from './worker/supabase';
import { getArticles, getProducts } from './worker/supabase-data';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', 1);

// Strict HTTPS, HSTS, and Canonical Domain Redirection Middleware
app.use((req: ExpressRequest, res: ExpressResponse, next) => {
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const host = (req.hostname || '').toLowerCase();
  const forwardedProto = req.headers['x-forwarded-proto'];
  const isHttps = forwardedProto === 'https' || req.secure;

  if (host === 'driedseafoodglobal.com' || host === 'www.driedseafoodglobal.com') {
    if (!isHttps || host !== 'www.driedseafoodglobal.com') {
      return res.redirect(301, `https://www.driedseafoodglobal.com${req.originalUrl}`);
    }
  }

  next();
});

// ----------------------------------------------------
// MULTILINGUAL INTERNATIONAL SEO 301 REDIRECTION MIDDLEWARE
// Safe migration from ?lang= query params to /id/ and /ar/ subdirectories
// ----------------------------------------------------
app.use((req: ExpressRequest, res: ExpressResponse, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return next();
  }

  const reqPath = req.path;

  if (
    reqPath.startsWith('/api/') ||
    reqPath.startsWith('/admin') ||
    reqPath.startsWith('/feed/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.includes('.')
  ) {
    return next();
  }

  const langQuery = req.query.lang as string | undefined;
  if (langQuery) {
    const cleanQuery = { ...req.query };
    delete cleanQuery.lang;
    const remainingQueryString = new URLSearchParams(cleanQuery as Record<string, string>).toString();
    const querySuffix = remainingQueryString ? `?${remainingQueryString}` : '';

    let cleanSubPath = reqPath.replace(/^\/(ar|id|en)(\/|$)/, '/');
    if (cleanSubPath === '/') cleanSubPath = '';

    if (langQuery === 'ar') {
      return res.redirect(301, `/ar${cleanSubPath ? cleanSubPath : '/'}${querySuffix}`);
    }
    if (langQuery === 'id') {
      return res.redirect(301, `/id${cleanSubPath ? cleanSubPath : '/'}${querySuffix}`);
    }
    if (langQuery === 'en') {
      return res.redirect(301, `/${cleanSubPath ? cleanSubPath.replace(/^\//, '') : ''}${querySuffix}`);
    }
    return res.redirect(301, `${reqPath}${querySuffix}`);
  }

  if (reqPath === '/ar') {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `/ar/${qs}`);
  }
  if (reqPath === '/id') {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `/id/${qs}`);
  }

  if (reqPath === '/en' || reqPath === '/en/') {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `/${qs}`);
  }
  if (reqPath.startsWith('/en/')) {
    const cleanSub = reqPath.slice(3);
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `${cleanSub}${qs}`);
  }

  next();
});

// ----------------------------------------------------
// INTERNATIONAL SEO: ROBOTS.TXT & DYNAMIC SITEMAP.XML
// ----------------------------------------------------
app.get('/robots.txt', (_req: ExpressRequest, res: ExpressResponse) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /
Allow: /id/
Allow: /ar/
Allow: /company
Allow: /partners
Disallow: /admin
Disallow: /admin/
Disallow: /api/admin/
Disallow: /api/cms/

User-agent: Googlebot
Allow: /
Allow: /id/
Allow: /ar/
Allow: /company
Allow: /partners
Disallow: /admin
Disallow: /admin/
Disallow: /api/admin/
Disallow: /api/cms/

Sitemap: https://www.driedseafoodglobal.com/sitemap.xml
`);
});

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

app.get('/sitemap.xml', async (_req: ExpressRequest, res: ExpressResponse) => {
  res.type('application/xml');
  const lastMod = new Date().toISOString().split('T')[0];

  let dynamicUrlsXml = '';
  try {
    const status = await getSupabaseConfigStatus(process.env);
    if (status.configured) {
      const supabase = await getSupabaseServiceClient(process.env);
      const [products, articles] = await Promise.all([
        getProducts(supabase, { includeDrafts: false }),
        getArticles(supabase, { includeDrafts: false })
      ]);

      const productUrls = products
        .map((p) => {
          const slug = encodeURIComponent(p.slug || p.id);
          return `
  <url>
    <loc>${escapeXml(`https://www.driedseafoodglobal.com/products/${slug}`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
        })
        .join('');

      const articleUrls = articles
        .map((a) => {
          const slug = encodeURIComponent(a.slug || a.id);
          return `
  <url>
    <loc>${escapeXml(`https://www.driedseafoodglobal.com/insights/${slug}`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
        })
        .join('');

      dynamicUrlsXml = `${productUrls}${articleUrls}`;
    }
  } catch (err) {
    console.warn('Sitemap dynamic enrichment skipped:', err);
  }

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://www.driedseafoodglobal.com/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://www.driedseafoodglobal.com/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://www.driedseafoodglobal.com/" />
    <xhtml:link rel="alternate" hreflang="id" href="https://www.driedseafoodglobal.com/id/" />
    <xhtml:link rel="alternate" hreflang="ar" href="https://www.driedseafoodglobal.com/ar/" />
  </url>
  <url>
    <loc>https://www.driedseafoodglobal.com/id/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.driedseafoodglobal.com/ar/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://www.driedseafoodglobal.com/company</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://www.driedseafoodglobal.com/partners</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>${dynamicUrlsXml}
</urlset>`;

  res.send(sitemapContent);
});

// ----------------------------------------------------
// UNIFIED SUPABASE API & FEED ADAPTER (SAME ROUTER AS CLOUDFLARE WORKER)
// ----------------------------------------------------
async function forwardToWorkerRouter(req: ExpressRequest, res: ExpressResponse) {
  try {
    const protocol = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'http';
    const host = req.headers.host || `localhost:${PORT}`;
    const fullUrl = `${protocol}://${host}${req.originalUrl}`;

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value === undefined) continue;
      if (Array.isArray(value)) {
        for (const item of value) headers.append(key, item);
      } else {
        headers.set(key, String(value));
      }
    }

    const method = req.method.toUpperCase();
    const hasBody = method !== 'GET' && method !== 'HEAD';
    let bodyInit: BodyInit | undefined;

    if (hasBody && req.body !== undefined) {
      if (Buffer.isBuffer(req.body)) {
        bodyInit = req.body.length > 0 ? new Uint8Array(req.body) : undefined;
      } else if (typeof req.body === 'string') {
        bodyInit = req.body;
      } else {
        bodyInit = JSON.stringify(req.body);
      }
    }

    const webRequest = new Request(fullUrl, {
      method,
      headers,
      body: bodyInit
    });

    const webResponse = await handleApiRequest(webRequest, process.env);

    res.status(webResponse.status);

    // Preserve multi-value headers such as Set-Cookie cleanly
    const anyHeaders = webResponse.headers as any;
    if (typeof anyHeaders.getSetCookie === 'function') {
      const setCookies: string[] = anyHeaders.getSetCookie();
      if (setCookies.length > 0) {
        res.setHeader('Set-Cookie', setCookies);
      }
    }

    webResponse.headers.forEach((value, key) => {
      if (key.toLowerCase() === 'set-cookie') return;
      res.setHeader(key, value);
    });

    const arrayBuffer = await webResponse.arrayBuffer();
    return res.send(Buffer.from(arrayBuffer));
  } catch (err: any) {
    console.error('Express API adapter error:', err);
    return res.status(500).json({
      success: false,
      error: err?.message || 'Internal Server Error'
    });
  }
}

app.use('/api', express.raw({ type: '*/*', limit: '12mb' }), forwardToWorkerRouter);
app.use('/feed', express.raw({ type: '*/*', limit: '1mb' }), forwardToWorkerRouter);

// ----------------------------------------------------
// VITE MIDDLEWARE & STATIC SERVING
// ----------------------------------------------------
async function startServer() {
  try {
    if (process.env.NODE_ENV !== 'production') {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa'
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(process.cwd(), 'dist');
      app.use(express.static(distPath));
      app.get('*', (_req: ExpressRequest, res: ExpressResponse) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on http://localhost:${PORT} (Supabase-Only API)`);
    });

    server.on('error', (err: any) => {
      console.error('Express server listen error:', err);
    });
  } catch (err) {
    console.error('Fatal error during startServer:', err);
  }
}

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

startServer();
