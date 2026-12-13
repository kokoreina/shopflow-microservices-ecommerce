import React from 'react';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../api/store';
export function StorefrontPage({
  products,
  add,
}: {
  products: Product[];
  add: (id: number) => void;
}) {
  return (
    <section>
      {products.map((p) => (
        <ProductCard key={p.id} p={p} add={() => add(p.id)} />
      ))}
    </section>
  );
}
