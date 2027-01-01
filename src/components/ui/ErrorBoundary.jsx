import { Component } from "react";

// Last-resort safety net: if something throws while rendering, show a calm
// "reload" screen in the site's style instead of a blank white page.
// Nothing about the error is shown to visitors; it is only logged to the
// console. (Error boundaries must be class components.)
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("Unexpected error:", error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="flex min-h-svh flex-col items-center justify-center bg-isla-black px-6 text-center">
        <h1 className="font-sans text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl">
          Something went wrong
        </h1>
        <p className="mt-4 max-w-md font-sans text-base text-white/70">
          Sorry about that. Please reload the page, or head back to the
          homepage.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="border border-white bg-white px-8 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-isla-black transition-colors duration-200 hover:bg-transparent hover:text-white"
          >
            RELOAD PAGE
          </button>
          {/* Plain link on purpose: the router itself may be what failed. */}
          <a
            href="/"
            className="border border-white px-8 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white hover:text-isla-black"
          >
            GO TO HOMEPAGE
          </a>
        </div>
      </main>
    );
  }
}
