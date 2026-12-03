import { useEffect, useState } from "react";
import { Button } from "antd";

// Google Analytics and the Meta Pixel load only after the visitor accepts.
// Accept and Reject are the same size and one click each, and the choice can
// be changed from "Cookie settings" in the footer.
const GA_ID = "G-66919LQZJG";
const META_PIXEL = "1360745635969895";
const CONSENT_KEY = "sm-cookie-consent";
export const OPEN_COOKIE_SETTINGS = "sm-open-cookie-settings";

function readConsent() {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

let trackersLoaded = false;
function loadTrackers() {
  if (trackersLoaded) return;
  trackersLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const ga = document.createElement("script");
  ga.async = true;
  ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(ga);

  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
  /* eslint-enable */
  window.fbq("init", META_PIXEL);
  window.fbq("track", "PageView");
  window.dispatchEvent(new Event("sm-trackers-loaded"));
}

// Counts a page view when the site moves between pages without a reload.
function trackPageView() {
  if (!trackersLoaded) return;
  window.gtag?.("event", "page_view", { page_location: window.location.href, page_title: document.title });
  window.fbq?.("track", "PageView");
}

export default function CookieConsent() {
  // Nothing shows in the prerendered HTML: the saved choice is only known in the browser.
  const [open, setOpen] = useState(false);
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const saved = readConsent();
    setConsent(saved);
    if (saved === "granted") loadTrackers();
    else if (saved === null) setOpen(true);
    const reopen = () => setOpen(true);
    const navigated = () => setTimeout(trackPageView, 50);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    window.addEventListener("site:navigate", navigated);
    window.addEventListener("popstate", navigated);
    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
      window.removeEventListener("site:navigate", navigated);
      window.removeEventListener("popstate", navigated);
    };
  }, []);

  function choose(next) {
    const wasGranted = consent === "granted";
    try {
      localStorage.setItem(CONSENT_KEY, next);
    } catch {
      // Storage blocked: the choice applies to this page view only.
    }
    setConsent(next);
    setOpen(false);
    if (next === "granted") loadTrackers();
    // Rejecting after accepting reloads so the loaded trackers are dropped.
    if (wasGranted && next === "denied") window.location.reload();
  }

  if (!open) return null;
  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie choices">
      <p className="cookie-banner-title">Cookies on this site</p>
      <p>
        We use cookies the site needs to work. With your OK we also use Google
        Analytics to see which pages help visitors, and the Meta Pixel to
        measure our ads. You can change this any time from "Cookie settings" in
        the footer. Details are in our <a href="/privacy">Privacy Policy</a>.
      </p>
      <div className="cookie-banner-actions">
        <Button size="large" onClick={() => choose("denied")}>Reject</Button>
        <Button size="large" type="primary" onClick={() => choose("granted")}>Accept</Button>
      </div>
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button
      type="button"
      className="footer-cookie-link"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      Cookie settings
    </button>
  );
}
