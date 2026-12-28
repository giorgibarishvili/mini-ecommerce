import { Router } from "express";
import { createOrderSchema, orderIdSchema } from "./orders.schema.js";
import { createOrder } from "./orders.service.js";
import { findOrderById } from "./orders.repository.js";
import { HttpError } from "../errors/http-error.js";

export const ordersRouter = Router();

ordersRouter.post("/", async (req, res) => {
  const result = createOrderSchema.safeParse(req.body); // check the data without throwing an error
  if (!result.success) {
    res
      .status(400)
      .json({ message: "Invalid order", issues: result.error?.issues });
    return;
  } else {
    const order = await createOrder(result.data);
    res.status(201).json(order);
  }
});
ordersRouter.get("/:id", async (req, res) => {
  const result = orderIdSchema.safeParse(req.params.id);

  if (!result.success) {
    throw new HttpError(400, `Invalid order id`);
  }

  const order = await findOrderById(result.data);

  if (!order) {
    throw new HttpError(404, `Order not found`);
  }

  res.json(order);
});
