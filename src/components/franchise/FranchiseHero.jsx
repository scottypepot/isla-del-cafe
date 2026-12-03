import Navbar from "../layout/Navbar.jsx";
import heroBackground from "../../assets/locationsection-homepage.webp";

function FranchiseHero() {
  return (
    <section className="relative w-full">
      {/* Background image placeholder — set backgroundImage below once the photo is ready */}
      <div
        className="absolute inset-0 bg-neutral-800"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-20">
        <Navbar />
        <div
          className="flex items-center justify-center text-center px-6"
          style={{ minHeight: "clamp(220px, 28vw, 330px)" }}
        >
          <h1
            className="font-bold uppercase text-white tracking-wide"
            style={{ fontSize: "clamp(2rem, 5vw, 3.75rem)" }}
          >
            Franchise
          </h1>
        </div>
      </div>
    </section>
  );
}

export default FranchiseHero;
