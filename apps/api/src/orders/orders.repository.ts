import type { PoolClient } from "pg";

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
