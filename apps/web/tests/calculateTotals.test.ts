import { expect, test } from "vitest";
import calculateTotals from "../src/utils/calculateTotals";

test("adds shipping when subtotal is below $50", () => {
  const totals = calculateTotals([
    { priceCents: 1400, quantity: 1 },
    { priceCents: 1799, quantity: 2 },
  ]);

  expect(totals).toEqual({
    subtotalCents: 4998,
    shippingCents: 500,
    totalCents: 5498,
  });
});

test("shipping is free from $50", () => {
  const totals = calculateTotals([{ priceCents: 2500, quantity: 2 }]);

  expect(totals).toEqual({
    subtotalCents: 5000,
    shippingCents: 0,
    totalCents: 5000,
  });
});