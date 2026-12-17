import { Phone, MessageCircle } from "lucide-react"

export const PHONE_DISPLAY = "+94 75 917 0323"
export const PHONE_TEL = "+94759170323"
export const WHATSAPP_DEMO =
  "https://wa.me/94759170323?text=Hi%20KandyCoder%21%20I%27d%20like%20to%20book%20a%20free%20demo."

/** Sticky call / WhatsApp bar on phones and tablets. */
export function MobileContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-white/10 bg-[#0a0a0a]/90 p-3 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 text-sm font-semibold text-white"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call us
      </a>
      <a
        href={WHATSAPP_DEMO}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl text-sm font-bold text-black"
        style={{ background: "linear-gradient(to right, #00b4b0, #7bc832)" }}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  )
}
