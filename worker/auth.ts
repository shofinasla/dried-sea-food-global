import type { AdminRole, AdminUser, Env } from './types';
import {
  getSupabaseAnonClient,
  getSupabaseServiceClient,
  resolveEnvVar,
  SupabaseConfigError
} from './supabase';

const ALLOWED_ADMIN_ROLES: AdminRole[] = ['super_admin', 'admin', 'editor', 'author'];

function normalizeRole(role: unknown): AdminRole {
  const r = String(role || '').trim().toLowerCase();
  if (r === 'super_admin' || r === 'super admin') return 'super_admin';
  if (r === 'editor') return 'editor';
  if (r === 'author') return 'author';
  return 'admin';
}

function mapAdminProfile(row: any): AdminUser {
  const role = normalizeRole(row.role);
  return {
    id: String(row.id),
    authUserId: String(row.auth_user_id || row.id),
    username: String(row.username || row.email),
    name: String(row.name || row.username || 'Administrator'),
    role: ALLOWED_ADMIN_ROLES.includes(role) ? role : 'admin',
    email: String(row.email),
    avatarUrl: row.avatar_url || undefined,
    lastLoginAt: row.last_login_at || undefined
  };
}

export function parseCookies(cookieHeader: string | null): Record<string, string> {
  const cookies: Record<string, string> = {};
  if (!cookieHeader) return cookies;
  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx < 0) continue;
    const key = pair.substring(0, idx).trim();
    const val = pair.substring(idx + 1).trim();
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

export function extractRequestToken(request: Request): { token: string | null; source: 'bearer' | 'cookie' | null } {
  const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    if (token) return { token, source: 'bearer' };
  }

  const cookies = parseCookies(request.headers.get('cookie'));
  const sessionCookie = cookies['admin_session'];
  if (sessionCookie) {
    return { token: sessionCookie, source: 'cookie' };
  }

  return { token: null, source: null };
}

export function createSessionCookie(token: string, isSecure: boolean = true): string {
  const encoded = encodeURIComponent(token);
  if (isSecure) {
    return `admin_session=${encoded}; Path=/; HttpOnly; SameSite=None; Secure; Partitioned; Max-Age=86400`;
  }
  return `admin_session=${encoded}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`;
}

export function createClearSessionCookie(isSecure: boolean = true): string {
  if (isSecure) {
    return 'admin_session=; Path=/; HttpOnly; SameSite=None; Secure; Partitioned; Max-Age=0';
  }
  return 'admin_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0';
}

export async function validateMutationOrigin(request: Request, env: Env): Promise<boolean> {
  const method = request.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }

  const originHeader = request.headers.get('origin');
  if (!originHeader) {
    // Same-origin non-browser clients / API tools without Origin header are allowed when carrying explicit Bearer auth
    return true;
  }

  const reqOrigin = new URL(request.url).origin;
  if (originHeader === reqOrigin) {
    return true;
  }

  const configuredOrigin = await resolveEnvVar(env, 'ALLOWED_ORIGIN');
  if (configuredOrigin) {
    const allowedList = configuredOrigin
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean);
    if (allowedList.includes(originHeader)) {
      return true;
    }
  }

  // Allow localhost development origins
  try {
    const parsedOrigin = new URL(originHeader);
    if (parsedOrigin.hostname === 'localhost' || parsedOrigin.hostname === '127.0.0.1') {
      return true;
    }
  } catch {
    return false;
  }

  return false;
}

export async function authenticateRequest(
  request: Request,
  env: Env
): Promise<AdminUser | null> {
  const { token, source } = extractRequestToken(request);
  if (!token) {
    return null;
  }

  // Enforce CSRF Origin check for cookie-authenticated mutations
  if (source === 'cookie') {
    const originValid = await validateMutationOrigin(request, env);
    if (!originValid) {
      return null;
    }
  }

  try {
    const supabase = await getSupabaseServiceClient(env);
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data?.user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('*')
      .eq('auth_user_id', data.user.id)
      .eq('is_active', true)
      .maybeSingle();

    if (profileError || !profile) {
      return null;
    }

    return mapAdminProfile(profile);
  } catch (err) {
    if (err instanceof SupabaseConfigError) {
      throw err;
    }
    return null;
  }
}

export async function loginAdminWithSupabase(
  env: Env,
  identifier: string,
  password: string
): Promise<{ ok: true; token: string; user: AdminUser } | { ok: false; status: number; error: string }> {
  const cleanIdentifier = identifier.trim();
  if (!cleanIdentifier || !password) {
    return {
      ok: false,
      status: 400,
      error: 'Username/email dan kata sandi wajib diisi.'
    };
  }

  const serviceClient = await getSupabaseServiceClient(env);
  const anonClient = await getSupabaseAnonClient(env);

  const isEmail = cleanIdentifier.includes('@');
  const { data: profile, error: profileLookupError } = await serviceClient
    .from('admin_profiles')
    .select('*')
    .ilike(isEmail ? 'email' : 'username', cleanIdentifier)
    .eq('is_active', true)
    .maybeSingle();

  if (profileLookupError) {
    console.error('Admin profile lookup failed:', profileLookupError);
    return {
      ok: false,
      status: 500,
      error: 'Gagal memverifikasi profil admin di database.'
    };
  }

  if (!profile || !profile.email) {
    return {
      ok: false,
      status: 401,
      error: 'Username atau kata sandi tidak valid, atau akun admin tidak aktif.'
    };
  }

  const { data: authData, error: signInError } = await anonClient.auth.signInWithPassword({
    email: profile.email,
    password
  });

  if (signInError || !authData?.session?.access_token || !authData?.user) {
    return {
      ok: false,
      status: 401,
      error: 'Username atau kata sandi tidak valid.'
    };
  }

  if (profile.auth_user_id && profile.auth_user_id !== authData.user.id) {
    return {
      ok: false,
      status: 403,
      error: 'Akun autentikasi tidak cocok dengan profil admin.'
    };
  }

  const updates: Record<string, any> = {
    last_login_at: new Date().toISOString()
  };
  if (!profile.auth_user_id) {
    updates.auth_user_id = authData.user.id;
  }

  await serviceClient.from('admin_profiles').update(updates).eq('id', profile.id);

  return {
    ok: true,
    token: authData.session.access_token,
    user: mapAdminProfile({ ...profile, ...updates })
  };
}

export async function changeAdminPasswordWithSupabase(
  env: Env,
  user: AdminUser,
  oldPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; status: number; error: string }> {
  if (!oldPassword || !newPassword || newPassword.length < 8) {
    return {
      ok: false,
      status: 400,
      error: 'Kata sandi lama wajib diisi dan kata sandi baru minimal 8 karakter.'
    };
  }

  const anonClient = await getSupabaseAnonClient(env);
  const serviceClient = await getSupabaseServiceClient(env);

  const { error: verifyError } = await anonClient.auth.signInWithPassword({
    email: user.email,
    password: oldPassword
  });

  if (verifyError) {
    return {
      ok: false,
      status: 401,
      error: 'Kata sandi lama tidak sesuai.'
    };
  }

  const { error: updateError } = await serviceClient.auth.admin.updateUserById(user.authUserId, {
    password: newPassword
  });

  if (updateError) {
    return {
      ok: false,
      status: 500,
      error: updateError.message || 'Gagal memperbarui kata sandi.'
    };
  }

  return { ok: true };
}
