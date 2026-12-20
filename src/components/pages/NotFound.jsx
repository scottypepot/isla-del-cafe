import { Link } from "react-router-dom";
import Navbar from "../layout/Navbar.jsx";
import Footer from "../layout/Footer.jsx";

// Shown for any address that doesn't match a page (e.g. a mistyped link).
function NotFound() {
  return (
    <>
      <section className="relative flex min-h-[70svh] flex-col bg-isla-black">
        <Navbar />
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-16 pt-32 text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.3em] text-isla-gold">
            Error 404
          </p>
          <h1 className="mt-4 font-sans text-3xl font-extrabold uppercase tracking-wide text-white sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 max-w-md font-sans text-base text-white/70">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Link
            to="/"
            className="mt-8 border border-white px-10 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-isla-black"
          >
            BACK TO HOME
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default NotFound;
