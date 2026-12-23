"use client"

import { useEffect, useState } from "react"
import { Phone } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { PHONE_E164, whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

const LINKS = [
  { href: "#work", label: "Our work" },
  { href: "#services", label: "What we build" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "Questions" },
]

export function AnnouncementBar() {
  return (
    <a
      href="#contact"
      className="block bg-leaf px-4 py-2.5 text-center text-sm font-medium text-leaf-ink transition-colors hover:bg-leaf-bright"
    >
      <span className="mr-2 bg-leaf-ink px-1.5 py-0.5 text-[11px] font-semibold tracking-wider text-leaf">FREE</span>
      See your system working before you pay anything →
    </a>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-night/80 backdrop-blur-md transition-colors duration-300",
        scrolled ? "border-rule" : "border-transparent",
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5">
        <a href="#top" aria-label="KandyCoder home" className="flex min-h-11 items-center">
          <BrandLogo showMaker className="text-[28px]" />
        </a>

        <ul className="hidden items-center gap-8 text-[15px] text-fog lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-snow">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-10 items-center bg-leaf px-4 text-sm font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright lg:inline-flex"
        >
          Get a free demo
        </a>

        <a
          href={`tel:${PHONE_E164}`}
          aria-label="Call KandyCoder"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-snow lg:hidden"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}
