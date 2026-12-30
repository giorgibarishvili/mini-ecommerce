import type { CartItem } from "../store/cartStore";
import type Order from "../types/order";
import request from "./request";

// Send only IDs and quantities, the server sets the prices
export function createOrder(items: CartItem[]) {
  return request<Order>("/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });
}
export function getOrder(id: string) {
  return request<Order>(`/orders/${id}`);
}

export function payOrder(id: string) {
  return request<Order>(`/orders/${id}/pay`, { method: "POST" });
}

export function cancelOrder(id: string) {
  return request<Order>(`/orders/${id}/cancel`, { method: "POST" });
}
