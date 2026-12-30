import type Product from "../types/product";
import request from "./request";

// Get all products for the catalog
function getProducts() {
  return request<Product[]>("/products");
}

export default getProducts;
