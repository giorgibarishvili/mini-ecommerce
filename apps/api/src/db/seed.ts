import "dotenv/config";
import { pool } from "./pool.js";

// Products list to add
const products = [
  {
    name: "Headphones 1",
    description: "description 1",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 100,
    stock: 0,
  },
  {
    name: "Headphones 2",
    description: "description 2",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1400,
    stock: 1,
  },
  {
    name: "Headphones 3",
    description: "description 3",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1799,
    stock: 7,
  },
  {
    name: "Headphones 4",
    description: "description 4",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 2200,
    stock: 5,
  },
  {
    name: "Headphones 5",
    description: "description 5",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 15600,
    stock: 10,
  },
  {
    name: "Headphones 6",
    description: "description 6",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1000,
    stock: 15,
  },
  {
    name: "Headphones 7",
    description: "description 7",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 500,
    stock: 20,
  },
  {
    name: "Headphones 8",
    description: "description 8",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 5000,
    stock: 25,
  },
];

const result = await pool.query("SELECT count(*)::int AS count FROM products");
const count = result.rows[0].count;

// check if they are already added to db, if not - add / Avoid duplicates when the seed runs twice
if (count > 0) {
  console.log("Products already exist, skipping");
} else {
  for (let i = 0; i < products.length; i++) {
    const product = products[i]!;
    await pool.query(
      "INSERT INTO products (name, description, image_url, price_cents, stock) VALUES ($1, $2, $3, $4, $5)",
      [
        product.name,
        product.description,
        product.imageUrl,
        product.priceCents,
        product.stock,
      ],
    );
  }
  console.log("Products added");
}

await pool.end();
