import { Router } from "express";
import { createOrderSchema } from "./orders.schema.js";

export const ordersRouter = Router();

ordersRouter.post("/", async (req, res) => {
  const result = createOrderSchema.safeParse(req.body); // check the data without throwing an error
  if (!result.success) {
    res
      .status(400)
      .json({ message: "Invalid order", issues: result.error?.issues });
    return;
  } else {
    res.status(201).json(result.data);
  }
});
