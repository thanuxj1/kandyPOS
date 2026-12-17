"use client"

import { useCallback, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const DWELL = 3600

const TABS = ["POS & billing", "Online shop", "LMS", "WhatsApp AI"] as const

function PosScreen() {
  const items = ["Tea", "Rice", "Milk", "Sugar", "Bread", "Eggs", "Dhal", "Soap", "Flour", "Oil", "Salt", "Biscuit"]
  return (
    <div className="grid h-full grid-cols-[1.6fr_1fr] gap-[2.5%]">
      <div className="grid grid-cols-4 content-start gap-[6%]">
        {items.map((it, i) => (
          <div
            key={it}
            className={cn(
              "grid aspect-square place-items-center rounded-md border border-screen-line text-[clamp(8px,1.2vw,13px)] font-semibold",
              i % 3 === 0 ? "bg-[#eef8e3]" : "bg-white",
            )}
          >
            {it}
          </div>
        ))}
      </div>
      <div className="flex flex-col rounded-lg border border-screen-line bg-white p-[6%] text-[clamp(8px,1.15vw,13px)]">
        <b>Bill #0241</b>
        {[
          ["Tea x2", "Rs 480"],
          ["Milk", "Rs 350"],
          ["Eggs x10", "Rs 520"],
        ].map(([a, b]) => (
          <div key={a} className="flex justify-between border-b border-dashed border-screen-line py-[4%]">
            <span>{a}</span>
            <span>{b}</span>
          </div>
        ))}
        <div className="mt-auto flex justify-between py-[6%] text-[1.3em] font-bold">
          <span>Total</span>
          <span>Rs 1,350</span>
        </div>
        <div className="rounded-md bg-[#1a1d1a] p-[6%] text-center font-semibold text-white">Pay &amp; print</div>
      </div>
    </div>
  )
}

function ShopScreen() {
  const products = [
    ["Linen shirt", "Rs 3,900", "from-[#d9e6cf] to-[#b9d3a6]"],
    ["Batik sarong", "Rs 2,450", "from-[#e6dccf] to-[#d3bfa6]"],
    ["Denim", "Rs 5,200", "from-[#cfdce6] to-[#a6bdd3]"],
    ["Kids frock", "Rs 1,850", "from-[#e6cfd9] to-[#d3a6bb]"],
  ]
  return (
    <div className="grid h-full grid-rows-[auto_1fr] gap-[4%]">
      <div className="flex items-center justify-between text-[clamp(9px,1.4vw,16px)] font-bold">
        Your online shop
        <span className="rounded-full bg-[#1a1d1a] px-[0.9em] py-[0.4em] text-[0.8em] text-white">Cart 2</span>
      </div>
      <div className="grid grid-cols-4 gap-[3%]">
        {products.map(([name, price, grad]) => (
          <div
            key={name}
            className="flex flex-col gap-[6%] rounded-lg border border-screen-line bg-white p-[6%] text-[clamp(7px,1.05vw,12px)]"
          >
            <i className={cn("block flex-1 rounded bg-gradient-to-br", grad)} />
            {name}
            <b>{price}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

function LmsScreen() {
  const courses: [string, string][] = [
    ["Grade 10 Maths", "78%"],
    ["English Speaking", "52%"],
    ["ICT for O/L", "91%"],
  ]
  return (
    <div className="grid h-full grid-cols-[1fr_2fr] gap-[2.5%]">
      <div className="flex flex-col gap-[8%] rounded-lg bg-[#1a1d1a] p-[8%] text-[clamp(7px,1.05vw,12px)] text-[#cfd6cb]">
        <b className="text-[1.2em] text-white">Your class</b>
        <span>Courses</span>
        <span>Live lessons</span>
        <span>Results</span>
        <span>Payments</span>
      </div>
      <div className="grid content-start gap-[5%]">
        {courses.map(([name, w]) => (
          <div key={name} className="rounded-lg border border-screen-line bg-white px-[4%] py-[3.5%] text-[clamp(8px,1.15vw,13px)] font-semibold">
            {name}
            <div className="mt-[3%] h-1.5 overflow-hidden rounded-full bg-[#e9ece5]">
              <i className="kc-bar-fill block h-full rounded-full bg-leaf" style={{ "--w": w } as React.CSSProperties} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChatScreen() {
  const msgs: [string, boolean][] = [
    ["Hi, can I book a haircut for Saturday?", false],
    ["Sure! Saturday has 10:30 and 2:00 free. Which one?", true],
    ["10:30 please", false],
    ["Booked ✓ See you Saturday at 10:30.", true],
  ]
  return (
    <div className="-m-[3%] grid h-[calc(100%+6%)] content-end gap-[2.5%] bg-[#e8eee3] px-[18%] py-[4%]">
      {msgs.map(([text, me], i) => (
        <div
          key={text}
          className={cn(
            "kc-msg max-w-[72%] rounded-[10px] px-[3%] py-[2%] text-[clamp(8px,1.2vw,14px)]",
            me ? "justify-self-end bg-[#d8f5c2]" : "bg-white",
          )}
          style={{ transitionDelay: `${i * 0.5}s` }}
        >
          {text}
        </div>
      ))}
    </div>
  )
}

const SCREENS = [PosScreen, ShopScreen, LmsScreen, ChatScreen]

/** A screen that plays through example systems; tapping a tab shows that one and stops the autoplay. */
export function DeviceShowcase() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false)
  }, [])

  useEffect(() => {
    if (!auto) return
    const t = window.setTimeout(() => setActive((a) => (a + 1) % SCREENS.length), DWELL)
    return () => window.clearTimeout(t)
  }, [active, auto])

  const pick = useCallback((i: number) => {
    setAuto(false)
    setActive(i)
  }, [])

  return (
    <div className="kc-rise relative mx-auto mt-14 max-w-[980px]" style={{ animationDelay: "0.8s" }}>
      <div
        aria-hidden="true"
        className="absolute inset-x-[15%] bottom-[-10%] top-[10%] bg-[radial-gradient(closest-side,rgba(123,200,50,0.22),transparent)] blur-3xl"
      />
      <div className="relative rounded-[14px] border border-rule bg-[#0d0f0d] p-2.5 shadow-[0_40px_80px_-30px_#000]">
        <div aria-hidden="true" className="flex gap-1.5 px-1.5 pb-2.5 pt-1">
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
        </div>
        <div
          role="img"
          aria-label={`Example screen: ${TABS[active]}`}
          className="relative aspect-video overflow-hidden rounded-lg bg-screen text-[#1a1d1a]"
        >
          {SCREENS.map((Screen, i) => (
            <div
              key={TABS[i]}
              aria-hidden="true"
              data-active={i === active ? "" : undefined}
              className={cn(
                "absolute inset-0 p-[3%] transition-[opacity,transform] duration-700 ease-out-expo",
                i === active ? "opacity-100" : "scale-[1.02] opacity-0",
              )}
            >
              <Screen />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-[18px] flex flex-wrap justify-center gap-1.5">
        {TABS.map((t, i) => (
          <button
            key={t}
            type="button"
            aria-pressed={i === active}
            onClick={() => pick(i)}
            className={cn(
              "relative h-11 overflow-hidden px-3.5 text-sm shadow-[inset_0_0_0_1px_var(--color-rule)] transition-colors",
              i === active ? "text-snow" : "text-fog hover:text-snow",
            )}
          >
            {t}
            {i === active && (
              <span
                key={`${active}-${auto}`}
                aria-hidden="true"
                className={cn("absolute bottom-0 left-0 h-0.5 bg-leaf", auto ? "kc-tab-progress" : "w-full")}
                style={{ "--kc-dwell": `${DWELL}ms` } as React.CSSProperties}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
