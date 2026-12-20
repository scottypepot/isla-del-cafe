// Sends a franchise inquiry.
//
// Where it goes:
//   - VITE_FRANCHISE_ENDPOINT set (an https URL) -> POST the inquiry as JSON
//     to that address. Any form service or backend that accepts a JSON POST
//     will work (see .env.example). If the endpoint is on another domain, add
//     it to `connect-src` in the security headers (docs/DEPLOYMENT.md).
//   - Not set -> DEMO MODE: nothing is sent. The form still shows its success
//     screen so the page can be presented, but it also tells the visitor that
//     the inquiry was not sent. Demo mode switches itself off as soon as the
//     endpoint is configured.
//
// Payload (JSON): fullName, email, phone, preferredLocation, budget,
// openingTimeline, hasSpace, experience, source, message, consent.
// A browser can't be trusted on its own: whatever receives this must also
// validate it and apply its own spam protection and rate limits.

const rawEndpoint = (import.meta.env?.VITE_FRANCHISE_ENDPOINT ?? "").trim();

function isAllowedEndpoint(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" ||
      (url.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(url.hostname)) // local testing only
    );
  } catch {
    return false;
  }
}

const endpoint = isAllowedEndpoint(rawEndpoint) ? rawEndpoint : "";

export const isDemoMode = endpoint === "";

const TIMEOUT_MS = 10000;

// Resolves when the inquiry was accepted; throws if it was not. It is never
// retried automatically (a retry could deliver the same inquiry twice); the
// visitor can simply press Submit again.
export async function submitInquiry(payload) {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 700));
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`Inquiry request failed (${response.status})`);
    }
  } finally {
    clearTimeout(timer);
  }
}
