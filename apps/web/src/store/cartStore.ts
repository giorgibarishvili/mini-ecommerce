import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clearCart: () => void;
}

// Cart is saved in the browser, so it stays after refresh
const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      // Add a new product or increase its quantity
      addItem: (productId) =>
        set((state) => {
          const exists = state.items.some(
            (item) => item.productId === productId,
          );
          if (!exists) {
            return { items: [...state.items, { productId, quantity: 1 }] };
          }
          return {
            items: state.items.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, quantity } : item,
          ),
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      clearCart: () => set({ items: [] }),
    }),
    { name: "cart" },
  ),
);

export default useCartStore;
