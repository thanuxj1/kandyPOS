import { OrderSheet } from "@/components/home/order-sheet"
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site"

export function Hero() {
  return (
    <section id="order" aria-labelledby="hero-heading" className="scroll-mt-4 bg-cover">
      <div className="mx-auto grid max-w-[1280px] items-start gap-x-12 gap-y-10 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1fr_minmax(0,560px)] lg:gap-16 lg:pb-24 lg:pt-14 xl:grid-cols-[1fr_600px]">
        <div className="contents lg:block lg:pt-6">
          <h1
            id="hero-heading"
            className="font-brand text-[clamp(3.1rem,9.5vw,6rem)] font-extrabold uppercase leading-[0.9] text-paper [text-wrap:balance]"
          >
            Any software your business needs,{" "}
            made in Kandy.
          </h1>
          <p className="-mt-6 max-w-[34rem] text-lg leading-relaxed text-mist sm:text-xl lg:mt-6">
            KandyCoder is a software company in Kandy, Sri Lanka. Tick what you need on the order and send it to us on
            WhatsApp. We build it, set it up at your place and look after it.
          </p>

          <dl className="order-last -mt-4 grid lg:order-none lg:mt-9 max-w-[34rem] grid-cols-1 gap-x-6 border-t border-cover-line sm:grid-cols-2">
            {[
              ["Local team", "Based in Kandy, we come to you"],
              ["Built for you", "Shaped to how your business works"],
              ["Everything in one place", "POS, websites, LMS, AI and more from one team"],
              ["Fair prices", "Less than the big POS companies"],
            ].map(([t, d]) => (
              <div key={t} className="border-b border-cover-line py-4">
                <dt className="font-brand text-xl font-bold uppercase text-paper">{t}</dt>
                <dd className="mt-1 text-[15px] leading-snug text-mist">{d}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-8 hidden text-mist lg:block">
            Rather talk?{" "}
            <a href={`tel:${PHONE_E164}`} className="font-bold text-paper underline decoration-paper/50 decoration-2 underline-offset-4">
              Call {PHONE_DISPLAY}
            </a>
          </p>
        </div>

        <div className="lg:col-start-2 lg:row-span-4 lg:row-start-1">
          <OrderSheet />
        </div>
      </div>
      <div aria-hidden="true" className="perforation [--hole:var(--color-paper)]" />
    </section>
  )
}
