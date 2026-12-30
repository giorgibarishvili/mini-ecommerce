import { useQuery } from "@tanstack/react-query";
import { getOrder } from "../api/orders";

// Load one order, show the error right away if it does not exist
function useOrder(id: string) {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => getOrder(id),
    retry: false,
  });
}

export default useOrder;
