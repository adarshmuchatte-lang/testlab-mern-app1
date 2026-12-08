const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export function getToken() { return localStorage.getItem('testlab_token'); }
export function setSession(token, user) { localStorage.setItem('testlab_token', token); localStorage.setItem('testlab_user', JSON.stringify(user)); }
export function clearSession() { localStorage.removeItem('testlab_token'); localStorage.removeItem('testlab_user'); }
export function getUser() { try { return JSON.parse(localStorage.getItem('testlab_user') || 'null'); } catch { return null; } }
export async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}), ...options.headers };
  const response = await fetch(`${BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(data.message || 'Something went wrong.'); error.status = response.status; throw error; }
  return data;
}
