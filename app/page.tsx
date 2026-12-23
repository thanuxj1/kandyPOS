import { AppBar } from "@/components/home/app-bar"
import { Builder } from "@/components/home/builder"
import { Clients } from "@/components/home/clients"
import { Faq } from "@/components/home/faq"
import { FinalCta } from "@/components/home/final-cta"
import { Hero } from "@/components/home/hero"
import { Services } from "@/components/home/services"
import { AnnouncementBar, SiteHeader } from "@/components/home/site-header"
import { SiteFooter } from "@/components/home/site-footer"
import { Steps } from "@/components/home/steps"
import { Work } from "@/components/home/work"

// Re-read the demo systems from the database at most every 5 minutes.
export const revalidate = 300

export default function Page() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-night text-snow">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-leaf focus:px-4 focus:py-2 focus:font-semibold focus:text-leaf-ink"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Clients />
        <Work />
        <Services />
        <Steps />
        <Builder />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <AppBar />
    </div>
  )
}
