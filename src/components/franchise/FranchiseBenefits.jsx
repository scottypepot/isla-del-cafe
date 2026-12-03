import Reveal from "../story/Reveal.jsx";
import SectionHeading from "../story/SectionHeading.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { CheckIcon } from "../ui/icons.jsx";
import { franchiseBenefits } from "../data/franchiseData.js";

export default function FranchiseBenefits() {
  return (
    <section className="overflow-hidden bg-white px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
      <Reveal>
        <SectionHeading
          eyebrow={franchiseBenefits.eyebrow}
          title={franchiseBenefits.title}
        />
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {franchiseBenefits.items.map((item, index) => (
          <Reveal key={item.id} delay={index * 100} className="h-full">
            <article className="flex h-full flex-col border border-isla-black/10 p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-isla-gold">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-isla-gold text-isla-black">
                <CheckIcon />
              </span>
              <h3 className="mt-5 font-sans text-lg font-extrabold uppercase tracking-wide text-isla-black">
                {item.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-isla-black/70">
                {item.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mx-auto max-w-6xl">
        <PlaceholderNote>{franchiseBenefits.note}</PlaceholderNote>
      </div>
    </section>
  );
}
