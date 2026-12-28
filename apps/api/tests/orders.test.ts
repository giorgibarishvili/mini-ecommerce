import request from "supertest";
import { afterAll, beforeEach, expect, test } from "vitest";
import { app } from "../src/app.js";
import { pool } from "../src/db/pool.js";

// Add a product and return its id
async function addProduct(priceCents: number, stock: number) {
  const result = await pool.query<{ id: number }>(
    `INSERT INTO products (name, description, image_url, price_cents, stock)
     VALUES ('Test product', 'Test description', 'test.jpg', $1, $2)
     RETURNING id`,
    [priceCents, stock],
  );

  return result.rows[0]!.id;
}

async function getStock(productId: number) {
  const result = await pool.query<{ stock: number }>(
    "SELECT stock FROM products WHERE id = $1",
    [productId],
  );

  return result.rows[0]!.stock;
}

async function countOrders() {
  const result = await pool.query<{ count: number }>(
    "SELECT count(*)::int AS count FROM orders",
  );

  return result.rows[0]!.count;
}

// Start every test with empty tables
beforeEach(async () => {
  await pool.query("TRUNCATE order_items, orders, products");
});

afterAll(async () => {
  await pool.end();
});

test("uses database prices and ignores prices from the client", async () => {
  const productId = await addProduct(2000, 5);

  const created = await request(app)
    .post("/orders")
    .send({ items: [{ productId, quantity: 2, unitPriceCents: 1 }] });

  expect(created.status).toBe(201);

  const saved = await request(app).get(`/orders/${created.body.id}`);

  expect(saved.body).toMatchObject({
    status: "pending",
    subtotalCents: 4000,
    shippingCents: 500,
    totalCents: 4500,
    items: [{ productId, unitPriceCents: 2000, quantity: 2 }],
  });
  expect(await getStock(productId)).toBe(3);
});

test("saves nothing if one product is out of stock", async () => {
  const availableId = await addProduct(1000, 5);
  const soldOutId = await addProduct(1000, 0);

  const response = await request(app)
    .post("/orders")
    .send({
      items: [
        { productId: availableId, quantity: 1 },
        { productId: soldOutId, quantity: 1 },
      ],
    });

  expect(response.status).toBe(409);
  expect(await getStock(availableId)).toBe(5);
  expect(await countOrders()).toBe(0);
});

test("sells the last item to only one of two buyers", async () => {
  const productId = await addProduct(1000, 1);
  const buy = () =>
    request(app)
      .post("/orders")
      .send({ items: [{ productId, quantity: 1 }] });

  const responses = await Promise.all([buy(), buy()]);
  const statuses = responses.map((response) => response.status).sort();

  expect(statuses).toEqual([201, 409]);
  expect(await getStock(productId)).toBe(0);
  expect(await countOrders()).toBe(1);
});

test("returns items to stock only once when an order is cancelled", async () => {
  const productId = await addProduct(1000, 5);
  const created = await request(app)
    .post("/orders")
    .send({ items: [{ productId, quantity: 2 }] });

  expect(await getStock(productId)).toBe(3);

  const first = await request(app).post(`/orders/${created.body.id}/cancel`);
  const second = await request(app).post(`/orders/${created.body.id}/cancel`);

  expect(first.status).toBe(200);
  expect(first.body.status).toBe("cancelled");
  expect(second.status).toBe(409);
  expect(await getStock(productId)).toBe(5);
});
