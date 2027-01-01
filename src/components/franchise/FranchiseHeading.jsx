// Section heading used on the Franchise page: gold eyebrow with a short rule,
// large tight headline, optional supporting line.
export default function FranchiseHeading({
  eyebrow,
  title,
  children,
  tone = "light",
  align = "left",
  className = "",
}) {
  const isDark = tone === "dark";
  const isCentered = align === "center";

  return (
    <div className={`${isCentered ? "text-center" : ""} ${className}`}>
      <p
        className={`flex items-center gap-3 font-sans text-xs font-semibold uppercase tracking-[0.3em] ${
          isDark ? "text-isla-gold" : "text-isla-gold-deep"
        } ${isCentered ? "justify-center" : ""}`}
      >
        <span aria-hidden="true" className="h-px w-8 bg-isla-gold" />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-sans font-extrabold leading-[1.05] tracking-tight ${
          isDark ? "text-white" : "text-isla-black"
        }`}
        style={{ fontSize: "clamp(2rem, 4.6vw, 3.5rem)" }}
      >
        {title}
      </h2>
      {children && (
        <p
          className={`mt-5 max-w-xl font-sans text-base leading-relaxed sm:text-lg ${
            isCentered ? "mx-auto" : ""
          } ${isDark ? "text-white/65" : "text-isla-black/60"}`}
        >
          {children}
        </p>
      )}
    </div>
  );
}
