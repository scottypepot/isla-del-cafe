// Delivery platforms customers can order through (Order Now flow).
//
// To support another platform later (or if a platform is renamed or
// rebranded), add or edit an entry here and give branches a matching key in
// their `orderLinks` (see locationsData.js). Nothing else needs to change.
//
// `hosts` is the allow-list of domains a branch link may point to. Any link
// that isn't https on one of these hosts is dropped (see locationsApi.js), so
// a bad or tampered API response can't send customers to a look-alike site.

import grabFoodLogo from "../../assets/grab-logo.webp";
import foodPandaLogo from "../../assets/foodpanda-logo.webp";

// While true, links flagged `isSample: true` show a "Demo link" tag and a
// short note in the Order Now dialog. Set to false once every branch has its
// official link confirmed by the owner.
export const SHOW_DEMO_LINK_NOTES = true;

export const platforms = [
  {
    id: "grabfood",
    label: "GrabFood",
    logo: grabFoodLogo,
    hosts: ["food.grab.com", "grab.com", "r.grab.com"],
  },
  {
    id: "foodpanda",
    label: "foodpanda",
    logo: foodPandaLogo,
    hosts: ["foodpanda.ph"],
  },
];
