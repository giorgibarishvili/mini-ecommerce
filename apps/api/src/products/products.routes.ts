import { Router } from "express";
import { findAllProducts } from "./products.repository.js";

export const productsRouter = Router();

productsRouter.get("/", async (_req, res) => {
  const products = await findAllProducts();
  res.json(products);
});
