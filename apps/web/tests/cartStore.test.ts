import { beforeEach, expect, test } from "vitest";
import useCartStore from "../src/store/cartStore";

// Start every test with an empty cart
beforeEach(() => {
  useCartStore.setState({ items: [] });
});

test("adding the same product twice increases its quantity", () => {
  const { addItem } = useCartStore.getState();

  addItem(1);
  addItem(1);
  addItem(2);

  expect(useCartStore.getState().items).toEqual([
    { productId: 1, quantity: 2 },
    { productId: 2, quantity: 1 },
  ]);
});

test("changes the quantity of one product only", () => {
  const { addItem, setQuantity } = useCartStore.getState();

  addItem(1);
  addItem(2);
  setQuantity(1, 5);

  expect(useCartStore.getState().items).toEqual([
    { productId: 1, quantity: 5 },
    { productId: 2, quantity: 1 },
  ]);
});

test("removes one product and keeps the others", () => {
  const { addItem, removeItem } = useCartStore.getState();

  addItem(1);
  addItem(2);
  removeItem(1);

  expect(useCartStore.getState().items).toEqual([
    { productId: 2, quantity: 1 },
  ]);
});

test("clears the cart", () => {
  const { addItem, clearCart } = useCartStore.getState();

  addItem(1);
  clearCart();

  expect(useCartStore.getState().items).toEqual([]);
});
