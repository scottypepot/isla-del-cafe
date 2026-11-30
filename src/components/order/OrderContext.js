import { createContext } from "react";

// Lets any component (navbar, menu page, homepage) open the Order Now dialog
// without owning its state. Provided by OrderProvider, read via useOrder().
export const OrderContext = createContext({
  openOrder: () => {},
  closeOrder: () => {},
});
