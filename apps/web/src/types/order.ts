export interface OrderItem {
  productId: number;
  productName: string;
  unitPriceCents: number;
  quantity: number;
}

export default interface Order {
  id: number;
  status: "pending" | "paid" | "cancelled";
  subtotalCents: number;
  shippingCents: number;
  totalCents: number;
  items: OrderItem[];
}
