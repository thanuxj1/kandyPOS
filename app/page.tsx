import { SiteNav } from "@/components/home/site-nav"
import { Hero } from "@/components/home/hero"
import { WorkRegister } from "@/components/home/work-register"
import { HowItWorks } from "@/components/home/how-it-works"
import { TearOff } from "@/components/home/tear-off"
import { SiteFooter } from "@/components/home/site-footer"
import { MobileContactBar } from "@/components/mobile-contact-bar"

// Re-read the demo systems from the database at most every 5 minutes.
export const revalidate = 300

export default function Page() {
  return (
    <div className="min-h-screen bg-cover text-paper">
      <a
        href="#order"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to the order form
      </a>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="stamp-ink">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feComponentTransfer in="noise" result="speckle">
            <feFuncA type="discrete" tableValues="0.55 1 1 0.85 1" />
          </feComponentTransfer>
          <feComposite in="rough" in2="speckle" operator="in" />
        </filter>
      </svg>
      <SiteNav />
      <main>
        <Hero />
        <WorkRegister />
        <HowItWorks />
        <TearOff />
      </main>
      <SiteFooter />
      <MobileContactBar />
    </div>
  )
}
