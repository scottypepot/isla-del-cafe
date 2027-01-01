import { useState } from "react";
import useModalBehavior from "../../hooks/useModalBehavior.js";
import useOrder from "../../hooks/useOrder.js";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { CloseIcon } from "../ui/icons.jsx";

// A price is optional: it only shows once an item has one (number or text).
function formatPrice(price) {
  if (price === undefined || price === null || price === "") return null;
  return typeof price === "number"
    ? `₱${price.toLocaleString("en-PH")}`
    : String(price);
}

function MenuItemCard({
  name,
  image,
  variant,
  label,
  price,
  ingredients = [],
}) {
  const [isOpen, setIsOpen] = useState(false);
  const { openOrder } = useOrder();
  const isDrink = variant === "drink";
  const priceText = formatPrice(price);

  const close = () => setIsOpen(false);
  const panelRef = useModalBehavior(isOpen, close);

  const handleOrder = () => {
    close();
    openOrder();
  };

  return (
    <>
      <button
        type="button"
        data-menu-item
        onClick={() => setIsOpen(true)}
        className="group flex w-full flex-col text-left focus:outline-none"
      >
        <div
          className={`relative aspect-square w-full overflow-hidden rounded-3xl ring-2 ring-transparent transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:ring-isla-gold group-focus-visible:-translate-y-1 group-focus-visible:ring-isla-gold ${
            isDrink ? "bg-menu-tile" : "bg-isla-sand"
          }`}
        >
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <span
              className={`flex h-full items-center justify-center text-xs ${
                isDrink ? "text-white/70" : "text-neutral-400"
              }`}
            >
              Image
            </span>
          )}

          {/* "details" affordance: always visible so it works on touch screens */}
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-isla-black shadow-md transition-all duration-300 group-hover:bg-isla-gold group-focus-visible:bg-isla-gold"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1V11M1 6H11"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <p className="font-sans text-base font-bold leading-snug text-isla-black sm:text-lg">
            {name}
          </p>
          {priceText && (
            <span className="shrink-0 font-sans text-base font-bold text-isla-gold-deep">
              {priceText}
            </span>
          )}
        </div>
        <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-isla-black/45">
          {label}
        </p>
      </button>

      {isOpen && (
        <div
          className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} details`}
            ref={panelRef}
            tabIndex={-1}
            className="modal-panel-in relative flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl bg-isla-cream outline-none"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className={`relative flex shrink-0 items-center justify-center px-6 py-8 ${
                image ? "" : "min-h-32"
              } ${isDrink ? "bg-menu-tile" : "bg-isla-sand"}`}
            >
              {image && (
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="h-48 w-48 rounded-2xl object-cover shadow-xl ring-1 ring-white/20 sm:h-56 sm:w-56"
                />
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-black/60"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-7">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold-deep">
                {label}
              </p>
              <div className="mt-2 flex items-start justify-between gap-4">
                <h3 className="font-sans text-2xl font-extrabold uppercase leading-tight text-isla-black">
                  {name}
                </h3>
                {priceText && (
                  <span className="shrink-0 font-sans text-xl font-bold text-isla-gold-deep">
                    {priceText}
                  </span>
                )}
              </div>

              <p className="mt-6 font-sans text-xs font-bold uppercase tracking-[0.15em] text-isla-black/50">
                Ingredients
              </p>
              {ingredients.length > 0 ? (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {ingredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="rounded-full border border-isla-black/15 bg-white px-3 py-1.5 font-sans text-xs text-isla-black"
                    >
                      {ingredient}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 font-sans text-sm text-isla-black/50">
                  Ingredient list coming soon.
                </p>
              )}
              <p className="mt-4 font-sans text-xs leading-relaxed text-isla-black/50">
                Ingredients are a guide only. Please ask our staff about
                allergens.
              </p>
              <PlaceholderNote>
                Ingredient lists are a first draft written from each item&apos;s
                name. Owner to confirm every list, especially for allergens.
              </PlaceholderNote>

              <button
                type="button"
                onClick={handleOrder}
                className="mt-6 w-full rounded-full bg-isla-black px-8 py-4 font-sans text-xs font-bold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-isla-gold hover:text-isla-black"
              >
                ORDER DELIVERY
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MenuItemCard;
