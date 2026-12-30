import { Link } from "react-router";
import CartRow from "../components/CartRow";
import useProducts from "../hooks/useProducts";
import useCartStore from "../store/cartStore";
import calculateTotals from "../utils/calculateTotals";
import formatPrice from "../utils/formatPrice";

function CartPage() {
  const items = useCartStore((state) => state.items);
  const { data, isPending, error } = useProducts();

  if (isPending) return <p>Loading cart...</p>;
  if (error) return <p>Could not load cart: {error.message}</p>;

  // Match each cart item with its product
  const rows = items.flatMap((item) => {
    const product = data.find((product) => product.id === item.productId);
    return product ? [{ product, quantity: item.quantity }] : [];
  });

  if (rows.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-bold">Cart</h1>
        <p className="mt-4">Your cart is empty.</p>
        <Link to="/" className="mt-2 inline-block underline">
          Back to products
        </Link>
      </>
    );
  }

  const totals = calculateTotals(
    rows.map((row) => ({
      priceCents: row.product.priceCents,
      quantity: row.quantity,
    })),
  );

  return (
    <>
      <h1 className="text-2xl font-bold">Cart</h1>
      <ul className="mt-4">
        {rows.map((row) => (
          <CartRow
            key={row.product.id}
            product={row.product}
            quantity={row.quantity}
          />
        ))}
      </ul>
      <dl className="mt-6 ml-auto max-w-xs space-y-2">
        <div className="flex justify-between">
          <dt>Subtotal</dt>
          <dd>{formatPrice(totals.subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt>Shipping</dt>
          <dd>
            {totals.shippingCents === 0
              ? "Free"
              : formatPrice(totals.shippingCents)}
          </dd>
        </div>
        <div className="flex justify-between border-t pt-2 font-bold">
          <dt>Total</dt>
          <dd>{formatPrice(totals.totalCents)}</dd>
        </div>
      </dl>
    </>
  );
}

export default CartPage;
