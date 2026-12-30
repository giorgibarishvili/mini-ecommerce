import useCartStore from "../store/cartStore";
import type Product from "../types/product";
import formatPrice from "../utils/formatPrice";

interface CartRowProps {
  product: Product;
  quantity: number;
}

function CartRow({ product, quantity }: CartRowProps) {
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="flex flex-wrap items-center gap-4 border-b border-gray-200 py-4">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-16 w-16 rounded object-cover"
      />
      <div className="flex-1">
        <h2 className="font-semibold">{product.name}</h2>
        <p className="text-sm text-gray-600">
          {formatPrice(product.priceCents)}
        </p>
        {quantity > product.stock && (
          <p className="text-sm text-red-600">
            Only {product.stock} left in stock
          </p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label={`Decrease ${product.name} quantity`}
          disabled={quantity <= 1}
          onClick={() => setQuantity(product.id, quantity - 1)}
          className="h-8 w-8 cursor-pointer rounded border disabled:cursor-not-allowed disabled:opacity-30"
        >
          -
        </button>
        <span>{quantity}</span>
        <button
          type="button"
          aria-label={`Increase ${product.name} quantity`}
          disabled={quantity >= product.stock}
          onClick={() => setQuantity(product.id, quantity + 1)}
          className="h-8 w-8 cursor-pointer rounded border disabled:cursor-not-allowed disabled:opacity-30"
        >
          +
        </button>
      </div>
      <span className="w-24 text-right font-bold">
        {formatPrice(product.priceCents * quantity)}
      </span>
      <button
        type="button"
        onClick={() => removeItem(product.id)}
        className="cursor-pointer text-sm text-red-600 hover:underline"
      >
        Remove
      </button>
    </li>
  );
}

export default CartRow;
