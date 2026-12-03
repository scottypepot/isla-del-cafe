import Reveal from "../story/Reveal.jsx";
import SectionHeading from "../story/SectionHeading.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseFaqs } from "../data/franchiseData.js";

function Chevron() {
  return (
    <svg
      width="14"
      height="9"
      viewBox="0 0 12 8"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 group-open:rotate-180"
    >
      <path
        d="M1 1.5L6 6.5L11 1.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FranchiseFaq() {
  // Unanswered questions only show while placeholder notes are on.
  const items = franchiseFaqs.items.filter(
    (item) => item.answer || SHOW_PLACEHOLDER_NOTES,
  );
  if (items.length === 0) return null;

  return (
    <section className="overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-24">
      <Reveal>
        <SectionHeading
          eyebrow={franchiseFaqs.eyebrow}
          title={franchiseFaqs.title}
        />
      </Reveal>

      <Reveal delay={120} className="mx-auto mt-12 max-w-3xl">
        <div className="border-t border-isla-black/15">
          {items.map((item) => (
            <details
              key={item.id}
              className="group border-b border-isla-black/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-sans text-base font-bold text-isla-black marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
                <Chevron />
              </summary>
              <p
                className={`pb-5 font-sans text-sm leading-relaxed ${
                  item.answer
                    ? "text-isla-black/70"
                    : "text-isla-black/40 italic"
                }`}
              >
                {item.answer ?? "Answer to be provided by the owner."}
              </p>
            </details>
          ))}
        </div>
        <PlaceholderNote>{franchiseFaqs.note}</PlaceholderNote>
      </Reveal>
    </section>
  );
}
