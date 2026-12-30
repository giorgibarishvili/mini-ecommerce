# Mini E-commerce Checkout

A small full-stack shop where users can browse products, manage a cart, place orders, and pay for or cancel them.

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL, plain SQL
- **Tests:** Vitest
- **Other:** Docker, GitHub Actions

## Run with Docker

You only need Docker.

```bash
git clone https://github.com/giorgibarishvili/mini-ecommerce.git
cd mini-ecommerce
docker compose up --build
```

Open http://localhost:8080. The API runs on http://localhost:3000.

Migrations and sample products are added automatically. Ports 3000, 5432 and 8080 must be free.

## Run for development

You need Node.js 24 and Docker. If the full Docker app is running, stop it first with `docker compose down`.

**1. Database and API**

```bash
docker compose up -d db
cd apps/api
cp .env.example .env
npm install
npm run migrate:up
npm run seed
npm run dev
```

**2. Web app, in a second terminal**

```bash
cd apps/web
cp .env.example .env
npm install
npm run dev
```

Open http://localhost:5173.

## Tests

The API tests need the database (`docker compose up -d db`). They use a separate `shop_test` database, which is created automatically.

```bash
cd apps/api
npm test
```

```bash
cd apps/web
npm test
```

## Project structure

```
apps/
  api/
    migrations/   Database tables
    src/          Express API
    tests/        API and database tests
  web/
    src/          React app
    tests/        Cart and price tests
```

## API

| Method | Path                 | Description                         |
| ------ | -------------------- | ----------------------------------- |
| GET    | `/products`          | List all products                   |
| POST   | `/orders`            | Create an order                     |
| GET    | `/orders/:id`        | Get one order with its items        |
| POST   | `/orders/:id/pay`    | Pay for a pending order (simulated) |
| POST   | `/orders/:id/cancel` | Cancel a pending order              |

## Design decisions

- **Prices come from the server.** The browser sends only product ids and quantities. The totals in the cart are a preview.
- **No overselling.** Stock is reduced in one SQL query that works only if there is enough left, so two people cannot buy the last item.
- **Transactions.** The order, its items and the stock change are saved together, or nothing is saved.
- **Stock is reserved when the order is placed.** Cancelling an order returns its items to stock.
- **The cart is stored in the browser** because there are no user accounts. Orders and order items are stored in PostgreSQL.
- **Prices are stored in cents** to avoid rounding errors.
- **Shipping** is $5, and free from $50. This is my own decision.
