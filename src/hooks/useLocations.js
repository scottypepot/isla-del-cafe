import { useEffect, useState } from "react";
import {
  fetchLocations,
  getBundledLocations,
  isApiConfigured,
} from "../services/locationsApi.js";

// Loads the branch list for the Location page.
// Returns { locations, isLoading }.
//
// Without an API configured the bundled list is available immediately (no
// loading flash). With an API, isLoading is true until it answers; if the
// request fails the bundled list is used instead.
export default function useLocations() {
  const [state, setState] = useState(() =>
    isApiConfigured
      ? { locations: [], isLoading: true }
      : { locations: getBundledLocations(), isLoading: false },
  );

  useEffect(() => {
    if (!isApiConfigured) return;

    let isActive = true;

    fetchLocations()
      .then((locations) => {
        if (isActive) setState({ locations, isLoading: false });
      })
      .catch((error) => {
        console.warn("Could not load locations from the API:", error);
        if (isActive) {
          setState({ locations: getBundledLocations(), isLoading: false });
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return state;
}
