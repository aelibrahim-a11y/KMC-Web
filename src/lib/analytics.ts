/**
 * Google Analytics 4, plus enquiry tracking.
 *
 * - Loads only on the live site (www.kmc-lb.com), never in development or on
 *   local test servers, and not for visitors whose browser sends Do Not Track.
 * - The script is requested after the page has loaded and the browser is idle,
 *   so it does not slow down the first paint.
 * - Page views of the single-page app are counted by GA4's "page changes based
 *   on browser history" setting, which is on by default.
 * - Enquiries are counted as three events, marked as key events in GA:
 *     whatsapp_click  any link to wa.me, or a form sent by WhatsApp
 *     phone_click     any tel: link
 *     email_click     any mailto: link, or a form sent by email
 *   Each carries `enquiry_source` ("link" or "form") and the page it came from.
 */
import { SITE } from "@/src/seo/site";

type GtagArgs = [string, ...unknown[]];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArgs) => void;
  }
}

export type EnquiryEvent = "whatsapp_click" | "phone_click" | "email_click";

const LIVE_HOSTS = new Set(["www.kmc-lb.com", "kmc-lb.com"]);

function enabled(): boolean {
  if (typeof window === "undefined" || !SITE.gaMeasurementId) return false;
  if (!LIVE_HOSTS.has(window.location.hostname)) return false;
  const dnt = navigator.doNotTrack ?? (window as unknown as { doNotTrack?: string }).doNotTrack;
  return dnt !== "1" && dnt !== "yes";
}

/** Sends an event. Before the script has loaded, events wait in dataLayer. */
function gtag(...args: GtagArgs): void {
  if (!enabled()) return;
  window.dataLayer = window.dataLayer || [];
  // gtag.js expects the `arguments` object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function trackEnquiry(event: EnquiryEvent, source: "link" | "form"): void {
  gtag("event", event, {
    enquiry_source: source,
    page_path: window.location.pathname,
  });
}

/** Maps a clicked link to an enquiry event, if it is one. */
function enquiryEventFor(href: string): EnquiryEvent | null {
  if (href.startsWith("https://wa.me/") || href.startsWith("https://api.whatsapp.com/")) return "whatsapp_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

let started = false;

/** Call once on the client. Safe to call in development: it does nothing there. */
export function initAnalytics(): void {
  if (started || !enabled()) return;
  started = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", SITE.gaMeasurementId);

  // One listener for every contact link on the site, present or future.
  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      const event = link ? enquiryEventFor(link.getAttribute("href") || "") : null;
      if (event) trackEnquiry(event, "link");
    },
    { capture: true },
  );

  const load = () => {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE.gaMeasurementId}`;
    document.head.appendChild(s);
  };
  const whenIdle = () =>
    "requestIdleCallback" in window ? (window as Window & typeof globalThis).requestIdleCallback(load, { timeout: 3000 }) : setTimeout(load, 1500);
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}
