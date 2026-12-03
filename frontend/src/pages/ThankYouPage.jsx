import { useEffect } from "react";
import { Button } from "antd";
import { LEAD_CONFIRMED_KEY } from "../lib/lead";

// Counts one lead conversion, only when the form confirmed the lead was sent.
// The flag is cleared, so a refresh or a direct visit counts nothing.
function reportConversion() {
  window.gtag?.("event", "generate_lead", { form: "demo-request", page_location: window.location.href });
  window.fbq?.("track", "Lead");
}

export default function ThankYouPage() {
  useEffect(() => {
    let confirmed = false;
    try {
      confirmed = sessionStorage.getItem(LEAD_CONFIRMED_KEY) !== null;
      sessionStorage.removeItem(LEAD_CONFIRMED_KEY);
    } catch {
      confirmed = false;
    }
    if (!confirmed) return;
    if (window.fbq || window.gtag) reportConversion();
    else window.addEventListener("sm-trackers-loaded", reportConversion, { once: true });
  }, []);
  return (
    <main id="main" tabIndex="-1" className="container section missing-page">
      <p className="eyebrow">THANK YOU</p>
      <h1>
        We've got your details.
      </h1>
      <p>
        Our team will call or WhatsApp you within one business day. If it's
        urgent, call or WhatsApp us on +91 98240 04043.
      </p>
      <Button type="primary" className="button" href="/">
        Back to home
      </Button>
    </main>
  );
}
