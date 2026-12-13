# Shopflow

Hệ thống thương mại điện tử mẫu để kiểm thử phân tích kiến trúc và phạm vi ảnh hưởng trên SmartRegression AI. Hai ứng dụng React dùng chung gateway; mỗi miền dữ liệu có kho lưu trữ riêng. Giá và tổng tiền tính bằng **cent USD**.

## Chạy trên máy cá nhân

Cần Docker Desktop (Linux containers) và Compose v2. Ở thư mục gốc:

```sh
docker compose up -d --build
docker compose ps
docker compose logs -f notification-service
```

- Mở [cửa hàng](http://localhost:8080/), nhập email và mật khẩu từ 8 ký tự rồi bấm **Đăng ký**. Thêm hai Studio headphones: $232.20 sau giảm giá sản phẩm, $220.59 sau AUTO5. Bấm **Thanh toán thử**. Log sẽ có hai dòng cùng mã đơn: Order received và Payment received.
- Để dùng [quản trị](http://localhost:8080/admin/), đặt `ADMIN_CODE` trong `.env` trước khi khởi động. Khi tạo quản trị viên, dùng email mới và nhập đúng mã. Lần đăng nhập sau để trống mã. Bảng hiển thị tối đa 100 đơn mới nhất. Mặc định không cấp quyền admin.
- [Kiểm tra consumer](http://localhost:8006/health) và [RabbitMQ Management](http://localhost:15672/) (guest/guest trong môi trường mẫu).
- Dừng bằng `docker compose down`. Các volume PostgreSQL và RabbitMQ được giữ lại. Nếu Compose cũ báo `concurrent map writes` khi tạo lại container, chạy `docker compose down` rồi khởi động lại hoặc nâng cấp Compose.

## Kiến trúc

```mermaid
flowchart TD
  Browser --> Nginx
  Nginx -->|/| web-storefront
  Nginx -->|/admin/| admin-portal
  web-storefront -->|/api via Nginx| api-gateway
  admin-portal -->|/api via Nginx| api-gateway
  Nginx -->|/api/| api-gateway
  api-gateway --> auth-service --> auth-db
  api-gateway --> product-service --> product-db
  api-gateway --> cart-service --> redis
  api-gateway --> order-service --> order-db
  api-gateway --> payment-service --> payment-db
  cart-service --> product-service
  order-service --> auth-service
  order-service --> cart-service
  order-service --> product-service
  order-service --> payment-service
  order-service -->|order.created| rabbitmq
  payment-service -->|payment.completed| rabbitmq
  rabbitmq --> notification-service
  payment-service --> Stripe
  notification-service --> SendGrid
```

| Thành phần | Giao thức và trách nhiệm |
| --- | --- |
| nginx :8080 | Proxy sang Vite :5173, :5174 và gateway :3000. Vite cũng proxy /api nếu truy cập trực tiếp cổng frontend trong Compose. |
| api-gateway | Express chuyển tiếp nguyên đường dẫn. Chặn POST thanh toán từ browser; từng service xác minh quyền. |
| auth-service :8001 | FastAPI, POST /api/auth/register, /login, /verify dưới /api/auth; Argon2 và JWT 1 giờ. |
| product-service :3002 | Express TS, GET /api/products và /api/products/:id, PATCH /api/products/:id/stock cho admin với JSON stock. |
| cart-service :3003 | Express JS, GET/PUT/DELETE /api/cart/:userId; PUT nhận id và quantity, 0 để xóa. Redis TTL 24 giờ. |
| order-service :3004 | Express TS, GET/POST /api/orders; xác minh JWT, đọc giỏ, kiểm tra giá và tồn kho với catalog, tạo đơn, yêu cầu thanh toán và xóa giỏ khi thành công. |
| payment-service :8005 | FastAPI, POST /api/payments/charge nội bộ, GET /api/payments/{payment_id} của chủ giao dịch. |
| notification-service :8006 | Pika nhận hai queue durable, xác nhận sau xử lý; thử lại một lần nếu gửi thất bại. FastAPI GET /health. |

## Cấu hình và giới hạn

Không cần khóa bên ngoài để chạy. Giá trị mặc định của JWT_SECRET, SERVICE_KEY, PostgreSQL và RabbitMQ chỉ dùng cho demo local. Ghi cấu hình riêng trong `.env`, không commit. Nếu đặt STRIPE_API_KEY, chỉ dùng Stripe test mode với phương thức thử pm_card_visa; nếu đặt SENDGRID_API_KEY và SENDGRID_FROM (đã xác thực), SendGrid sẽ gửi thư thật.

Đây là fixture E2E: tồn kho là giới hạn số lượng cho từng giỏ, không có cơ chế giữ/trừ kho toàn cục. Ghi DB, publish và thanh toán là các bước riêng; lỗi giữa chừng có thể để lại đơn pending. Không dùng cho giao dịch thật.

## Kiểm tra từng service

- Node 22: trong mỗi thư mục có package.json chạy `npm ci`, rồi `npm test` cho backend hoặc `npm run build` cho frontend. Product và order có thêm `npm run check`.
- Python 3.14: trong từng service, dùng môi trường ảo riêng và chạy `python -m pip install -r requirements.txt pytest`. Đặt DATABASE_URL theo Compose cho auth/payment rồi chạy `python -m pytest -q`. Unit test không mở kết nối DB.
- Đối chiếu HTTP trong clients và routes, đối chiếu tên queue trong messaging. Đường dẫn import tĩnh từ utils qua services tới routes, components và tests phục vụ phân tích các tệp .js, .jsx, .ts, .tsx và .py.
