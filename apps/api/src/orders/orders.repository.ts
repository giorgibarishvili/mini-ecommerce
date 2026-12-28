import type { PoolClient, Pool } from "pg";
import { pool } from "../db/pool.js";

export type OrderItem = {
  productId: number;
  productName: string;
  unitPriceCents: number;
  quantity: number;
};

type Totals = {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
};
type Order = Totals & {
  id: number;
  status: string;
  createdAt: Date;
};

// Take items from stock only if there is enough
export async function decreaseStock(
  client: PoolClient,
  productId: number,
  quantity: number,
) {
  const result = await client.query<{ name: string; priceCents: number }>(
    `UPDATE products
     SET stock = stock - $1
     WHERE id = $2 AND stock >= $1
     RETURNING name, price_cents AS "priceCents"`,
    [quantity, productId],
  );

  return result.rows[0];
}

// Save the order with its totals
export async function insertOrder(client: PoolClient, totals: Totals) {
  const result = await client.query<{ id: number; status: string }>(
    `INSERT INTO orders (subtotal_cents, shipping_cents, total_cents)
     VALUES ($1, $2, $3)
     RETURNING id, status`,
    [totals.subtotalCents, totals.shippingCents, totals.totalCents],
  );

  return result.rows[0]!;
}

// Save one product of the order
export async function insertOrderItem(
  client: PoolClient,
  orderId: number,
  item: OrderItem,
) {
  await client.query(
    `INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, quantity)
     VALUES ($1, $2, $3, $4, $5)`,
    [
      orderId,
      item.productId,
      item.productName,
      item.unitPriceCents,
      item.quantity,
    ],
  );
}

// Get one order with its items
export async function findOrderById(id: number) {
  const orderResult = await pool.query<Order>(
    `SELECT id, status, subtotal_cents AS "subtotalCents", shipping_cents AS "shippingCents",
            total_cents AS "totalCents", created_at AS "createdAt"
     FROM orders
     WHERE id = $1`,
    [id],
  );
  const order = orderResult.rows[0];

  if (!order) {
    return undefined;
  }

  const itemsResult = await pool.query<OrderItem>(
    `SELECT product_id AS "productId", product_name AS "productName",
            unit_price_cents AS "unitPriceCents", quantity
     FROM order_items
     WHERE order_id = $1
     ORDER BY id`,
    [id],
  );

  return { ...order, items: itemsResult.rows };
}
// Change status only if the order is still pending
export async function updatePendingOrder(
  db: Pool | PoolClient,
  id: number,
  status: "paid" | "cancelled",
) {
  const result = await db.query(
    "UPDATE orders SET status = $1 WHERE id = $2 AND status = 'pending'",
    [status, id],
  );

  return result.rowCount === 1;
}

// Put items back in stock
export async function increaseStock(
  client: PoolClient,
  productId: number,
  quantity: number,
) {
  await client.query("UPDATE products SET stock = stock + $1 WHERE id = $2", [
    quantity,
    productId,
  ]);
}
