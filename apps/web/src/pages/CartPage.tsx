import { Link } from "react-router";
import CartRow from "../components/CartRow";
import useProducts from "../hooks/useProducts";
import useCartStore from "../store/cartStore";
import calculateTotals from "../utils/calculateTotals";
import formatPrice from "../utils/formatPrice";
import usePlaceOrder from "../hooks/usePlaceOrder";
import Totals from "../components/Totals";

function CartPage() {
  const items = useCartStore((state) => state.items);
  const { data, isPending, error } = useProducts();
  const placeOrder = usePlaceOrder();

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
      <Totals
        subtotalCents={totals.subtotalCents}
        shippingCents={totals.shippingCents}
        totalCents={totals.totalCents}
      />
      <div className="mt-6 text-right">
        {placeOrder.error && (
          <p className="mb-2 text-red-600">{placeOrder.error.message}</p>
        )}
        <button
          type="button"
          disabled={placeOrder.isPending}
          onClick={() => placeOrder.mutate(items)}
          className="cursor-pointer rounded bg-gray-900 px-6 py-2 text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {placeOrder.isPending ? "Placing order..." : "Place order"}
        </button>
      </div>
    </>
  );
}

export default CartPage;
