import React, { useState, useEffect } from 'react';
import { login, loadOrders } from '../api/admin';
import OrderTable from '../components/OrderTable';
import { money } from '../utils/money';
export default function AdminDashboard() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  async function refresh(data) {
    try {
      setError('');
      if (data) await login(data);
      setOrders(await loadOrders());
    } catch (e) {
      setError(e.message);
      setOrders(null);
      sessionStorage.removeItem('admin');
    }
  }
  useEffect(() => {
    if (sessionStorage.admin) refresh();
  }, []);
  return (
    <main>
      <a href="/">← Shopflow</a>
      <h1>Quản lý đơn hàng</h1>
      {error && <p role="alert">{error}</p>}
      {orders ? (
        <>
          <p>Tổng tiền đã thu chỉ tính các đơn đã thanh toán trong danh sách bên dưới.</p>
          <button onClick={() => refresh()}>Làm mới</button>{' '}
          <button
            onClick={() => {
              sessionStorage.removeItem('admin');
              setOrders(null);
            }}
          >
            Đăng xuất
          </button>
          <h2>
            Đã thu ·{' '}
            {money(
              orders.reduce(
                (sum, o) => (o.status === 'paid' ? sum + o.total : sum),
                0,
              ),
            )}
          </h2>
          <OrderTable orders={orders} />
        </>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            refresh(new FormData(e.currentTarget));
          }}
        >
          <input name="email" type="email" placeholder="Email" required />
          <input
            name="password"
            type="password"
            placeholder="Mật khẩu"
            minLength={8}
            required
          />
          <input
            name="admin_code"
            type="password"
            placeholder="Mã tạo tài khoản mới"
          />
          <button>Tiếp tục</button>
          <p>Để trống mã khi đăng nhập tài khoản có sẵn.</p>
        </form>
      )}
    </main>
  );
}
