import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Env, SecretsStoreSecret } from './types';

export class SupabaseConfigError extends Error {
  status = 503;

  constructor(message: string) {
    super(message);
    this.name = 'SupabaseConfigError';
  }
}

export async function resolveEnvVar(
  env: Env | Record<string, any> | undefined,
  key: string,
  fallbackKeys: string[] = []
): Promise<string | undefined> {
  const candidateKeys = [key, ...fallbackKeys];

  for (const candidate of candidateKeys) {
    const raw = env?.[candidate];
    if (
      typeof raw === 'object' &&
      raw !== null &&
      'get' in raw &&
      typeof (raw as SecretsStoreSecret).get === 'function'
    ) {
      try {
        const val = await (raw as SecretsStoreSecret).get();
        if (val && val.trim()) return val.trim();
      } catch {
        // Ignore secret store read failure and try next candidate
      }
    } else if (typeof raw === 'string' && raw.trim()) {
      return raw.trim();
    }

    if (typeof process !== 'undefined' && process.env) {
      const procVal = process.env[candidate];
      if (typeof procVal === 'string' && procVal.trim()) {
        return procVal.trim();
      }
    }
  }

  return undefined;
}

export async function getSupabaseConfigStatus(env?: Env | Record<string, any>) {
  const url = await resolveEnvVar(env, 'SUPABASE_URL', ['VITE_SUPABASE_URL']);
  const anonKey = await resolveEnvVar(env, 'SUPABASE_ANON_KEY', ['VITE_SUPABASE_ANON_KEY']);
  const serviceRoleKey = await resolveEnvVar(env, 'SUPABASE_SERVICE_ROLE_KEY');
  const bucket = (await resolveEnvVar(env, 'SUPABASE_STORAGE_BUCKET')) || 'gallery';

  return {
    configured: Boolean(url && serviceRoleKey),
    hasUrl: Boolean(url),
    hasAnonKey: Boolean(anonKey),
    hasServiceRoleKey: Boolean(serviceRoleKey),
    bucket
  };
}

export async function getSupabaseStorageBucket(env?: Env | Record<string, any>): Promise<string> {
  return (await resolveEnvVar(env, 'SUPABASE_STORAGE_BUCKET')) || 'gallery';
}

export async function getSupabaseServiceClient(
  env?: Env | Record<string, any>
): Promise<SupabaseClient> {
  const url = await resolveEnvVar(env, 'SUPABASE_URL', ['VITE_SUPABASE_URL']);
  const serviceRoleKey = await resolveEnvVar(env, 'SUPABASE_SERVICE_ROLE_KEY');

  if (!url || !serviceRoleKey) {
    throw new SupabaseConfigError(
      'Supabase belum dikonfigurasi. Pastikan SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY tersedia di environment server.'
    );
  }

  return createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

export async function getSupabaseAnonClient(
  env?: Env | Record<string, any>
): Promise<SupabaseClient> {
  const url = await resolveEnvVar(env, 'SUPABASE_URL', ['VITE_SUPABASE_URL']);
  const anonKey = await resolveEnvVar(env, 'SUPABASE_ANON_KEY', [
    'VITE_SUPABASE_ANON_KEY',
    'SUPABASE_SERVICE_ROLE_KEY'
  ]);

  if (!url || !anonKey) {
    throw new SupabaseConfigError(
      'Supabase Auth belum dikonfigurasi. Pastikan SUPABASE_URL dan SUPABASE_ANON_KEY tersedia.'
    );
  }

  return createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

export const getSupabaseClient = getSupabaseServiceClient;