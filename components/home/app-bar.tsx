"use client"

import { useEffect, useState } from "react"
import { Clock, House, LayoutGrid, MonitorPlay } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"
import { WhatsAppIcon } from "./whatsapp-icon"

const TABS = [
  { id: "home", href: "#top", label: "Home", icon: House },
  { id: "services", href: "#services", label: "Services", icon: LayoutGrid },
  { id: "work", href: "#work", label: "Demos", icon: MonitorPlay },
  { id: "how", href: "#how", label: "Steps", icon: Clock },
] as const

/** Phone-only bottom menu, like an app: slides up once you start scrolling and marks the section you're in. */
export function AppBar() {
  const [show, setShow] = useState(false)
  const [active, setActive] = useState<string>("home")

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    TABS.forEach((t) => {
      const el = document.getElementById(t.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener("scroll", onScroll)
      io.disconnect()
    }
  }, [])

  const tab = (t: (typeof TABS)[number]) => {
    const Icon = t.icon
    const on = active === t.id
    return (
      <a
        key={t.id}
        href={t.href}
        aria-current={on ? "location" : undefined}
        className={cn(
          "flex h-16 flex-col items-center justify-center gap-[3px] text-[11px] transition-colors",
          on ? "text-snow" : "text-fog",
        )}
      >
        <Icon className={cn("h-[22px] w-[22px]", on && "text-leaf")} aria-hidden="true" />
        {t.label}
      </a>
    )
  }

  return (
    <nav
      aria-label="Quick menu"
      className={cn(
        "fixed inset-x-2.5 z-50 grid h-16 grid-cols-5 items-end border border-rule bg-night-2/90 px-1 backdrop-blur-lg transition-transform duration-500 ease-out-expo lg:hidden",
        show ? "translate-y-0" : "translate-y-[calc(100%+24px)]",
      )}
      style={{ bottom: "calc(10px + env(safe-area-inset-bottom))" }}
    >
      {tab(TABS[0])}
      {tab(TABS[1])}
      <a
        href={whatsappLink("Hi KandyCoder! I'd like a free demo.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        className="relative -top-3.5 mx-auto grid h-[60px] w-[60px] place-items-center bg-leaf text-leaf-ink shadow-[0_10px_24px_-6px_rgba(123,200,50,0.5)] transition-transform active:scale-95"
      >
        <WhatsAppIcon className="h-[26px] w-[26px]" />
      </a>
      {tab(TABS[2])}
      {tab(TABS[3])}
    </nav>
  )
}
