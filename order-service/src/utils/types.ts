export type User = { sub: string; email: string; role: string };
export type Item = { id: number; quantity: number; unitPrice: number };
export type Cart = { items: Item[]; total: number; coupon: string | null };
