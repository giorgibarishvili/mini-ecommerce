import { expect, test } from "vitest";
import { calculateTotals } from "../src/orders/orders.pricing.js";

test("adds up several items and charges shipping", () => {
  const totals = calculateTotals([
    { unitPriceCents: 1500, quantity: 2 },
    { unitPriceCents: 500, quantity: 1 },
  ]);

  expect(totals).toEqual({
    subtotalCents: 3500,
    shippingCents: 500,
    totalCents: 4000,
  });
});

test("charges shipping just below the free shipping limit", () => {
  const totals = calculateTotals([{ unitPriceCents: 4999, quantity: 1 }]);

  expect(totals).toEqual({
    subtotalCents: 4999,
    shippingCents: 500,
    totalCents: 5499,
  });
});

test("ships for free at exactly the limit", () => {
  const totals = calculateTotals([{ unitPriceCents: 5000, quantity: 1 }]);

  expect(totals).toEqual({
    subtotalCents: 5000,
    shippingCents: 0,
    totalCents: 5000,
  });
});
