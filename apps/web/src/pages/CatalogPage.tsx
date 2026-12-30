import { useQuery } from "@tanstack/react-query";
import getProducts from "../api/products";
import ProductCard from "../components/ProductCard";
function CatalogPage() {
  const { data, isPending, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  if (isPending) return <p>Loading products...</p>;
  if (error) return <p>Coult not load products: {error.message}</p>;
  return (
    <>
      <h1 className="text-2xl font-bold">Products</h1>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}
export default CatalogPage;
