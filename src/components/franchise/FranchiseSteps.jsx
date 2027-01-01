import Reveal from "../story/Reveal.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import FranchiseHeading from "./FranchiseHeading.jsx";
import useReveal from "../../hooks/useReveal.js";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseSteps } from "../data/franchiseData.js";

export default function FranchiseSteps() {
  const [listRef, isVisible] = useReveal({ threshold: 0.25 });

  // Steps the owner hasn't described yet only appear while placeholder notes
  // are on; once they're off, only finished steps are shown.
  const steps = franchiseSteps.items.filter(
    (step) => step.text || SHOW_PLACEHOLDER_NOTES,
  );

  return (
    <section
      id="how-it-works"
      className="overflow-hidden bg-white px-6 pb-36 pt-24 sm:px-10 sm:pb-40 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl 2xl:max-w-[88rem]">
        <Reveal>
          <FranchiseHeading
            eyebrow={franchiseSteps.eyebrow}
            title={franchiseSteps.title}
          />
        </Reveal>

        <ol
          ref={listRef}
          className="relative mt-16 grid gap-12 lg:grid-cols-4 lg:gap-8"
        >
          {/* Progress line that draws itself as the list scrolls into view */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-6 hidden h-px bg-isla-black/10 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 top-6 hidden h-px bg-isla-gold transition-[width] duration-[1600ms] ease-out motion-reduce:transition-none lg:block"
            style={{ width: isVisible ? "100%" : "0%" }}
          />
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-px bg-isla-black/10 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-6 top-6 w-px bg-isla-gold transition-[height] duration-[1600ms] ease-out motion-reduce:transition-none lg:hidden"
            style={{ height: isVisible ? "calc(100% - 3rem)" : "0%" }}
          />

          {steps.map((step, index) => (
            <li
              key={step.id}
              className={`group relative pl-20 transition-all duration-700 ease-out motion-reduce:transition-none lg:pl-0 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 180}ms` }}
            >
              <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-isla-black bg-white font-sans text-lg font-extrabold text-isla-black transition-colors duration-300 group-hover:bg-isla-black group-hover:text-isla-gold lg:static">
                {index + 1}
              </span>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold-deep lg:mt-8">
                Step {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-sans text-xl font-extrabold uppercase tracking-wide text-isla-black">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-isla-black/65">
                {step.text ?? "Details for this step will be added by the owner."}
              </p>
            </li>
          ))}
        </ol>

        <PlaceholderNote>{franchiseSteps.note}</PlaceholderNote>
      </div>
    </section>
  );
}
