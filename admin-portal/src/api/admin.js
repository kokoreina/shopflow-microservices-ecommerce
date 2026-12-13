import { api } from './client';
export async function login(form) {
  const data = Object.fromEntries(form);
  const { token } = await api(
    data.admin_code ? '/auth/register' : '/auth/login',
    'POST',
    data,
  );
  sessionStorage.setItem('admin', token);
}
export async function loadOrders() {
  const user = await api('/auth/verify', 'POST');
  if (user.role !== 'admin') throw new Error('Cần tài khoản quản trị.');
  return api('/orders');
}
