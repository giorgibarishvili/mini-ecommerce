import cors from "cors";
import express from "express";
import { productsRouter } from "./products/products.routes.js";
import { ordersRouter } from "./orders/orders.routes.js";
import { errorHandler } from "./errors/error-handler.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/products", productsRouter);
app.use("/orders", ordersRouter);

// Must be last to catch errors from all routes
app.use(errorHandler);
