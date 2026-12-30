import type Product from "../types/product";
import formatPrice from "../utils/formatPrice";

interface ProductCardProps {
  product: Product;
}
function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;
  return (
    <>
      <li className="flex flex-col overflow-hidden rounded-lg border border-gray-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-48 w-full object-cover"
        />
        <div className="flex flex-col gap-2 p-4">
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
        </div>
      </li>
    </>
  );
}
export default ProductCard;
