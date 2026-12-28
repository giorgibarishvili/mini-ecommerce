import { z } from "zod";
// schema that rejects an empty cart, negative quantities, decimals and text
export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.int32().positive(),
        quantity: z.int32().positive().max(100),
      }),
    )
    .min(1),
});
// Order id from the url must be a positive number
export const orderIdSchema = z.coerce.number().pipe(z.int32().positive());
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
