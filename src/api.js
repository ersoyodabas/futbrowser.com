import { API_URL } from './config.js';

const TOKEN_KEY = 'futbrowser.token';

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {}
}

export class ApiError extends Error {
  constructor(status, message) {
    super(message || `HTTP ${status}`);
    this.status = status;
  }
}

// JSON istek; oturum varsa Authorization başlığı eklenir. 401 gelirse oturum silinir.
export async function api(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = auth ? getToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  if (res.status === 401 && token) setToken(null);
  if (!res.ok) {
    let message = '';
    try {
      const data = await res.json();
      message = data.detail || data.error || data.title || '';
    } catch {}
    throw new ApiError(res.status, message);
  }
  return res.status === 204 ? null : res.json();
}
