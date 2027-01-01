import Reveal from "../story/Reveal.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import FranchiseHeading from "./FranchiseHeading.jsx";
import { franchiseBenefits } from "../data/franchiseData.js";
import featurePhoto from "../../assets/homepage.webp";

// Colour-blocked "bento" layout: one tall photo tile and three tiles in the
// brand's black, warm brown and white.
const TILE_STYLES = [
  "bg-isla-black text-white",
  "bg-menu-tile text-white",
  "bg-white text-isla-black sm:col-span-2",
];
// colour of the small tile number, chosen to stay readable on each background
const TILE_LABELS = ["text-isla-gold", "text-white/80", "text-isla-gold-deep"];

export default function FranchiseBenefits() {
  const [feature, ...others] = franchiseBenefits.items;

  return (
    <section className="overflow-hidden bg-isla-cream px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl 2xl:max-w-[88rem]">
        <Reveal>
          <FranchiseHeading
            eyebrow={franchiseBenefits.eyebrow}
            title={franchiseBenefits.title}
          />
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-5">
          {/* Feature tile with photo */}
          <Reveal className="lg:col-span-2">
            <article className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-isla-black p-8 text-white lg:h-full">
              <img
                src={featurePhoto}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
              <span className="relative font-sans text-xs font-semibold tracking-[0.3em] text-isla-gold">
                01
              </span>
              <h3 className="relative mt-3 font-sans text-2xl font-extrabold uppercase tracking-wide">
                {feature.title}
              </h3>
              <p className="relative mt-3 max-w-xs font-sans text-base leading-relaxed text-white/80">
                {feature.text}
              </p>
            </article>
          </Reveal>

          {/* Three colour-blocked tiles */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {others.map((item, index) => (
              <Reveal
                key={item.id}
                delay={(index + 1) * 120}
                className={`h-full ${index === 2 ? "sm:col-span-2" : ""}`}
              >
                <article
                  className={`group relative flex h-full min-h-[13rem] flex-col justify-between overflow-hidden rounded-3xl p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl sm:p-8 ${TILE_STYLES[index] ?? TILE_STYLES[2]}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-4 font-sans text-8xl font-extrabold leading-none opacity-10 transition-opacity duration-300 group-hover:opacity-20"
                  >
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <span
                    className={`relative font-sans text-xs font-semibold tracking-[0.3em] ${
                      TILE_LABELS[index] ?? TILE_LABELS[2]
                    }`}
                  >
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <div className="relative mt-10">
                    <h3 className="font-sans text-xl font-extrabold uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-md font-sans text-base leading-relaxed ${
                        index === 2 ? "text-isla-black/70" : "text-white/80"
                      }`}
                    >
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <PlaceholderNote>{franchiseBenefits.note}</PlaceholderNote>
      </div>
    </section>
  );
}
