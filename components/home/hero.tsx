import { Fragment } from "react"
import { ArrowRight } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import { DeviceShowcase } from "./device-showcase"
import { WhatsAppIcon } from "./whatsapp-icon"

const BUSINESSES = [
  "Shops",
  "Cafes",
  "Restaurants",
  "Hotels",
  "Salons",
  "Hardware stores",
  "Clothing shops",
  "Schools & tutors",
  "Pharmacies",
  "Offices",
]

/** Each word rises in turn when the page opens. */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(" ").map((w, i) => (
    <Fragment key={`${w}-${i}`}>
      <span className="kc-rise inline-block" style={{ animationDelay: `${(start + i) * 60}ms` }}>
        {w}
      </span>{" "}
    </Fragment>
  ))
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="pt-11 text-center lg:pt-[72px]">
      <div className="mx-auto max-w-[1200px] px-5">
        <h1
          id="hero-title"
          className="mx-auto max-w-[15ch] font-display text-[clamp(2.5rem,6.4vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.025em]"
        >
          <Words text="Any software your business needs," />
          <span className="text-leaf">
            <Words text="made in Kandy." start={5} />
          </span>
        </h1>
        <p
          className="kc-rise mx-auto mt-5 max-w-[54ch] text-[17px] text-fog sm:text-lg"
          style={{ animationDelay: "0.5s" }}
        >
          POS, ERP, websites, online shops, LMS and WhatsApp AI agents. One local team builds it, sets it up at your
          place and looks after it.
        </p>
        <div
          className="kc-rise mt-8 flex flex-col justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.65s" }}
        >
          <a
            href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[52px] items-center justify-center gap-2.5 bg-leaf px-6 font-semibold text-leaf-ink transition-[background-color,transform] duration-200 hover:bg-leaf-bright active:scale-[0.97]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Get a free demo on WhatsApp
          </a>
          <a
            href="#work"
            className="inline-flex h-[52px] items-center justify-center gap-2 px-6 font-semibold shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-panel"
          >
            See our systems
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <DeviceShowcase />
      </div>

      <div className="kc-marquee mt-16 overflow-hidden border-y border-rule py-[18px] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] lg:mt-[72px]">
        <p className="sr-only">We build for {BUSINESSES.join(", ")}.</p>
        <div aria-hidden="true" className="kc-marquee-track flex w-max gap-11 whitespace-nowrap text-[17px] text-fog">
          {[...BUSINESSES, ...BUSINESSES].map((b, i) => (
            <span key={i} className="flex items-center gap-3.5">
              <i className="h-1.5 w-1.5 rounded-full bg-leaf" />
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
