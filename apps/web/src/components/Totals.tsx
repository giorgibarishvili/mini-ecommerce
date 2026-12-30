import formatPrice from "../utils/formatPrice";

interface TotalsProps {
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
}

// Used by the cart and the order page
function Totals({ subtotalCents, shippingCents, totalCents }: TotalsProps) {
  return (
    <dl className="mt-6 ml-auto max-w-xs space-y-2">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotalCents)}</dd>
      </div>
      <div className="flex justify-between">
        <dt>Shipping</dt>
        <dd>{shippingCents === 0 ? "Free" : formatPrice(shippingCents)}</dd>
      </div>
      <div className="flex justify-between border-t pt-2 font-bold">
        <dt>Total</dt>
        <dd>{formatPrice(totalCents)}</dd>
      </div>
    </dl>
  );
}

export default Totals;
