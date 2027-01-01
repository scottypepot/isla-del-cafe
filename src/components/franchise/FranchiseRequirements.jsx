import Reveal from "../story/Reveal.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import FranchiseHeading from "./FranchiseHeading.jsx";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseRequirements } from "../data/franchiseData.js";

export default function FranchiseRequirements() {
  // Items without a value only show while placeholder notes are on.
  const items = franchiseRequirements.items.filter(
    (item) => item.value || SHOW_PLACEHOLDER_NOTES,
  );
  if (items.length === 0) return null;

  return (
    <section className="relative -mt-10 overflow-hidden rounded-t-[2.5rem] bg-isla-black px-6 pb-36 pt-24 sm:px-10 sm:pb-40 sm:pt-32">
      {/* soft background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-isla-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-menu-tile/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl 2xl:max-w-[88rem]">
        <Reveal>
          <FranchiseHeading
            eyebrow={franchiseRequirements.eyebrow}
            title={franchiseRequirements.title}
            tone="dark"
          />
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 100} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-isla-gold/60 hover:bg-white/[0.07]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-isla-gold transition-transform duration-500 group-hover:scale-x-100"
                />
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-isla-gold">
                  {item.label}
                </p>
                <p
                  className={`mt-6 font-sans text-2xl font-extrabold leading-tight ${
                    item.value ? "text-white" : "text-white/35"
                  }`}
                >
                  {item.value ?? "To be confirmed"}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <PlaceholderNote tone="dark">{franchiseRequirements.note}</PlaceholderNote>
      </div>
    </section>
  );
}
