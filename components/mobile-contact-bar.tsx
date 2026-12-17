import { Phone } from "lucide-react"
import { PHONE_E164, whatsappLink } from "@/lib/site"

/** Fixed Call / WhatsApp bar on phones and tablets. */
export function MobileContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-cover-line bg-cover-deep p-3 lg:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${PHONE_E164}`}
        className="flex h-12 flex-1 items-center justify-center gap-2 border border-cover-line text-[16px] font-bold text-paper"
      >
        <Phone className="h-4 w-4 text-mist" aria-hidden="true" />
        Call us
      </a>
      <a
        href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 flex-1 items-center justify-center gap-2 bg-paper text-[16px] font-bold text-ink"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-leaf" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  )
}
