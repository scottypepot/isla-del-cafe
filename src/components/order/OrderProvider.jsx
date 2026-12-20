import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { OrderContext } from "./OrderContext.js";
import OrderDialog from "./OrderDialog.jsx";

// Holds the open/closed state of the Order Now dialog and renders it once for
// the whole site, so every "Order Now" button opens the same dialog.
export default function OrderProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const openOrder = useCallback(() => setIsOpen(true), []);
  const closeOrder = useCallback(() => setIsOpen(false), []);

  // Close the dialog if the page changes underneath it (e.g. browser Back).
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const value = useMemo(
    () => ({ openOrder, closeOrder }),
    [openOrder, closeOrder],
  );

  return (
    <OrderContext.Provider value={value}>
      {children}
      {isOpen && <OrderDialog onClose={closeOrder} />}
    </OrderContext.Provider>
  );
}
