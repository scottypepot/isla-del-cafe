import { useState } from "react";
import Reveal from "../story/Reveal.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import FranchiseHeading from "./FranchiseHeading.jsx";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseFaqs } from "../data/franchiseData.js";

export default function FranchiseFaq() {
  const [openId, setOpenId] = useState(null);

  // Unanswered questions only show while placeholder notes are on.
  const items = franchiseFaqs.items.filter(
    (item) => item.answer || SHOW_PLACEHOLDER_NOTES,
  );
  if (items.length === 0) return null;

  return (
    <section className="relative -mt-10 overflow-hidden rounded-t-[2.5rem] bg-white px-6 pb-36 pt-24 sm:px-10 sm:pb-40 sm:pt-32">
      <div className="mx-auto grid max-w-6xl 2xl:max-w-[88rem] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <FranchiseHeading
                eyebrow={franchiseFaqs.eyebrow}
                title={franchiseFaqs.title}
              />
              <p className="mt-6 font-sans text-base leading-relaxed text-isla-black/60">
                Can&apos;t find what you&apos;re looking for? Send us an inquiry
                and ask us directly.
              </p>
              <a
                href="#inquiry"
                className="mt-6 inline-flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.2em] text-isla-black underline decoration-isla-gold decoration-2 underline-offset-8 transition-colors duration-200 hover:text-isla-gold"
              >
                Send an inquiry
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal delay={120} className="lg:col-span-8">
          <div className="divide-y divide-isla-black/10 border-y border-isla-black/10">
            {items.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-${item.id}-button`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-${item.id}-panel`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={`font-sans text-lg font-bold transition-colors duration-200 sm:text-xl ${
                          isOpen
                            ? "text-isla-black"
                            : "text-isla-black/80 group-hover:text-isla-black"
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-isla-gold bg-isla-gold text-isla-black"
                            : "border-isla-black/20 text-isla-black group-hover:border-isla-black"
                        }`}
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
                    </button>
                  </h3>
                  <div
                    id={`faq-${item.id}-panel`}
                    role="region"
                    aria-labelledby={`faq-${item.id}-button`}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={`pb-6 pr-12 font-sans text-base leading-relaxed ${
                          item.answer
                            ? "text-isla-black/65"
                            : "italic text-isla-black/40"
                        }`}
                      >
                        {item.answer ?? "Answer to be provided by the owner."}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <PlaceholderNote>{franchiseFaqs.note}</PlaceholderNote>
        </Reveal>
      </div>
    </section>
  );
}
