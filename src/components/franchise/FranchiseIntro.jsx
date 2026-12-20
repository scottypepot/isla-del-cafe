import Reveal from "../story/Reveal.jsx";
import SectionHeading from "../story/SectionHeading.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import { franchiseIntro } from "../data/franchiseData.js";

export default function FranchiseIntro() {
  return (
    <section className="overflow-hidden bg-isla-cream px-6 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionHeading
            eyebrow={franchiseIntro.eyebrow}
            title={franchiseIntro.title}
          />
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-isla-black/70 sm:text-lg">
            {franchiseIntro.text}
          </p>
          <a
            href="#inquiry"
            className="mt-8 inline-block border border-isla-black bg-isla-black px-10 py-4 font-sans text-xs font-semibold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-transparent hover:text-isla-black"
          >
            {franchiseIntro.cta}
          </a>
          <div className="text-left">
            <PlaceholderNote>{franchiseIntro.note}</PlaceholderNote>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
