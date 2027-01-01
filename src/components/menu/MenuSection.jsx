import Reveal from "../story/Reveal.jsx";
import MenuItemCard from "./MenuItemCard.jsx";

// One titled group of menu items (e.g. "Espresso Based") and its grid.
export default function MenuSection({ id, eyebrow, title, items }) {
  return (
    <section aria-labelledby={`menu-section-${id}`} className="scroll-mt-24">
      <Reveal>
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-isla-black/10 pb-5">
          <div>
            {eyebrow && (
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold-deep">
                {eyebrow}
              </p>
            )}
            <h2
              id={`menu-section-${id}`}
              className="mt-1 font-sans font-extrabold tracking-tight text-isla-black"
              style={{ fontSize: "clamp(1.6rem, 3.2vw, 2.5rem)" }}
            >
              {title}
            </h2>
          </div>
          <p className="shrink-0 font-sans text-sm text-isla-black/50">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-4 lg:gap-x-8">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={Math.min(index, 3) * 80}>
            <MenuItemCard
              name={item.name}
              image={item.image}
              ingredients={item.ingredients}
              price={item.price}
              label={title}
              variant={item.category === "snacks" ? "snack" : "drink"}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
