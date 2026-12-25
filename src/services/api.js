const TOKEN_KEY = 'seedora_auth_token';
const RAW_API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const API_BASE = RAW_API_URL ? `${RAW_API_URL.replace(/\/api$/i, '')}/api` : '/api';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const cleanPath = normalizedPath.replace(/^\/api(?=\/|$)/i, '');
  const response = await fetch(`${API_BASE}${cleanPath}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status >= 500 && !data.error) {
      throw new Error(
        'Cannot reach backend server (500). Please make sure the backend is running on port 5000.'
      );
    }
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}
