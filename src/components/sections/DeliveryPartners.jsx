import useOrder from "../../hooks/useOrder.js";
import { platforms } from "../data/platformsData.js";

export default function DeliveryPartners() {
  const { openOrder } = useOrder();

  return (
    <section className="bg-white px-6 py-20 text-center sm:px-10 sm:py-24 lg:px-16">
      <h2 className="font-sans text-2xl font-extrabold tracking-tight text-isla-black sm:text-3xl md:text-4xl">
        Your Favorites, Just a Tap Away
      </h2>

      <div className="mt-14 flex flex-col items-center justify-center gap-12 sm:flex-row sm:gap-28 lg:gap-36">
        {platforms.map((platform) => (
          <button
            key={platform.id}
            type="button"
            onClick={openOrder}
            aria-label={`Order with ${platform.label}: choose your branch`}
            className="inline-flex items-center justify-center transition-transform duration-200 hover:scale-105"
          >
            <img
              src={platform.logo}
              alt={platform.label}
              loading="lazy"
              decoding="async"
              className="w-auto object-contain"
              style={{ height: "clamp(90px, 11vw, 160px)" }}
            />
          </button>
        ))}
      </div>

      <p className="mt-10 font-sans text-sm text-isla-black/60 sm:text-base">
        Choose your branch, then order with GrabFood or foodpanda.
      </p>
    </section>
  );
}
