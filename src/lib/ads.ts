export type AdsConversionKind = "phone" | "whatsapp";

/** Buluş Ads (498-795-6690) — account snippet defaults; override via env. */
const DEFAULT_GOOGLE_ADS_ID = "AW-11152089642";
const DEFAULT_LABEL_PHONE = "T4xqCNrS_6wbEKrE3cUp";
const DEFAULT_LABEL_WHATSAPP = "DE0XCKfzv5kdEKrE3cUp";

const ADS_ID_RE = /^AW-\d+$/;
const LABEL_RE = /^[A-Za-z0-9_-]+$/;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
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

  const gtag = window.gtag;
  if (typeof gtag !== "function") {
    if (url) window.location.href = url;
    return;
  }

  let done = false;
  const finish = () => {
    if (done || !url) return;
    done = true;
    window.location.href = url;
  };

  gtag("event", "conversion", {
    send_to: sendTo,
    event_callback: finish,
    event_timeout: 2000,
  });

  if (url) {
    window.setTimeout(finish, 2000);
  }
}
