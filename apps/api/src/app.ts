import cors from "cors";
import express from "express";
import { productsRouter } from "./products/products.routes.js";
import { ordersRouter } from "./orders/orders.routes.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/products", productsRouter);
app.use("/orders", ordersRouter);
