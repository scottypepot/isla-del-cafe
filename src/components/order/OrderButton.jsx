import useOrder from "../../hooks/useOrder.js";

// "Order Now" button that opens the Order Now dialog.
//   variant="nav"  — white outline, for dark backgrounds (navbar, dark bands)
//   variant="dark" — solid black, for light backgrounds
//   variant="gold" — solid gold, for dark backgrounds where it should stand out
export default function OrderButton({
  variant = "dark",
  className = "",
  onClick,
  children = "ORDER NOW",
}) {
  const { openOrder } = useOrder();

  const variantClasses =
    variant === "nav"
      ? "border-white text-white hover:bg-white hover:text-isla-black"
      : variant === "gold"
        ? "border-isla-gold bg-isla-gold font-bold text-isla-black hover:border-white hover:bg-white"
        : "border-isla-black bg-isla-black text-white hover:bg-transparent hover:text-isla-black";

  return (
    <button
      type="button"
      onClick={(event) => {
        onClick?.(event);
        openOrder();
      }}
      className={`border px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.2em] transition-colors duration-200 ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
