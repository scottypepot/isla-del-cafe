import Reveal from "../story/Reveal.jsx";
import SectionHeading from "../story/SectionHeading.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseRequirements } from "../data/franchiseData.js";

export default function FranchiseRequirements() {
  // Items without a value only show while placeholder notes are on.
  const items = franchiseRequirements.items.filter(
    (item) => item.value || SHOW_PLACEHOLDER_NOTES,
  );
  if (items.length === 0) return null;

  return (
    <section className="overflow-hidden bg-isla-black px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
      <Reveal>
        <SectionHeading
          eyebrow={franchiseRequirements.eyebrow}
          title={franchiseRequirements.title}
          tone="dark"
        />
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal key={item.id} delay={index * 100} className="h-full">
            <div className="h-full border border-white/15 p-7 transition-colors duration-300 hover:border-isla-gold/70">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-isla-gold">
                {item.label}
              </p>
              <p
                className={`mt-4 font-sans text-xl font-extrabold ${
                  item.value ? "text-white" : "text-white/40"
                }`}
              >
                {item.value ?? "To be confirmed"}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto max-w-6xl">
        <PlaceholderNote tone="dark">{franchiseRequirements.note}</PlaceholderNote>
      </div>
    </section>
  );
}
