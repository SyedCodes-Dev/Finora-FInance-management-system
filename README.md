# Finora — Personal Finance Management

A React + Vite finance-management app with a separate Express authentication/data API.

## Run locally

Terminal 1:
```bash
npm install
npm run server
```

Terminal 2:
```bash
npm run dev
```

Or run both with:
```bash
npm run dev:all
```

The frontend uses Vite's `/api` proxy to reach `http://localhost:4000`.

## Authentication

- Sign up creates a real user on the backend.
- Passwords are hashed with Node's built-in `scrypt`.
- Login returns a signed JWT.
- Protected app routes require the JWT.
- Each user receives their own empty accounts, transactions, budgets and goals collections.
- No sample financial data is seeded.

## Data storage

For this portfolio/demo build, user data is stored in `server/db.json`. For production, replace this file store with PostgreSQL/Supabase/MongoDB before public deployment. The API layer keeps that migration straightforward.

## Production deployment

The React frontend can be deployed to Netlify/Vercel. The Express API needs a Node-capable host (Render, Railway, Fly.io, etc.) or can later be moved into serverless functions. Set `VITE_API_URL` to the deployed API origin when the frontend and API are hosted separately.
