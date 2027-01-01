import Navbar from "../layout/Navbar.jsx";
import PlaceholderNote from "../story/PlaceholderNote.jsx";
import CountUp from "./CountUp.jsx";
import useLocations from "../../hooks/useLocations.js";
import { platforms } from "../data/platformsData.js";
import { menuItems } from "../data/menuData.js";
import { franchiseIntro } from "../data/franchiseData.js";
import heroBackground from "../../assets/locationsection-homepage.webp";

// Full-screen opening: headline, pitch, call-to-action and a small "at a
// glance" card. The numbers are counted from data the site already has (its
// branch list, delivery partners and menu), so they stay in step with it.
export default function FranchiseHero() {
  const { locations } = useLocations();

  const stats = [
    { id: "branches", value: locations.length, label: "Branches" },
    { id: "partners", value: platforms.length, label: "Delivery partners" },
    { id: "menu", value: menuItems.length, label: "Menu items" },
  ].filter((stat) => stat.value > 0);

  return (
    <section
      id="franchise-hero"
      className="relative isolate z-20 flex min-h-[92svh] flex-col overflow-hidden bg-isla-black"
    >
      {/* Photo, shaded so the text always reads clearly */}
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="story-hero-zoom absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/65 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/60 lg:to-black/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-isla-black to-transparent" />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-1/3 -z-10 h-96 w-96 rounded-full bg-isla-gold/20 blur-3xl"
      />

      <Navbar />

      <div className="mx-auto flex w-full max-w-[160rem] flex-1 flex-col justify-end px-6 pb-14 pt-36 sm:px-10 lg:px-16 lg:pb-24 2xl:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p
              className="hero-fade-up flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold"
              style={{ animationDelay: "0.1s" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-isla-gold" />
              {franchiseIntro.eyebrow}
            </p>

            <h1
              className="hero-fade-up mt-5 font-sans font-extrabold leading-[1.02] tracking-tight text-white"
              style={{
                fontSize: "clamp(2.25rem, 4.4vw, 6rem)",
                animationDelay: "0.3s",
              }}
            >
              {franchiseIntro.title}
            </h1>

            <p
              className="hero-fade-up mt-6 max-w-xl font-sans text-base leading-relaxed text-white/75 sm:text-lg 2xl:mt-8 2xl:max-w-2xl 2xl:text-xl"
              style={{ animationDelay: "0.55s" }}
            >
              {franchiseIntro.text}
            </p>

            <div
              className="hero-fade-up mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
              style={{ animationDelay: "0.8s" }}
            >
              <a
                href="#inquiry"
                className="group inline-flex items-center gap-3 rounded-full bg-isla-gold px-8 py-4 font-sans text-xs font-bold tracking-[0.2em] text-isla-black transition-colors duration-200 hover:bg-white 2xl:px-10 2xl:py-5 2xl:text-sm"
              >
                {franchiseIntro.cta}
                <svg
                  width="16"
                  height="10"
                  viewBox="0 0 16 10"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path
                    d="M1 5H15M15 5L11 1M15 5L11 9"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a
                href="#how-it-works"
                className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white/80 underline decoration-white/30 underline-offset-8 transition-colors duration-200 hover:text-white hover:decoration-isla-gold 2xl:text-sm"
              >
                See how it works
              </a>
            </div>

            <div className="max-w-xl 2xl:max-w-2xl">
              <PlaceholderNote tone="dark">{franchiseIntro.note}</PlaceholderNote>
            </div>
          </div>

          {stats.length > 0 && (
            <div
              className="hero-fade-up lg:col-span-5 2xl:col-span-4 2xl:col-start-9"
              style={{ animationDelay: "1s" }}
            >
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8 2xl:p-10">
                <p className="font-sans text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/60">
                  Isla Del Café at a glance
                </p>
                <dl className="mt-6 grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.id}>
                      <dd
                        className="font-sans font-extrabold leading-none text-isla-gold"
                        style={{ fontSize: "clamp(2rem, 3.6vw, 4rem)" }}
                      >
                        <CountUp value={stat.value} />
                      </dd>
                      <dt className="mt-3 font-sans text-xs font-medium leading-snug text-white/70 2xl:text-sm">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
              <PlaceholderNote tone="dark">
                Counted from the site&apos;s own branch, delivery-partner and
                menu data. Owner to confirm the real totals.
              </PlaceholderNote>
            </div>
          )}
        </div>
      </div>

      <a
        href="#how-it-works"
        aria-label="Scroll to learn how the franchise works"
        className="hero-scroll-cue absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-white/60 transition-colors duration-200 hover:text-white lg:flex"
      >
        <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
          <path
            d="M1 1.5L8 8.5L15 1.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </section>
  );
}
