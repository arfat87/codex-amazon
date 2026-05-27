# Amazon Clone

A production-shaped Amazon-style ecommerce monorepo built with React 18, MUI v5, Redux Toolkit, Express, MongoDB, Mongoose, and JWT auth.

## Run Locally

```bash
npm run install:all
docker compose up -d mongo
npm run seed
npm run dev
```

Frontend: http://localhost:3000  
API: http://localhost:5000/api/health

## Test Accounts

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@test.com | Admin@123 |
| Seller | seller@test.com | Seller@123 |
| Customer | user@test.com | User@123 |

## Notes

- The frontend uses real route/page structure, MUI theme tokens, Redux state, and API clients.
- The API uses httpOnly refresh cookies, Mongoose models, role middleware, validation, rate limits, and seeded ecommerce data.
- Stripe, Cloudinary, and SMTP integrations activate when their environment variables are configured.
