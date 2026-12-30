import { Link, useParams } from "react-router";
import { cancelOrder, payOrder } from "../api/orders";
import Totals from "../components/Totals";
import useOrder from "../hooks/useOrder";
import useOrderAction from "../hooks/useOrderAction";
import formatPrice from "../utils/formatPrice";

function OrderPage() {
  const { id = "" } = useParams();
  const { data: order, isPending, error } = useOrder(id);
  const pay = useOrderAction(id, payOrder);
  const cancel = useOrderAction(id, cancelOrder);

  const statusStyles = {
    pending: "bg-amber-100 text-amber-800",
    paid: "bg-green-100 text-green-800",
    cancelled: "bg-gray-200 text-gray-700",
  };

  if (isPending) return <p>Loading order...</p>;
  if (error) return <p>Could not load order: {error.message}</p>;

  const isUpdating = pay.isPending || cancel.isPending;
  const actionError = pay.error ?? cancel.error;

  return (
    <>
      <h1 className="text-2xl font-bold">Order #{order.id}</h1>
      <p className="mt-2">
        Status:{" "}
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${statusStyles[order.status]}`}
        >
          {order.status}
        </span>
      </p>
      <ul className="mt-4">
        {order.items.map((item) => (
          <li
            key={item.productId}
            className="flex justify-between border-b border-gray-200 py-4"
          >
            <span>
              {item.productName} × {item.quantity}
            </span>
            <span className="font-bold">
              {formatPrice(item.unitPriceCents * item.quantity)}
            </span>
          </li>
        ))}
      </ul>
      <Totals
        subtotalCents={order.subtotalCents}
        shippingCents={order.shippingCents}
        totalCents={order.totalCents}
      />
      {actionError && (
        <p className="mt-4 text-right text-red-600">{actionError.message}</p>
      )}
      {/* Only pending orders can be paid or cancelled */}
      {order.status === "pending" && (
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => cancel.mutate()}
            className="cursor-pointer rounded border px-6 py-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancel order
          </button>
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => pay.mutate()}
            className="cursor-pointer rounded bg-gray-900 px-6 py-2 text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Pay
          </button>
        </div>
      )}
      <Link to="/" className="mt-6 inline-block underline">
        Back to products
      </Link>
    </>
  );
}

export default OrderPage;
