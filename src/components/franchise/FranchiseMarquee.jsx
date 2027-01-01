import { drinkTags } from "../data/menuData.js";

// Slow-moving brand strip under the hero: the tagline plus the three drink
// families from the menu. Purely decorative, so it is hidden from screen
// readers, and it stands still for visitors who prefer reduced motion.
const ITEMS = ["Your New Iced Coffee Standard", ...drinkTags.map((tag) => tag.label)];

export default function FranchiseMarquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-y border-white/10 bg-isla-black py-5"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {[...ITEMS, ...ITEMS].map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap font-sans text-sm font-semibold uppercase tracking-[0.3em] text-white/65 sm:text-base"
              >
                <span className="px-8">{item}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-isla-gold" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
