import "dotenv/config";
import { pool } from "./pool.js";

// Products list to add
const products = [
  {
    name: "Studio Headphones",
    description: "Lorem ipsum dolor sit amet.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 100,
    stock: 0,
  },
  {
    name: "Wireless Headphones",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1400,
    stock: 1,
  },
  {
    name: "Kids Headphones",
    description: "Sed do eiusmod tempor.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1799,
    stock: 7,
  },
  {
    name: "Running Earbuds",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 2200,
    stock: 5,
  },
  {
    name: "Noise Cancelling Headphones",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 15600,
    stock: 10,
  },
  {
    name: "Travel Earbuds",
    description: "Excepteur sint occaecat cupidatat.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 1000,
    stock: 15,
  },
  {
    name: "Wired Earphones",
    description: "Sunt in culpa qui officia deserunt mollit anim.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 500,
    stock: 20,
  },
  {
    name: "Gaming Headset",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
    imageUrl: "https://www.stfoto.nl/wp-content/uploads/4S5A7334.jpg",
    priceCents: 5000,
    stock: 25,
  },
];

const result = await pool.query("SELECT count(*)::int AS count FROM products");
const count = result.rows[0].count;

// Avoid duplicates when the seed runs twice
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
