import { useContext } from "react";
import { OrderContext } from "../components/order/OrderContext.js";

// Returns { openOrder, closeOrder } for the Order Now dialog.
export default function useOrder() {
  return useContext(OrderContext);
}
