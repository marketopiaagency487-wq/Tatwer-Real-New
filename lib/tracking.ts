/* ─── TRACKING — ضع الليبلز الحقيقية هنا بعد إنشاء الكامبين ───
   TODO: غيّر AW-XXXXXXXXXX والليبلز من Google Ads > Goals > Conversions
   (ولازم كمان تغيّر الـ ID في app/layout.tsx)
*/
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
  }
}

const GA_ID = "AW-XXXXXXXXXX" // TODO: حساب Google Ads الجديد

export function trackFormLead() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GA_ID}/FORM_LABEL`, // TODO
      value: 1.0,
      currency: "EGP",
    })
  }
}

export function trackWhatsApp() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GA_ID}/WA_LABEL`, // TODO
      value: 1.0,
      currency: "EGP",
    })
  }
}

export function trackCall() {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: `${GA_ID}/CALL_LABEL`, // TODO
      value: 1.0,
      currency: "EGP",
    })
  }
}
