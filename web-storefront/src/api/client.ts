/// <reference types="vite/client" />
const base = import.meta.env.VITE_API_URL || '/api';
export async function api(path: string, method = 'GET', data?: unknown) {
  const token = sessionStorage.getItem('customer');
  const res = await fetch(base + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
    body: JSON.stringify(data),
  });
  const value = await res.json().catch(() => null);
  if (!res.ok)
    throw new Error(
      typeof value?.detail === 'string'
        ? value.detail
        : 'Yêu cầu thất bại (' + res.status + ')',
    );
  return value;
}
