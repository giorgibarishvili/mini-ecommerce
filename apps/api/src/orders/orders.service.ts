import { pool } from "../db/pool.js";
import { calculateTotals } from "./orders.pricing.js";
import {
  decreaseStock,
  insertOrder,
  insertOrderItem,
  type OrderItem,
} from "./orders.repository.js";
import type { CreateOrderInput } from "./orders.schema.js";
import { HttpError } from "../errors/http-error.js";

// Merge repeated products and sort by id to avoid deadlocks
function mergeItems(items: CreateOrderInput["items"]) {
  const quantities = new Map<number, number>();

  for (const item of items) {
    const current = quantities.get(item.productId) ?? 0;
    quantities.set(item.productId, current + item.quantity);
  }

  return [...quantities].sort(([a], [b]) => a - b);
}

// Create the order in one transaction, everything is saved or nothing
export async function createOrder(input: CreateOrderInput) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const orderItems: OrderItem[] = [];

    for (const [productId, quantity] of mergeItems(input.items)) {
      const product = await decreaseStock(client, productId, quantity);

      if (!product) {
        throw new HttpError(
          409,
          `Product ${productId} is not available in this quantity`,
        );
      }

      orderItems.push({
        productId,
        productName: product.name,
        unitPriceCents: product.priceCents,
        quantity,
      });
    }

    const totals = calculateTotals(orderItems);
    const order = await insertOrder(client, totals);

    for (const item of orderItems) {
      await insertOrderItem(client, order.id, item);
    }

    await client.query("COMMIT");

    return { ...order, ...totals, items: orderItems };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
