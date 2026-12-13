import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { StorefrontPage } from './pages/StorefrontPage';
import { CheckoutPage } from './pages/CheckoutPage';
import {
  catalog,
  signIn,
  profile,
  readCart,
  update,
  checkout,
  type Cart,
  type Product,
} from './api/store';
import './styles/storefront.css';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState('');
  const [cart, setCart] = useState<Cart>({ items: [], total: 0, savings: 0 });
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  async function run(task: () => Promise<void>) {
    setBusy(true);
    setMsg('');
    try {
      await task();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function load() {
    const { sub } = await profile();
    setUser(sub);
    setCart(await readCart(sub));
  }
  useEffect(() => {
    run(async () => {
      setProducts(await catalog());
      if (sessionStorage.customer) await load();
    });
  }, []);
  function change(id: number, remove = false) {
    if (!user) return setMsg('Đăng nhập trước khi thêm sản phẩm.');
    const qty = cart.items.find((p) => p.id === id)?.quantity || 0;
    run(async () => setCart(await update(user, id, remove ? 0 : qty + 1)));
  }
  return (
    <main>
      <header>
        <b>◉ Shopflow</b>
        <a href="/admin/">Quản trị ↗</a>
      </header>
      <h1>Góc âm thanh</h1>
      <p>Giảm 5% tự động từ $150.</p>
      <fieldset disabled={busy}>
        {user ? (
          <button
            onClick={() => {
              sessionStorage.removeItem('customer');
              location.reload();
            }}
          >
            Đăng xuất
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const register =
                (e.nativeEvent as SubmitEvent).submitter?.id === 'register';
              run(async () => {
                await signIn(register, data);
                await load();
              });
            }}
          >
            <input type="email" name="email" placeholder="Email" required />
            <input
              name="password"
              type="password"
              minLength={8}
              placeholder="Mật khẩu (8+ ký tự)"
              required
            />
            <button>Đăng nhập</button>
            <button id="register">Đăng ký</button>
          </form>
        )}
        <p role="status">{busy ? 'Đang xử lý…' : msg}</p>
        <StorefrontPage products={products} add={change} />
        {user && (
          <CheckoutPage
            cart={cart}
            remove={(id) => change(id, true)}
            pay={() =>
              run(async () => {
                const order = await checkout();
                setMsg('Đã thanh toán · ' + order.id);
                await load();
              })
            }
          />
        )}
      </fieldset>
    </main>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
