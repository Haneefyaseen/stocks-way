# Stocks Way

Starter setup using:

- Next.js (App Router)
- Tailwind CSS
- MongoDB (via Mongoose)

## 1) Configure environment variables

Create `.env.local` from `.env.example` and set your values.

Environment variables:

- `MONGODB_URI` (for example: `mongodb://127.0.0.1:27017`)
- `MONGODB_DB` (for example: `stocks-way`)

## 2) Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API endpoints

- `GET /api/stocks` - list all stocks
- `POST /api/stocks` - create a stock

Example `POST /api/stocks` body:

```json
{
  "symbol": "AAPL",
  "companyName": "Apple Inc."
}
```
