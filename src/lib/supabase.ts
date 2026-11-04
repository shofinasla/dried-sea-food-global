// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// Safe environment variable retrieval for Vite & browser runtime
const env = (import.meta as unknown as { env?: Record<string, string | undefined> })?.env || {};
export const supabaseUrl = env.VITE_SUPABASE_URL || '';
export const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || '';

// Check whether Supabase is configured
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Export Supabase client (or null-safe mock client if credentials not set yet)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient('https://placeholder.supabase.co', 'placeholder-key');