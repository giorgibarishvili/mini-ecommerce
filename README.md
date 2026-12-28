# Mini E-commerce Checkout

A small full-stack shop where users can browse products, manage a cart and place orders.

> Work in progress: the API is being built first, the shop interface comes next.

## Tech stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL
- **Tests:** Vitest

## Project structure

```
apps/
  api/    Express API, database migrations and tests
  web/    React app
```

## Running the API locally

You need Node.js 24 and Docker.

```bash
docker compose up -d
cd apps/api
cp .env.example .env
npm install
npm run migrate:up
npm run seed
npm run dev
```

The API runs on http://localhost:3000.

## Tests

```bash
cd apps/api
npm test
```
