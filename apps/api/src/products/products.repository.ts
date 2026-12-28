import { pool } from "../db/pool.js";

export type Product = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  priceCents: number;
  stock: number;
};

export async function findAllProducts() {
  const result = await pool.query<Product>(
    `SELECT id, name, description, image_url AS "imageUrl", price_cents AS "priceCents", stock
     FROM products
     ORDER BY id`,
  );

  return result.rows;
}
