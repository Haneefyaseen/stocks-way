# Stocks Way

Full-stack stock forecast platform using:

- Next.js (App Router)
- Tailwind CSS
- MongoDB Atlas (via Mongoose SRV connection)

## 1) Configure environment variables

Copy `.env.example` to `.env.local` and set your values:

- `MONGODB_URI` — MongoDB Atlas SRV URL (e.g. `mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority`)
- `MONGODB_DB` — database name (e.g. `stocks-way`)
- `JWT_SECRET` — secret for auth session tokens

## 2) Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API endpoints

### Auth
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — sign in
- `POST /api/auth/logout` — sign out
- `GET /api/auth/me` — current session user

### Stocks
- `GET /api/stocks` — list all stocks
- `POST /api/stocks` — create a stock
- `GET /api/stocks/[symbol]` — get stock by symbol
