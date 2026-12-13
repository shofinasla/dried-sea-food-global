import 'dotenv/config';
import express, { Request as ExpressRequest, Response as ExpressResponse } from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { handleApiRequest } from './worker/router';
import { getSupabaseConfigStatus, getSupabaseServiceClient } from './worker/supabase';
import { getArticles, getProductCategories, getProducts } from './worker/supabase-data';
import { buildRobotsTxt, buildSitemapXml } from './worker/sitemap';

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
// Safe migration from ?lang= query params and canonical trailing slashes for all 11 locales
// ----------------------------------------------------
const NON_DEFAULT_LOCALE_CODES = ['id', 'zh', 'ja', 'ko', 'ar', 'es', 'fr', 'de', 'vi', 'ru'] as const;
const ALL_LOCALE_CODES = ['en', ...NON_DEFAULT_LOCALE_CODES] as const;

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

  const langQuery = typeof req.query.lang === 'string' ? req.query.lang.trim().toLowerCase() : undefined;
  if (langQuery && (ALL_LOCALE_CODES as readonly string[]).includes(langQuery)) {
    const cleanQuery = { ...req.query };
    delete cleanQuery.lang;
    const remainingQueryString = new URLSearchParams(cleanQuery as Record<string, string>).toString();
    const querySuffix = remainingQueryString ? `?${remainingQueryString}` : '';

    let cleanSubPath = reqPath.replace(
      /^\/(en|id|zh|ja|ko|ar|es|fr|de|vi|ru)(?=\/|$)/i,
      ''
    );
    if (!cleanSubPath.startsWith('/')) {
      cleanSubPath = `/${cleanSubPath}`;
    }

    if (langQuery === 'en') {
      return res.redirect(301, `${cleanSubPath}${querySuffix}`);
    }
    if (cleanSubPath === '/') {
      return res.redirect(301, `/${langQuery}/${querySuffix}`);
    }
    return res.redirect(301, `/${langQuery}${cleanSubPath}${querySuffix}`);
  }

  const bareNonDefaultMatch = reqPath.match(/^\/(id|zh|ja|ko|ar|es|fr|de|vi|ru)$/i);
  if (bareNonDefaultMatch) {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `/${bareNonDefaultMatch[1].toLowerCase()}/${qs}`);
  }

  if (reqPath === '/en' || reqPath === '/en/') {
    const qs = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    return res.redirect(301, `/${qs}`);
  }
  if (/^\/en\//i.test(reqPath)) {
    const cleanSub = reqPath.slice(3) || '/';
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
  res.send(buildRobotsTxt());
});

app.get('/sitemap.xml', async (_req: ExpressRequest, res: ExpressResponse) => {
  res.type('application/xml');

  let products: Awaited<ReturnType<typeof getProducts>> = [];
  let articles: Awaited<ReturnType<typeof getArticles>> = [];
  let categories: Awaited<ReturnType<typeof getProductCategories>> = [];
  try {
    const status = await getSupabaseConfigStatus(process.env);
    if (status.configured) {
      const supabase = await getSupabaseServiceClient(process.env);
      [products, articles, categories] = await Promise.all([
        getProducts(supabase, { includeDrafts: false }),
        getArticles(supabase, { includeDrafts: false }),
        getProductCategories(supabase, { includeInactive: false })
      ]);
    }
  } catch (err) {
    console.warn('Sitemap dynamic enrichment skipped:', err);
  }

  res.send(buildSitemapXml(products, articles, categories));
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
      const clientDist = path.join(process.cwd(), 'dist', 'client');
      const distPath = fs.existsSync(path.join(clientDist, 'index.html'))
        ? clientDist
        : path.join(process.cwd(), 'dist');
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
