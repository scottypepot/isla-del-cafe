import { useEffect, useState } from "react";

// Floating "Start your inquiry" button. It appears once the visitor has
// scrolled past the opening screen and disappears again when the inquiry form
// itself is on screen, so it only shows while it is useful.
export default function FranchiseStickyCta() {
  const [isPastHero, setIsPastHero] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("franchise-hero");
    const form = document.getElementById("inquiry");
    if (!hero || !form || typeof IntersectionObserver === "undefined") return;

    const heroObserver = new IntersectionObserver(([entry]) =>
      setIsPastHero(!entry.isIntersecting),
    );
    const formObserver = new IntersectionObserver(
      ([entry]) => setIsFormVisible(entry.isIntersecting),
      { threshold: 0.1 },
    );
    heroObserver.observe(hero);
    formObserver.observe(form);

    return () => {
      heroObserver.disconnect();
      formObserver.disconnect();
    };
  }, []);

  const isShown = isPastHero && !isFormVisible;

  return (
    <a
      href="#inquiry"
      tabIndex={isShown ? 0 : -1}
      aria-hidden={!isShown}
      className={`fixed inset-x-4 bottom-5 z-40 flex items-center justify-center gap-3 rounded-full bg-isla-gold px-7 py-4 font-sans text-xs font-bold tracking-[0.2em] text-isla-black shadow-2xl transition-all duration-300 ease-out hover:bg-isla-black hover:text-white motion-reduce:transition-none sm:inset-x-auto sm:right-6 ${
        isShown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      START YOUR INQUIRY
      <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden="true">
        <path
          d="M1 5H15M15 5L11 1M15 5L11 9"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
