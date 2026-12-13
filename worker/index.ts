import type { Env } from './types';
import { handleApiRequest } from './router';
import { getSupabaseConfigStatus, getSupabaseServiceClient } from './supabase';
import { getArticles, getProductCategories, getProducts } from './supabase-data';
import { buildRobotsTxt, buildSitemapXml } from './sitemap';

export default {
  async fetch(request: Request, env: Env, ctx: any): Promise<Response> {
    const url = new URL(request.url);

    // 1. Dynamic 11-locale Sitemap XML & Robots.txt
    if (url.pathname === '/robots.txt') {
      return new Response(buildRobotsTxt(), {
        status: 200,
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'public, max-age=3600'
        }
      });
    }

    if (url.pathname === '/sitemap.xml') {
      let products: Awaited<ReturnType<typeof getProducts>> = [];
      let articles: Awaited<ReturnType<typeof getArticles>> = [];
      let categories: Awaited<ReturnType<typeof getProductCategories>> = [];
      try {
        const status = await getSupabaseConfigStatus(env);
        if (status.configured) {
          const supabase = await getSupabaseServiceClient(env);
          [products, articles, categories] = await Promise.all([
            getProducts(supabase, { includeDrafts: false }),
            getArticles(supabase, { includeDrafts: false }),
            getProductCategories(supabase, { includeInactive: false })
          ]);
        }
      } catch (err) {
        console.warn('Worker sitemap Supabase enrichment skipped:', err);
      }

      return new Response(buildSitemapXml(products, articles, categories), {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=600'
        }
      });
    }

    // 2. All /api/* and /feed/* routes are handled by the Supabase-backed router
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/feed/')) {
      return handleApiRequest(request, env, ctx);
    }

    // 3. Non-API routes are delegated to static assets / SPA fallback
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Dried Seafood Global Edge Worker Active', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
};
