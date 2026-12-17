/** Public site address. Set NEXT_PUBLIC_SITE_URL in Vercel when the new domain (e.g. https://kandycoder.lk) is live. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kandy-pos.vercel.app").replace(/\/$/, "")

export const SITE_NAME = "KandyCoder"
export const SITE_TITLE = "KandyCoder | POS & ERP Systems in Kandy, Sri Lanka"
export const SITE_DESCRIPTION =
  "KandyCoder builds POS, ERP and AI agent systems for shops, restaurants and businesses in Kandy and across Sri Lanka. Book a free demo."
export const PHONE_E164 = "+94759170323"
