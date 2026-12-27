export type InquiryCurrency = "INR" | "USD";

const INDIA_TIMEZONES = new Set(["Asia/Kolkata", "Asia/Calcutta"]);
const GEO_COUNTRY_HEADERS = [
  "x-vercel-ip-country",
  "cf-ipcountry",
  "x-country-code",
];

function isIndianLocaleTag(tag: string): boolean {
  const normalized = tag.trim().toLowerCase().replaceAll("_", "-");
  if (!normalized) return false;
  const parts = normalized.split("-");
  // Region subtag "in" (e.g. en-IN, hi-IN, ta-IN)
  if (parts.slice(1).includes("in")) {
    return true;
  }
  return false;
}

/**
 * Checks CDN/hosting geo headers first (authoritative when deployed on Vercel/Cloudflare),
 * then falls back to Accept-Language region subtags.
 * Returns `null` when no country signal is present.
 */
export function detectCurrencyFromHeaders(
  headers: Headers
): { currency: InquiryCurrency; source: "geo" | "accept-language" } | null {
  for (const name of GEO_COUNTRY_HEADERS) {
    const country = headers.get(name)?.trim().toUpperCase();
    if (country && country.length === 2 && country !== "XX") {
      return {
        currency: country === "IN" ? "INR" : "USD",
        source: "geo",
      };
    }
  }

  const acceptLanguage = headers.get("accept-language");
  if (acceptLanguage) {
    const tags = acceptLanguage
      .split(",")
      .map((part) => part.split(";")[0]?.trim() || "")
      .filter(Boolean);

    if (tags.some((tag) => isIndianLocaleTag(tag))) {
      return { currency: "INR", source: "accept-language" };
    }
  }

  return null;
}

/**
 * Client-side fallback using timezone (Asia/Kolkata) and browser locales.
 */
export function detectCurrencyFromBrowser(): InquiryCurrency {
  if (typeof window === "undefined") {
    return "USD";
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && INDIA_TIMEZONES.has(tz)) {
      return "INR";
    }
  } catch {
    // Ignore Intl errors in restricted environments
  }

  const locales = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  if (locales.some((tag) => typeof tag === "string" && isIndianLocaleTag(tag))) {
    return "INR";
  }

  return "USD";
}
