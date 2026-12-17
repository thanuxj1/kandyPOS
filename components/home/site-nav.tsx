"use client"

import { useEffect, useState } from "react"
import { Menu, X, Phone } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site"

const LINKS = [
  { label: "What we build", href: "/#order" },
  { label: "Our work", href: "/#work" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/#contact" },
]

export function SiteNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="relative z-40 border-b border-cover-line bg-cover">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:h-20">
        <a href="/" aria-label="KandyCoder home" className="flex min-h-11 shrink-0 items-center">
          <BrandLogo className="text-[28px] lg:text-[32px]" />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-[16px] text-mist underline-offset-[6px] transition-colors hover:text-paper hover:underline">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={`tel:${PHONE_E164}`}
              className="flex items-center gap-2 border border-cover-line px-4 py-2.5 text-[16px] font-bold text-paper transition-colors hover:border-paper"
            >
              <Phone className="h-4 w-4 text-mist" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full border-b border-cover-line bg-cover-deep lg:hidden">
          <ul className="mx-auto max-w-[1280px] px-5 py-3 sm:px-8">
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-cover-line last:border-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-brand text-2xl font-bold uppercase text-paper"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
