export type AdsConversionKind = "phone" | "whatsapp";

/** Buluş Ads (498-795-6690) — account snippet defaults; override via env. */
const DEFAULT_GOOGLE_ADS_ID = "AW-11152089642";
const DEFAULT_LABEL_PHONE = "T4xqCNrS_6wbEKrE3cUp";
const DEFAULT_LABEL_WHATSAPP = "DE0XCKfzv5kdEKrE3cUp";

const ADS_ID_RE = /^AW-\d+$/;
const LABEL_RE = /^[A-Za-z0-9_-]+$/;

/** GA4 property 377785649. phone_click and whatsapp_click are key events. */
const GA4_MEASUREMENT_ID = "G-B76BW9MBNN";
const GA4_ID_RE = /^G-[A-Z0-9]+$/;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    /** Starts the deferred gtag.js download. Defined by the analytics bootstrap. */
    __loadGtag?: () => void;
  }
}

const GTAG_SCRIPT_ID = "gtag-js";

function installGtagStub() {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") return;

  // gtag.js replays `arguments` objects from dataLayer. A rest array is not replayed.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
}

/** Queue hits immediately and start gtag.js if the deferred loader has not run yet. */
export function ensureGtagLoaded() {
  if (typeof window === "undefined") return;
  installGtagStub();

  if (typeof window.__loadGtag === "function") {
    window.__loadGtag();
    return;
  }

  if (typeof document === "undefined" || document.getElementById(GTAG_SCRIPT_ID)) return;
  const adsId = getGoogleAdsId();
  if (!adsId) return;

  const script = document.createElement("script");
  script.id = GTAG_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(adsId)}`;
  document.head.appendChild(script);
}

function sanitizeAdsId(value: string | undefined) {
  const id = value?.trim();
  return id && ADS_ID_RE.test(id) ? id : null;
}

function sanitizeLabel(value: string | undefined) {
  const label = value?.trim();
  return label && LABEL_RE.test(label) ? label : null;
}

export function getGoogleAdsId() {
  return (
    sanitizeAdsId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID) ??
    sanitizeAdsId(DEFAULT_GOOGLE_ADS_ID)
  );
}

export function getAdsLabel(kind: AdsConversionKind) {
  if (kind === "phone") {
    return (
      sanitizeLabel(process.env.NEXT_PUBLIC_ADS_LABEL_PHONE) ??
      sanitizeLabel(DEFAULT_LABEL_PHONE)
    );
  }

  return (
    sanitizeLabel(process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP) ??
    sanitizeLabel(DEFAULT_LABEL_WHATSAPP)
  );
}

export function getAdsSendTo(kind: AdsConversionKind) {
  const adsId = getGoogleAdsId();
  const label = getAdsLabel(kind);
  if (!adsId || !label) return null;
  return `${adsId}/${label}`;
}

export function getGa4MeasurementId() {
  return GA4_MEASUREMENT_ID.match(GA4_ID_RE)?.[0] ?? null;
}

function linkLocation(link: Element | undefined) {
  if (!link) return "content";
  if (link.closest("#pr-mobile-sticky")) return "mobile_bar";
  if (link.closest("header")) return "header";
  if (link.closest("footer")) return "footer";

  const section = link.closest("section");
  if (!section) return "content";
  if (section.id) {
    const card = link.closest("article")?.querySelector("h3")?.textContent?.replace(/\s+/g, " ").trim();
    return (card ? `${section.id}:${card}` : section.id).slice(0, 100);
  }
  if (section.querySelector("h1")) return "hero";
  return "section";
}

/** GA4 key event for the same contact click. Does not navigate or touch Ads. */
export function trackGa4ContactClick(kind: AdsConversionKind, link?: Element) {
  const measurementId = getGa4MeasurementId();
  if (!measurementId || typeof window === "undefined") return;

  ensureGtagLoaded();
  if (typeof window.gtag !== "function") return;

  // page_path is a gtag control that rewrites the hit URL, so the path goes out as link_path.
  window.gtag("event", kind === "phone" ? "phone_click" : "whatsapp_click", {
    send_to: measurementId,
    link_location: linkLocation(link),
    link_path: window.location.pathname,
    transport_type: "beacon",
  });
}

/**
 * Fires a Google Ads conversion. When `url` is set, navigation is delayed
 * until the hit is sent (or 2s timeout) — use for same-tab tel: links.
 * For target=_blank links, omit `url` and let the browser open the tab.
 */
export function trackAdsConversion(kind: AdsConversionKind, url?: string) {
  const sendTo = getAdsSendTo(kind);
  if (!sendTo || typeof window === "undefined") {
    if (url) window.location.href = url;
    return;
  }

  ensureGtagLoaded();

  let done = false;
  const finish = () => {
    if (done || !url) return;
    done = true;
    window.location.href = url;
  };

  // Beacon so a click that starts the deferred script still leaves the hit
  // if navigation wins the race. event_callback covers the usual path.
  window.gtag?.("event", "conversion", {
    send_to: sendTo,
    transport_type: "beacon",
    event_callback: finish,
    event_timeout: 2000,
  });

  if (url) {
    window.setTimeout(finish, 2000);
  }
}
