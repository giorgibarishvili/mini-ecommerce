import type Product from "../types/product";
import request from "./request";

function getProducts() {
  return request<Product[]>("/products");
}

export default getProducts;
