// Central data source for the Location page.
//
// `image` is the branch's poster (src/assets/locations). The posters already
// contain the branch name, address, hours and socials, so the card shows the
// image only; `name`, `address` and `hours` are still used for the map popup
// title and for the image's accessible (alt) text — keep them in sync with the
// poster when anything changes.
//
// Map pins: `latitude` / `longitude` (decimal degrees) pin the EXACT spot.
// Where they are null, the map falls back to searching `mapQuery`
// ("Isla Del Cafe - <branch>"). To get exact coordinates for a branch: Google
// Maps -> right-click the store -> click the coordinates to copy them.
//
// Once the backend exists, the Location page loads this list from the API
// instead (see src/services/locationsApi.js); this file is then the fallback.

import urgelloPhoto from "../../assets/locations/Isla-Urgello.jpg";
import citPhoto from "../../assets/locations/Isla-CIT.jpg";
import baniladPhoto from "../../assets/locations/Isla-Banilad.jpg";
import uvPhoto from "../../assets/locations/Isla-UV.jpg";
import mandauePhoto from "../../assets/locations/Isla-Mandaue.jpg";
import talisayPhoto from "../../assets/locations/Isla-Talisay.jpg";
import bulacaoPhoto from "../../assets/locations/Isla-Bulacao.jpg";
import carcarPhoto from "../../assets/locations/Isla-Carcar.jpg";
import inayawanPhoto from "../../assets/locations/Isla-Inayawan.jpg";

export const locations = [
  {
    id: "swu-urgello",
    name: "SWU Urgello",
    address: "AB Aznar Rd",
    hours: ["WEEKDAYS | 6AM – 1AM", "WEEKENDS | 9AM – 1AM"],
    social: "isladelcafe.ph",
<<<<<<< HEAD
    mapQuery: "Isla Del Cafe - SWU Urgello",
    latitude: 10.302754547740046,
    longitude: 123.89003488741153,
    orderLinks: {
      grabfood: { url: "https://food.grab.com/", isSample: true },
      foodpanda: { url: "https://www.foodpanda.ph/restaurant/ssjj/isla-del-cafe-swu-urgello", isSample: true },
    },
=======
    mapQuery: "Isla del Café",
    latitude: 10.302894099483222,
    longitude: 123.89030300077113,
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: urgelloPhoto,
  },
  {
    id: "cit-university",
    name: "CIT-University",
    address: "Mambaling",
    hours: ["WEEKDAYS | 7AM – 10PM", "WEEKENDS | 9AM – 7PM"],
    social: "isladelcafe.citu",
    mapQuery: "Isla Del Cafe - CIT University",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {
      grabfood: { url: "https://food.grab.com/", isSample: true },
      foodpanda: { url: "https://www.foodpanda.ph/restaurant/axeo/isla-del-cafe-cit-university", isSample: true },
    },
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: citPhoto,
  },
  {
    id: "banilad",
    name: "Banilad",
    address: "24 J. Panis St.",
    hours: ["MONDAY – SUNDAY", "8:30AM – 10PM"],
    social: "isladelcafe.banilad",
    mapQuery: "Isla Del Cafe - Banilad",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {},
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: baniladPhoto,
  },
  {
    id: "uv-main",
    name: "UV Main",
    address: "Sanciangko St, Kamagayan, Cebu City",
    hours: ["MONDAY – SUNDAY", "8AM – 12AM"],
    social: "isladelcafe.uvmain",
    mapQuery: "Isla Del Cafe - UV Main",
    latitude: 10.299202121618668,
    longitude: 123.90068449177993,
<<<<<<< HEAD
    orderLinks: {},
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: uvPhoto,
  },
  {
    id: "mandaue",
    name: "Mandaue",
    address: "One Centro Building, Ouano St.",
    hours: ["WEEKDAYS | 9AM – 12AM", "WEEKENDS | 11AM – 11PM"],
    social: "isladelcafe.mandaue_",
    mapQuery: "Isla Del Cafe - Mandaue",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {
      grabfood: { url: "https://food.grab.com/", isSample: true },
      foodpanda: { url: "https://www.foodpanda.ph/restaurant/oa3x/isla-del-cafe-one-centro", isSample: true },
    },
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: mandauePhoto,
  },
  {
    id: "talisay",
    name: "Talisay",
    address: "Jose Rizal St., Poblacion",
    hours: ["MONDAY – SUNDAY", "10AM – 11PM"],
    social: "isladelcafe_talisay",
    mapQuery: "Isla Del Cafe - Talisay",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {
      grabfood: { url: "https://food.grab.com/", isSample: true },
      foodpanda: { url: "https://www.foodpanda.ph/restaurant/g78k/isla-del-cafe-talisay", isSample: true },
    },
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: talisayPhoto,
  },
  {
    id: "bulacao",
    name: "Bulacao",
    address: "Boundary Commercial Building, Bulacao",
    hours: ["MON – SAT | 9:30AM – 10PM", "SUNDAYS | 12PM – 10PM"],
    social: "isladelcafe.bulacao",
<<<<<<< HEAD
    mapQuery: "Isla Del Cafe - Bulacao",
    latitude: 10.28072275463347,
    longitude: 123.85276163730686,
    orderLinks: {},
=======
    mapQuery: "Isla del Café - Pardo",
    latitude: null,
    longitude: null,
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: bulacaoPhoto,
  },
  {
    id: "carcar-city",
    name: "Carcar City",
    address: "St. Vincent Street, Poblacion 1",
    hours: ["MONDAY – SUNDAY", "11AM – 11PM"],
    social: "isladelcafe.carcar",
    mapQuery: "Isla Del Cafe - Carcar City",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {},
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: carcarPhoto,
  },
  {
    id: "inayawan",
    name: "Inayawan",
    address: "D'Hive Arcade, F. Jaca St.",
    hours: ["MONDAY – SUNDAY", "11:30AM – 12:00AM"],
    social: "isladelcafe.inayawan",
    mapQuery: "Isla Del Cafe - Inayawan",
    latitude: null,
    longitude: null,
<<<<<<< HEAD
    orderLinks: {},
=======
>>>>>>> b8863c7f5b3a4c26a4a345b0654de0a777113005
    image: inayawanPhoto,
  },
];
