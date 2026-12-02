// In-memory Admin Auth Token Helper (Zero localStorage/sessionStorage persistence)

let inMemoryAdminToken: string | null = null;

export function setAdminAccessToken(token: string | null | undefined): void {
  inMemoryAdminToken = token && token.trim() ? token.trim() : null;
}

export function getAdminAccessToken(): string | null {
  return inMemoryAdminToken;
}

export function clearAdminAccessToken(): void {
  inMemoryAdminToken = null;
}

export async function adminFetch(input: RequestInfo | URL, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers || {});
  if (inMemoryAdminToken && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${inMemoryAdminToken}`);
  }
  if (!headers.has('X-Requested-With')) {
    headers.set('X-Requested-With', 'XMLHttpRequest');
  }

  return fetch(input, {
    ...init,
    credentials: 'include',
    cache: 'no-store',
    headers
  });
}
