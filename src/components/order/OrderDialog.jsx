import { useState } from "react";
import { Link } from "react-router-dom";
import useModalBehavior from "../../hooks/useModalBehavior.js";
import useLocations from "../../hooks/useLocations.js";
import { CloseIcon } from "../ui/icons.jsx";
import { platforms, SHOW_DEMO_LINK_NOTES } from "../data/platformsData.js";

// Only the delivery platforms this branch actually has a link for.
function platformsFor(branch) {
  return platforms.filter((platform) => branch.orderLinks?.[platform.id]);
}

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      width="16"
      height="10"
      viewBox="0 0 16 10"
      fill="none"
      aria-hidden="true"
      className={direction === "left" ? "rotate-180" : ""}
    >
      <path
        d="M1 5H15M15 5L11 1M15 5L11 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// "Order Now" dialog: step 1 pick a branch, step 2 pick a delivery platform
// and be sent to that branch's page on it. No login and no cart: the order is
// completed on GrabFood or foodpanda.
export default function OrderDialog({ onClose }) {
  const { locations, isLoading } = useLocations();
  const [selectedId, setSelectedId] = useState(null);
  const panelRef = useModalBehavior(true, onClose);

  const branch = locations.find((item) => item.id === selectedId) ?? null;
  const branchPlatforms = branch ? platformsFor(branch) : [];
  const showsSampleLink =
    SHOW_DEMO_LINK_NOTES &&
    branchPlatforms.some((platform) => branch.orderLinks[platform.id].isSample);

  return (
    <div
      className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        ref={panelRef}
        tabIndex={-1}
        className="modal-panel-in outline-none relative flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-lg bg-isla-cream"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-isla-black/10 px-5 py-4 sm:px-6">
          <div>
            {branch && (
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="mb-2 flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.15em] text-isla-black/60 transition-colors duration-200 hover:text-isla-black"
              >
                <ArrowIcon direction="left" />
                All branches
              </button>
            )}
            <h2
              id="order-dialog-title"
              className="font-sans text-lg font-extrabold uppercase text-isla-black sm:text-xl"
            >
              {branch ? branch.name : "Choose Your Branch"}
            </h2>
            <p className="mt-1 font-sans text-xs text-isla-black/60 sm:text-sm">
              {branch
                ? branch.address
                : "Pick your nearest Isla, then order on GrabFood or foodpanda."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-isla-black/20 text-isla-black transition-colors duration-200 hover:bg-isla-black hover:text-white"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto">
          {!branch && isLoading && (
            <div className="space-y-px" aria-hidden="true">
              {[0, 1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="mx-5 my-4 h-10 animate-pulse bg-isla-black/5 sm:mx-6"
                />
              ))}
            </div>
          )}

          {/* Step 1 — branch list */}
          {!branch && !isLoading && (
            <ul className="divide-y divide-isla-black/10">
              {locations.map((item) => {
                const available = platformsFor(item);

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-isla-black/5 sm:px-6"
                    >
                      <span>
                        <span className="block font-sans text-sm font-extrabold uppercase text-isla-black sm:text-base">
                          {item.name}
                        </span>
                        <span className="block font-sans text-xs text-isla-black/60">
                          {item.address}
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-3">
                        <span className="flex flex-wrap justify-end gap-1.5">
                          {available.length > 0 ? (
                            available.map((platform) => (
                              <span
                                key={platform.id}
                                className="border border-isla-black/25 px-2 py-0.5 font-sans text-[0.65rem] font-semibold uppercase tracking-wider text-isla-black/70"
                              >
                                {platform.label}
                              </span>
                            ))
                          ) : (
                            <span className="font-sans text-[0.65rem] font-semibold uppercase tracking-wider text-isla-black/40">
                              Coming soon
                            </span>
                          )}
                        </span>
                        <span className="text-isla-black/40">
                          <ArrowIcon />
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Step 2 — platform buttons for the chosen branch */}
          {branch && (
            <div className="px-5 py-5 sm:px-6">
              {branchPlatforms.length > 0 ? (
                <ul className="space-y-3">
                  {branchPlatforms.map((platform) => {
                    const link = branch.orderLinks[platform.id];

                    return (
                      <li key={platform.id}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-4 border border-isla-black bg-white px-4 py-3 transition-colors duration-200 hover:bg-isla-black hover:text-white"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded">
                            <img
                              src={platform.logo}
                              alt=""
                              aria-hidden="true"
                              className="h-full w-full object-contain"
                            />
                          </span>
                          <span className="flex-1">
                            <span className="block font-sans text-sm font-bold">
                              Order on {platform.label}
                            </span>
                            <span className="hidden font-sans text-xs opacity-60 sm:block">
                              Opens {platform.label} in a new tab
                            </span>
                          </span>
                          {SHOW_DEMO_LINK_NOTES && link.isSample && (
                            <span className="border border-current px-2 py-0.5 font-sans text-[0.6rem] font-semibold uppercase tracking-wider opacity-70">
                              Demo link
                            </span>
                          )}
                          <ArrowIcon />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="border border-dashed border-isla-black/25 px-5 py-6 text-center">
                  <p className="font-sans text-sm font-bold text-isla-black">
                    Delivery link coming soon
                  </p>
                  <p className="mt-2 font-sans text-sm text-isla-black/60">
                    This branch isn&apos;t linked to a delivery app yet. You can
                    still visit us in store.
                  </p>
                  <Link
                    to="/location"
                    onClick={onClose}
                    className="mt-5 inline-block border border-isla-black px-6 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-isla-black transition-colors duration-200 hover:bg-isla-black hover:text-white"
                  >
                    SEE LOCATIONS
                  </Link>
                </div>
              )}

              {branch.hours.length > 0 && (
                <div className="mt-6">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-isla-gold">
                    Store hours
                  </p>
                  <ul className="mt-2 space-y-0.5 font-sans text-sm text-isla-black/80">
                    {branch.hours.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}

              {showsSampleLink && (
                <p className="mt-6 border border-dashed border-isla-black/25 px-4 py-3 font-sans text-xs leading-relaxed text-isla-black/60">
                  <span className="mr-2 font-semibold uppercase tracking-[0.18em] text-isla-gold">
                    Demo
                  </span>
                  Sample links for presentation. Each branch&apos;s official
                  GrabFood and foodpanda page will replace them.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
