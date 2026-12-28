import { pool } from "../db/pool.js";
import { calculateTotals } from "./orders.pricing.js";
import {
  decreaseStock,
  findOrderById,
  increaseStock,
  insertOrder,
  insertOrderItem,
  updatePendingOrder,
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

// Get the order or fail if it does not exist
export async function getOrder(id: number) {
  const order = await findOrderById(id);

  if (!order) {
    throw new HttpError(404, "Order not found");
  }

  return order;
}

// Simulated payment
export async function payOrder(id: number) {
  const order = await getOrder(id);
  const updated = await updatePendingOrder(pool, id, "paid");
  if (!updated) {
    throw new HttpError(409, "Only pending orders can be paid");
  }
  return { ...order, status: "paid" };
}

// Cancel the order and return its items to stock
export async function cancelOrder(id: number) {
  const order = await getOrder(id);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const updated = await updatePendingOrder(client, id, "cancelled");

    if (!updated) {
      throw new HttpError(409, "Only pending orders can be cancelled");
    }

    for (const item of order.items) {
      await increaseStock(client, item.productId, item.quantity);
    }

    await client.query("COMMIT");

    return { ...order, status: "cancelled" };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
