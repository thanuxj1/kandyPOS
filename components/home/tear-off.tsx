import { MapPin, Phone } from "lucide-react"
import { PHONE_DISPLAY, PHONE_E164, whatsappLink } from "@/lib/site"

/** The closing slip: tear here to keep our number. */
export function TearOff() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-4 bg-cover pb-24 lg:pb-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="relative bg-paper text-ink">
          <div className="perforation [--hole:var(--color-cover)]" />
          <div className="grid gap-10 px-6 pb-10 pt-8 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:px-14 lg:pb-14 lg:pt-12">
            <div>
              <h2 id="contact-heading" className="font-brand text-[clamp(2.6rem,6.5vw,5rem)] font-extrabold uppercase leading-[0.9] [text-wrap:balance]">
                Tell us what your business needs.
              </h2>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink/70">
                Not sure what to tick? Send us a message and describe your day. We&apos;ll suggest
                what helps, and the demo is free.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-16 items-center justify-center gap-3 bg-ink px-5 text-lg font-bold text-paper sm:text-xl transition-colors hover:bg-ink-lift"
              >
                <span className="h-3 w-3 rounded-full bg-leaf transition-transform group-hover:scale-125" aria-hidden="true" />
                Message us on WhatsApp
              </a>
              <a
                href={`tel:${PHONE_E164}`}
                className="flex h-16 items-center justify-center gap-3 whitespace-nowrap border-2 border-ink px-4 text-lg font-bold sm:text-xl transition-colors hover:border-carbon hover:text-carbon"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="max-[359px]:sr-only">Call </span>
                  {PHONE_DISPLAY}
                </span>
              </a>
              <p className="flex items-center justify-center gap-2 pt-1 text-ink/65">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Kandy, Sri Lanka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
