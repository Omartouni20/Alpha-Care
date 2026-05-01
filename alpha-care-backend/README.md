# Alpha Care Backend

Production-ready Node.js + Express + MongoDB Atlas backend for:
- Admin authentication
- Story video upload and management
- Contact messages
- Analytics and dashboard overview

## 1) Install
```bash
npm install
```

## 2) Configure
Copy `.env.example` to `.env` and fill in your values.

## 3) Seed first admin
```bash
npm run seed:admin
```

## 4) Run in development
```bash
npm run dev
```

## 5) API Base URL
```text
http://localhost:5000/api
```

## Main Routes
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/stories` (admin)
- `GET /api/stories`
- `GET /api/stories/admin` (admin)
- `PATCH /api/stories/:id` (admin)
- `DELETE /api/stories/:id` (admin)
- `POST /api/stories/:id/view`
- `POST /api/contact`
- `GET /api/contact` (admin)
- `GET /api/contact/:id` (admin)
- `PATCH /api/contact/:id/status` (admin)
- `DELETE /api/contact/:id` (admin)
- `POST /api/analytics/visit`
- `POST /api/analytics/section-view`
- `GET /api/analytics/overview` (admin)
- `GET /api/analytics/pages` (admin)
- `GET /api/analytics/sections` (admin)

## Notes
- Story videos are uploaded to Cloudinary.
- Contacts and analytics are stored in MongoDB Atlas.
- Dashboard endpoints require `Authorization: Bearer <token>`.
