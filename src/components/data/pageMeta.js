// Browser-tab title and search-result description for each page.
// The homepage keeps the title and description from index.html.
// Titles/descriptions are plain text: edit freely.

const SITE = "Isla Del Café";

const HOME = {
  title: "isla | New Cafe",
  description:
    "Isla Del Café — Your New Iced Coffee Standard. Browse the menu, find a branch in Cebu, or order through GrabFood and foodpanda.",
};

const PAGES = {
  "/": HOME,
  "/menu": {
    title: `Menu | ${SITE}`,
    description: `Browse the ${SITE} menu: espresso-based, matcha and milk-based iced drinks, plus snacks.`,
  },
  "/location": {
    title: `Locations | ${SITE}`,
    description: `Find an ${SITE} branch in Cebu: addresses, store hours and map directions.`,
  },
  "/franchise": {
    title: `Franchise Inquiry | ${SITE}`,
    description: `Interested in an ${SITE} franchise? Send us your inquiry.`,
  },
  "/our-story": {
    title: `Our Story | ${SITE}`,
    description: `Learn the story behind ${SITE}.`,
  },
};

const NOT_FOUND = {
  title: `Page not found | ${SITE}`,
  description: HOME.description,
  noindex: true,
};

export function getPageMeta(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGES[path] ?? NOT_FOUND;
}
