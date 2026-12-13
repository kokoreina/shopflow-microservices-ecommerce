import { api } from './client';
export type Product = {
  id: number;
  name: string;
  stock: number;
  unitPrice: number;
  discount: number;
};
export type Cart = {
  items: { id: number; name: string; quantity: number; unitPrice: number }[];
  total: number;
  savings: number;
};
export const catalog = (): Promise<Product[]> => api('/products');
export async function signIn(register: boolean, data: FormData) {
  const { token } = await api(
    register ? '/auth/register' : '/auth/login',
    'POST',
    Object.fromEntries(data),
  );
  sessionStorage.setItem('customer', token);
}
export const profile = () => api('/auth/verify', 'POST');
export const readCart = (user: string) => api('/cart/' + user);
export const update = (user: string, id: number, quantity: number) =>
  api('/cart/' + user, 'PUT', { id, quantity });
export const checkout = () => api('/orders', 'POST');
