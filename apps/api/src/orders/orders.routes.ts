import { Router } from "express";
import { createOrderSchema, orderIdSchema } from "./orders.schema.js";
import {
  cancelOrder,
  createOrder,
  getOrder,
  payOrder,
} from "./orders.service.js";
import { HttpError } from "../errors/http-error.js";

export const ordersRouter = Router();

// Read order id from the url
function parseOrderId(value: string) {
  const result = orderIdSchema.safeParse(value);

  if (!result.success) {
    throw new HttpError(400, "Invalid order id");
  }

  return result.data;
}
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
  const order = await getOrder(parseOrderId(req.params.id));
  res.json(order);
});

ordersRouter.post("/:id/pay", async (req, res) => {
  const order = await payOrder(parseOrderId(req.params.id));
  res.json(order);
});

ordersRouter.post("/:id/cancel", async (req, res) => {
  const order = await cancelOrder(parseOrderId(req.params.id));
  res.json(order);
});
