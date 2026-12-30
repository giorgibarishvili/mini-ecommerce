import { useQuery } from "@tanstack/react-query";
import getProducts from "../api/products";

// Load products used by the catalog and the cart
function useProducts() {
  return useQuery({ queryKey: ["products"], queryFn: getProducts });
}

export default useProducts;
