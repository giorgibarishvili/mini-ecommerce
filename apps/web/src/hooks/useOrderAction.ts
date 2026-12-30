import { useMutation, useQueryClient } from "@tanstack/react-query";
import type Order from "../types/order";

// Pay or cancel the order, then load the new status and stock
function useOrderAction(id: string, action: (id: string) => Promise<Order>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => action(id),
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["orders", id] }),
        queryClient.invalidateQueries({ queryKey: ["products"] }),
      ]),
  });
}

export default useOrderAction;
