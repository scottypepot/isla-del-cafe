import Reveal from "../story/Reveal.jsx";
import SectionHeading from "../story/SectionHeading.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { SHOW_PLACEHOLDER_NOTES } from "../data/storyData.js";
import { franchiseSteps } from "../data/franchiseData.js";

export default function FranchiseSteps() {
  // Steps the owner hasn't described yet only appear while placeholder notes
  // are on; once they're off, only finished steps are shown.
  const steps = franchiseSteps.items.filter(
    (step) => step.text || SHOW_PLACEHOLDER_NOTES,
  );

  return (
    <section className="overflow-hidden bg-isla-cream px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
      <Reveal>
        <SectionHeading
          eyebrow={franchiseSteps.eyebrow}
          title={franchiseSteps.title}
        />
      </Reveal>

      <ol className="mx-auto mt-14 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.id} delay={index * 100}>
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-isla-black bg-white font-sans text-lg font-extrabold text-isla-black">
                {index + 1}
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-isla-black/15 lg:block"
              />
            </div>
            <h3 className="mt-5 font-sans text-lg font-extrabold uppercase tracking-wide text-isla-black">
              {step.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-isla-black/70">
              {step.text ?? "Details for this step will be added by the owner."}
            </p>
          </Reveal>
        ))}
      </ol>

      <div className="mx-auto max-w-6xl">
        <PlaceholderNote>{franchiseSteps.note}</PlaceholderNote>
      </div>
    </section>
  );
}
