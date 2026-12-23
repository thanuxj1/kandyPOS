/** Public site address. Set NEXT_PUBLIC_SITE_URL in Vercel when the new domain (e.g. https://kandycoder.lk) is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kandycoder.vercel.app").replace(/\/$/, "")

export const SITE_NAME = "KandyCoder"
export const SITE_TITLE = "KandyCoder | Software Company in Kandy, Sri Lanka: POS, ERP, Websites"
export const SITE_DESCRIPTION =
  "KandyCoder is a software company in Kandy, Sri Lanka. We build POS and billing, ERP, websites, online shops, LMS, CMS and WhatsApp AI agents, set up and supported in person. Book a free demo."
export const PHONE_E164 = "+94707035550"

export const PHONE_DISPLAY = "+94 70 703 5550"
export const WHATSAPP_NUMBER = "94707035550"

/** A wa.me link with a prefilled message. */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
