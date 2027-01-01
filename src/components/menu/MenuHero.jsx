import Navbar from "../layout/Navbar.jsx";
import menuHeroBg from "../../assets/menu-section-navbar.webp";

// Opening banner for the Menu page. Only sideways overflow is clipped (so the
// decorative glow can't cause horizontal scrolling); vertical overflow is left
// open on purpose, because the mobile navigation panel opens over the content
// below. The raised stacking level is for the same reason.
function MenuHero() {
  return (
    <section
      id="menu-hero"
      className="relative isolate z-20 flex w-full flex-col overflow-x-clip bg-isla-black"
      style={{ minHeight: "clamp(24rem, 52svh, 36rem)" }}
    >
      <img
        src={menuHeroBg}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_60%]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      <div
        aria-hidden="true"
        className="absolute -right-24 top-1/4 -z-10 h-80 w-80 rounded-full bg-isla-gold/15 blur-3xl"
      />

      <Navbar />

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-end px-6 pb-14 pt-36 text-center sm:px-10 sm:pb-16 2xl:max-w-[88rem]">
        <p
          className="hero-fade-up flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold"
          style={{ animationDelay: "0.1s" }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-isla-gold" />
          Isla Del Café
          <span aria-hidden="true" className="h-px w-8 bg-isla-gold" />
        </p>
        <h1
          className="hero-fade-up mt-5 font-sans font-extrabold uppercase leading-none tracking-tight text-white"
          style={{
            fontSize: "clamp(2.75rem, 7vw, 6rem)",
            animationDelay: "0.3s",
          }}
        >
          Our Menu
        </h1>
        <p
          className="hero-fade-up mt-5 max-w-xl font-sans text-base text-white/75 sm:text-lg"
          style={{ animationDelay: "0.55s" }}
        >
          Your New Iced Coffee Standard.
        </p>
      </div>
    </section>
  );
}

export default MenuHero;
