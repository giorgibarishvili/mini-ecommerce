import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { createOrder } from "../api/orders";
import useCartStore from "../store/cartStore";

// Create the order, then empty the cart and open the order page
function usePlaceOrder() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const clearCart = useCartStore((state) => state.clearCart);

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      navigate(`/orders/${order.id}`);
      clearCart();
    },
    // Stock may have changed, so load products again
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export default usePlaceOrder;
