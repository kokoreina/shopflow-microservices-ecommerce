import React from 'react';
import type { Product } from '../api/store';
import { money } from '../utils/money';
export function ProductCard({ p, add }: { p: Product; add: () => void }) {
  return (
    <article className="product product--new">
      <div className="art">
        <span className="product-badge">Mới</span>
        <svg
          width="145"
          height="145"
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinejoin="round"
        >
          {p.id === 1 ? (
            <path d="M14 64V45a36 36 0 0 1 72 0v19M14 52h14v31H14Q2 68 14 52M86 52H72v31h14Q98 68 86 52" />
          ) : p.id === 2 ? (
            <>
              <rect x="24" y="7" width="52" height="86" rx="12" />
              <circle cx="50" cy="61" r="17" />
              <circle cx="50" cy="26" r="6" />
            </>
          ) : (
            <>
              <rect x="6" y="31" width="88" height="54" rx="8" />
              <circle cx="34" cy="58" r="17" />
              <path d="M20 31 75 6M63 49h20M63 65h8m5 0h7" />
            </>
          )}
        </svg>
      </div>
      <h3>{p.name}</h3>
      <p>
        {money(p.unitPrice)} {p.discount > 0 && <small>−{p.discount}%</small>}
      </p>
      <button disabled={!p.stock} onClick={add}>
        {p.stock ? 'Thêm vào giỏ' : 'Hết hàng'}
      </button>
    </article>
  );
}
