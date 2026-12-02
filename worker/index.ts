import type { Env } from './types';
import { handleApiRequest } from './router';

export default {
  async fetch(request: Request, env: Env, ctx: any): Promise<Response> {
    const url = new URL(request.url);

    // 1. All /api/* and /feed/* routes are handled by the Supabase-backed router
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/feed/')) {
      return handleApiRequest(request, env, ctx);
    }

    // 2. Non-API routes are delegated to static assets / SPA fallback
    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Dried Seafood Global Edge Worker Active', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
};
