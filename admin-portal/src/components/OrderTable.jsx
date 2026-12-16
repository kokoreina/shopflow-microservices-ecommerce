import React from 'react';
import { statusBadge } from '../utils/statusBadge';
import { money } from '../utils/money';
export default function OrderTable({ orders }) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Đơn hàng</th>
            <th>Email</th>
            <th>Mã giảm giá</th>
            <th>Tổng</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.email}</td>
              <td>{order.coupon ?? '—'}</td>
              <td>{money(order.total)}</td>
              <td className={order.status}>{statusBadge(order.status)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && <p>Chưa có đơn hàng.</p>}
    </div>
  );
}
