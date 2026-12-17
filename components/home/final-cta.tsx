import { Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_E164, whatsappLink } from "@/lib/site"
import { Reveal } from "./reveal"
import { WhatsAppIcon } from "./whatsapp-icon"

export function FinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mt-[110px] scroll-mt-20 overflow-hidden border-t border-rule bg-night-2 py-[90px] text-center"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[-60%] h-[700px] w-[700px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(123,200,50,0.16),transparent)]"
      />
      <Reveal className="relative mx-auto max-w-[1200px] px-5">
        <h2 id="contact-title" className="mx-auto max-w-[16ch] font-display text-[clamp(2.1rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
          Tell us what your business needs.
        </h2>
        <p className="mx-auto mt-4 max-w-[46ch] text-fog">Send a WhatsApp message or call. The demo is free.</p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] items-center justify-center gap-2.5 bg-leaf px-6 font-semibold text-leaf-ink transition-[background-color,transform] duration-200 hover:bg-leaf-bright active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp us
          </a>
          <a
            href={`tel:${PHONE_E164}`}
            className="inline-flex h-[52px] items-center justify-center gap-2.5 whitespace-nowrap px-6 font-semibold shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-panel"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
        <p className="mt-6 text-sm text-fog">Kandy, Sri Lanka</p>
      </Reveal>
    </section>
  )
}
