import useCartStore from "../store/cartStore";
import type Product from "../types/product";
import formatPrice from "../utils/formatPrice";

interface ProductCardProps {
  product: Product;
}
function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  const addItem = useCartStore((state) => state.addItem);
  const inCart = useCartStore(
    (state) =>
      state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );
  // Do not add more than we have in stock
  const canAdd = inCart < product.stock;
  return (
    <>
      <li className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h2 className="font-semibold">{product.name}</h2>
          <p className="text-sm text-gray-600">{product.description}</p>
          <div className="mt-auto flex items-center justify-between">
            <span className="font-bold">{formatPrice(product.priceCents)}</span>
            <span
              className={`text-sm ${isOutOfStock ? "text-red-600" : "text-gray-600"}`}
            >
              {isOutOfStock ? "Out of stock" : `${product.stock} in stock`}
            </span>
          </div>
            <button
              type="button"
              disabled={!canAdd}
              onClick={() => addItem(product.id)}
              className="cursor-pointer rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {inCart > 0 ? `Add to cart (${inCart})` : "Add to cart"}
            </button>
        </div>
      </li>
    </>
  );
}
export default ProductCard;
