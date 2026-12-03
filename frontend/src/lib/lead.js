// Every website lead is emailed to the Simman team through Web3Forms, sent
// from the browser (the free plan refuses server-side calls). The access key
// is public by design: it can only send to the account's own inbox.
const WEB3FORMS_ACCESS_KEY = "436ad4a1-8628-4d57-9e21-c5ae4c3366e3";
const TIMEOUT_MS = 8000;

// Set when a lead is confirmed, read once by the thank-you page so a refresh
// or a direct visit does not count as a conversion.
export const LEAD_CONFIRMED_KEY = "sm-lead-confirmed";

// Resolves true only when Web3Forms accepts the lead. Never throws.
export async function submitLead(fields) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...fields, access_key: WEB3FORMS_ACCESS_KEY }),
      signal: controller.signal,
    });
    const json = await res.json().catch(() => null);
    return res.ok && json?.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
