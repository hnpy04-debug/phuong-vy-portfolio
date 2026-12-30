# Hoàng Ngọc Phương Vy — Developer Portfolio

Portfolio cá nhân xây dựng bằng **React + TypeScript + Tailwind CSS** (Frontend) và **Laravel REST API** (Backend), giới thiệu các đồ án thực tế tiêu biểu:

- **LogiWare v6 Pro** (ASP.NET Core 10, PostgreSQL/Neon, React, TypeScript, Docker) — [Live Demo](https://logiware-parcel-hub.vercel.app) | [GitHub](https://github.com/hnpy04-debug/logiware-parcel-hub)
- **EasyBank Online Banking** (ASP.NET Core MVC, EF Core, MySQL, BCrypt, MailKit)
- **ABC HelpDesk** (Java 17, Jakarta Servlet/JSP, Hibernate 6.5, MySQL, Tomcat 10.1)

## Bảo mật & Triển khai
- Không commit file `.env` thật lên GitHub (chỉ giữ `.env.example`).
- Cấu hình sẵn `frontend/vercel.json` với security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) và SPA rewrite.
- `backend/config/cors.php` giới hạn phương thức (`GET`, `POST`, `OPTIONS`) và danh sách origin theo biến môi trường `FRONTEND_URL`.

## Chạy nhanh Frontend (Local)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
