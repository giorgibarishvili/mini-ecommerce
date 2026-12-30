const SHIPPING_CENTS = 500;
const FREE_SHIPPING_FROM_CENTS = 5000;

interface PricedItem {
  priceCents: number;
  quantity: number;
}

// Only a preview, the server calculates the final price
function calculateTotals(items: PricedItem[]) {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0,
  );
  const shippingCents =
    subtotalCents >= FREE_SHIPPING_FROM_CENTS ? 0 : SHIPPING_CENTS;

  return {
    subtotalCents,
    shippingCents,
    totalCents: subtotalCents + shippingCents,
  };
}

export default calculateTotals;