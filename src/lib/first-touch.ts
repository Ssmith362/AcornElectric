/**
 * Where a visitor first arrived from, kept for the length of the browser tab's
 * session so a lead email can say which page and source produced it.
 *
 * Stored in sessionStorage only (gone when the tab closes), never sent anywhere
 * except with a submitted service request. Browser-only; keep server imports out.
 */

const KEY = "acorn-first-touch";

export type FirstTouch = {
  landingPage: string;
  referrer: string;
  campaign: string;
};

function referrerHost(): string {
  try {
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    return host === window.location.hostname.replace(/^www\./, "") ? "" : host;
  } catch {
    return "";
  }
}

/** Records the first page of the session. Later pages leave it alone. */
export function captureFirstTouch() {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const campaign = [params.get("utm_source"), params.get("utm_medium"), params.get("utm_campaign")]
      .filter(Boolean)
      .join(" / ");
    const touch: FirstTouch = {
      landingPage: window.location.pathname,
      referrer: referrerHost(),
      campaign,
    };
    sessionStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // Storage blocked (private mode, strict settings): the email just says "unknown".
  }
}

export function readFirstTouch(): FirstTouch | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as FirstTouch) : null;
  } catch {
    return null;
  }
}
