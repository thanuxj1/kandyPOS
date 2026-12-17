"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import { DemoArt, type ArtKind } from "./demo-art"

export type DemoCard = {
  id: string
  title: string
  category: string
  description: string
  locked: boolean
  href: string
  art: ArtKind
}

/** Demo systems as cards you swipe on a phone; arrows and dots on any screen. */
export function WorkCarousel({ demos }: { demos: DemoCard[] }) {
  const track = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return 0
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let dist = Infinity
    Array.from(el.children).forEach((c, i) => {
      const card = c as HTMLElement
      const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - mid)
      if (d < dist) {
        dist = d
        best = i
      }
    })
    return best
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setCurrent(measure()))
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      el.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [measure])

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const idx = Math.max(0, Math.min(demos.length - 1, i))
    const card = el.children[idx] as HTMLElement
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" })
  }

  return (
    <div>
      <ul
        ref={track}
        aria-label="Demo systems"
        className="kc-no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 pt-1"
      >
        {demos.map((d) => (
          <li key={d.id} className="flex w-[84%] max-w-[380px] shrink-0 snap-center">
            <a
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${d.title}: ${d.locked ? "ask for access on WhatsApp" : "open live demo"} (opens in a new tab)`}
              className="group flex w-full flex-col border border-rule bg-panel transition-colors duration-300 hover:border-[#3e463e]"
            >
              <DemoArt kind={d.art} />
              <div className="flex flex-1 flex-col gap-2 p-5">
                {d.category && (
                  <span className="text-xs font-semibold uppercase tracking-[0.06em] text-leaf">{d.category}</span>
                )}
                <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">{d.title}</h3>
                <p className="flex-1 text-[15px] text-fog">{d.description}</p>
                <span className="mt-2 flex min-h-11 items-center gap-2 text-[15px] font-semibold">
                  {d.locked && <Lock className="h-4 w-4" aria-hidden="true" />}
                  {d.locked ? "Ask for access" : "Open live demo"}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {demos.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(current - 1)}
            disabled={current === 0}
            aria-label="Previous demo"
            className="grid h-11 w-11 place-items-center shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-panel disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex gap-1.5" aria-hidden="true">
            {demos.map((d, i) => (
              <i
                key={d.id}
                className={cn(
                  "h-[7px] transition-all duration-300 ease-out-expo",
                  i === current ? "w-[22px] bg-leaf" : "w-[7px] bg-[#3a403a]",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(current + 1)}
            disabled={current === demos.length - 1}
            aria-label="Next demo"
            className="grid h-11 w-11 place-items-center shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors hover:bg-panel disabled:opacity-40"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="sr-only" aria-live="polite">
            Demo {current + 1} of {demos.length}: {demos[current]?.title}
          </p>
        </div>
      )}
    </div>
  )
}
