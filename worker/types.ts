export interface SecretsStoreSecret {
  get(): Promise<string>;
}

export interface Env {
  ASSETS?: {
    fetch(request: Request | string): Promise<Response>;
  };
  SUPABASE_URL?: string | SecretsStoreSecret;
  SUPABASE_ANON_KEY?: string | SecretsStoreSecret;
  SUPABASE_SERVICE_ROLE_KEY?: string | SecretsStoreSecret;
  SUPABASE_STORAGE_BUCKET?: string | SecretsStoreSecret;
  GEMINI_API_KEY?: string | SecretsStoreSecret;
  ALLOWED_ORIGIN?: string | SecretsStoreSecret;
  [key: string]: any;
}

export type AdminRole = 'super_admin' | 'admin' | 'editor' | 'author';

export interface AdminUser {
  id: string;
  authUserId: string;
  username: string;
  name: string;
  role: AdminRole;
  email: string;
  avatarUrl?: string;
  lastLoginAt?: string;
}
