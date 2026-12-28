const SHIPPING_CENTS = 500;
const FREE_SHIPPING_FROM_CENTS = 5000;

export type PricedItem = {
  unitPriceCents: number;
  quantity: number;
};

// Calculate order totals in cents, shipping is free from $50
export function calculateTotals(items: PricedItem[]) {
  let subtotalCents = 0;

  for (const item of items) {
    subtotalCents += item.unitPriceCents * item.quantity;
  }

  const shippingCents =
    subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;
  const totalCents = subtotalCents + shippingCents;

  return { subtotalCents, shippingCents, totalCents };
}
