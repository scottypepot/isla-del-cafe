import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../layout/Footer.jsx";
import MenuHero from "../menu/MenuHero.jsx";
import MenuCategoryBar from "../menu/MenuCategoryBar.jsx";
import MenuSection from "../menu/MenuSection.jsx";
import OrderButton from "../order/OrderButton.jsx";
import Reveal from "../story/Reveal.jsx";
import { categories, drinkTags, menuItems } from "../data/menuData.js";

// Drinks that don't belong to one of the Favorites families (espresso, matcha,
// milk) are grouped here instead of being hidden. Rename freely.
const MORE_DRINKS_LABEL = "More Drinks";

const categoryLabel = (id) => categories.find((c) => c.id === id)?.label;

// The menu, grouped. Empty groups are dropped automatically.
const SECTIONS = [
  ...drinkTags.map((tag) => ({
    id: tag.id,
    eyebrow: categoryLabel("drinks"),
    title: tag.label,
    items: menuItems.filter(
      (item) => item.category === "drinks" && item.tag === tag.id,
    ),
  })),
  {
    id: "more-drinks",
    eyebrow: categoryLabel("drinks"),
    title: MORE_DRINKS_LABEL,
    items: menuItems.filter((item) => item.category === "drinks" && !item.tag),
  },
  {
    id: "snacks",
    eyebrow: null,
    title: categoryLabel("snacks"),
    items: menuItems.filter((item) => item.category === "snacks"),
  },
  {
    id: "others",
    eyebrow: null,
    title: categoryLabel("others"),
    items: menuItems.filter((item) => item.category === "others"),
  },
].filter((section) => section.items.length > 0);

const CHIPS = [
  { id: "all", label: "All", count: menuItems.length },
  ...SECTIONS.map((section) => ({
    id: section.id,
    label: section.title,
    count: section.items.length,
  })),
];

// ?tag=espresso|matcha|milk (used by the homepage Favorites cards) opens the
// menu already filtered to that family.
const idFromParam = (tagParam) =>
  SECTIONS.some((section) => section.id === tagParam) ? tagParam : "all";

function Menu() {
  const [searchParams] = useSearchParams();
  const tagParam = searchParams.get("tag");

  const [selectedId, setSelectedId] = useState(idFromParam(tagParam));

  // Re-sync when the URL's ?tag= changes (e.g. clicking a different
  // Favorites card while already on the Menu page).
  useEffect(() => {
    setSelectedId(idFromParam(tagParam));
  }, [tagParam]);

  const visibleSections =
    selectedId === "all"
      ? SECTIONS
      : SECTIONS.filter((section) => section.id === selectedId);
  const visibleCount = visibleSections.reduce(
    (total, section) => total + section.items.length,
    0,
  );

  return (
    <>
      <MenuHero />
      <MenuCategoryBar
        chips={CHIPS}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />

      <main className="bg-isla-cream">
        <div className="mx-auto max-w-6xl space-y-16 px-6 py-16 sm:px-10 md:space-y-20 md:py-24 2xl:max-w-[88rem]">
          <p className="sr-only" aria-live="polite">
            Showing {visibleCount} menu {visibleCount === 1 ? "item" : "items"}
          </p>

          {visibleSections.map((section) => (
            <MenuSection key={section.id} {...section} />
          ))}
        </div>

        <section className="px-6 pb-24 sm:px-10 sm:pb-32">
          <Reveal className="mx-auto max-w-6xl 2xl:max-w-[88rem]">
            <div className="relative isolate overflow-hidden rounded-3xl bg-isla-black px-8 py-14 text-center sm:px-16 sm:py-20">
              {/* soft glows instead of a photo: no extra download */}
              <div
                aria-hidden="true"
                className="absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full bg-isla-gold/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-32 -right-16 -z-10 h-96 w-96 rounded-full bg-menu-tile/40 blur-3xl"
              />
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold">
                Delivery
              </p>
              <h2
                className="mt-4 font-sans font-extrabold leading-tight tracking-tight text-white"
                style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)" }}
              >
                Craving something from the menu?
              </h2>
              <p className="mx-auto mt-4 max-w-xl font-sans text-base text-white/70 sm:text-lg">
                Order delivery from your nearest Isla on GrabFood or foodpanda.
              </p>
              <OrderButton variant="gold" className="mt-8 rounded-full px-10 py-4" />
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Menu;
