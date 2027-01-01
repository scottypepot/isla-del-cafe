import { useEffect, useRef } from "react";

// Sticky row of category chips (replaces the old "Filter" button + dialog).
// On a phone the row scrolls sideways and keeps the chosen chip in view.
export default function MenuCategoryBar({ chips, selectedId, onSelect }) {
  const chipRefs = useRef({});

  useEffect(() => {
    chipRefs.current[selectedId]?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: "smooth",
    });
  }, [selectedId]);

  return (
    <div className="sticky top-0 z-10 border-b border-isla-black/10 bg-isla-cream/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 sm:px-10 2xl:max-w-[88rem]">
        <div
          role="group"
          aria-label="Menu categories"
          className="flex gap-2.5 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {chips.map((chip) => {
            const isActive = chip.id === selectedId;

            return (
              <button
                key={chip.id}
                ref={(node) => {
                  chipRefs.current[chip.id] = node;
                }}
                type="button"
                aria-pressed={isActive}
                data-menu-chip={chip.id}
                onClick={() => onSelect(chip.id)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 font-sans text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "border-isla-black bg-isla-black text-white"
                    : "border-isla-black/15 bg-white text-isla-black hover:border-isla-black"
                }`}
              >
                {chip.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${
                    isActive ? "bg-white/15 text-white" : "bg-isla-black/5 text-isla-black/60"
                  }`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
