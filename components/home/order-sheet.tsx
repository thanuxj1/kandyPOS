"use client"

import { useEffect, useId, useState } from "react"
import { SERVICES, type ServiceId } from "@/lib/services"
import { whatsappLink } from "@/lib/site"

const BUSINESS_TYPES = [
  "Shop or supermarket",
  "Cafe or restaurant",
  "Hotel or guest house",
  "Hardware store",
  "Salon or spa",
  "Clothing shop",
  "School or tuition class",
  "Pharmacy",
  "Company with branches",
]

function buildMessage(picked: ServiceId[], name: string, business: string) {
  const lines = SERVICES.filter((s) => picked.includes(s.id)).map((s) => `- ${s.line}`)
  return [
    "Hi KandyCoder! I'd like a free demo.",
    name.trim() && `Name: ${name.trim()}`,
    business.trim() && `Business: ${business.trim()}`,
    lines.length ? `I'm interested in:\n${lines.join("\n")}` : "I'd like to talk about software for my business.",
  ]
    .filter(Boolean)
    .join("\n")
}

/** A hand-drawn tick, drawn in carbon-blue pen when a line is chosen. */
function PenTick({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 28 24" className="absolute -left-1 -top-2 h-8 w-8 overflow-visible text-carbon" aria-hidden="true">
      <path
        d="M3 13 C6 15 8 18 10 21 C14 13 19 6 26 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
        style={{ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1 }}
      />
    </svg>
  )
}

export function OrderSheet() {
  const [picked, setPicked] = useState<ServiceId[]>([])
  const [name, setName] = useState("")
  const [business, setBusiness] = useState("")
  const [date, setDate] = useState("")
  const [sent, setSent] = useState(false)
  const listId = useId()

  useEffect(() => {
    setDate(
      new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" }),
    )
  }, [])

  const toggle = (id: ServiceId) => {
    setSent(false)
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  }

  const message = buildMessage(picked, name, business)
  const href = whatsappLink(message)

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:mx-0">
      {/* The pink duplicate sheet lying under the top sheet */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-2.5 translate-y-3 rotate-[0.8deg] bg-duplicate sm:translate-x-3.5 sm:translate-y-4"
      />

      <form
        className="paper relative bg-paper text-ink"
        onSubmit={(e) => {
          e.preventDefault()
          // "noopener" makes window.open return null even on success, so cut the opener by hand.
          const win = window.open(href, "_blank")
          if (win) win.opener = null
          // In-app browsers (Facebook, Instagram) often block new tabs: open WhatsApp here instead.
          else window.location.href = href
          setSent(true)
        }}
        aria-labelledby="order-title"
      >
        <div
          aria-hidden="true"
          className={`perforation origin-left [--hole:var(--color-cover)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            sent ? "-translate-y-4 -rotate-2 opacity-0" : ""
          }`}
        />

        <div className="relative px-5 pb-6 pt-4 sm:px-9 sm:pb-8">
          <div className="flex items-end justify-between gap-4 border-b-2 border-carbon pb-3">
            <h2 id="order-title" className="font-brand text-[26px] font-bold uppercase leading-none text-carbon sm:text-[30px]">
              Order <span className="font-semibold">No.</span> 0001
            </h2>
            <p className="text-right text-xs uppercase tracking-wider text-ink/70">
              KandyCoder · Kandy
              <span className="block font-hand text-xl normal-case tracking-normal text-carbon" suppressHydrationWarning>
                {date || " "}
              </span>
            </p>
          </div>

          <fieldset>
            <legend className="sr-only">What do you need? Tick all that apply.</legend>
            <ul>
              {SERVICES.map((s, i) => {
                const on = picked.includes(s.id)
                return (
                  <li key={s.id} className="ruled">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={on}
                      onClick={() => toggle(s.id)}
                      className="group grid min-h-[48px] w-full grid-cols-[22px_28px_1fr] items-center gap-x-2 py-1.5 text-left sm:min-h-[50px] sm:grid-cols-[24px_32px_1fr_auto]"
                    >
                      <span className="text-sm tabular-nums text-ink/70">{i + 1}</span>
                      <span className="relative block h-[18px] w-[18px] border-[1.5px] border-ink/70 bg-paper transition-colors group-hover:border-carbon">
                        <PenTick on={on} />
                      </span>
                      <span
                        className={`font-hand text-[25px] leading-tight transition-colors sm:text-[28px] ${
                          on ? "text-carbon" : "text-carbon/80 group-hover:text-carbon"
                        }`}
                      >
                        {s.line}
                      </span>
                      <span className="col-start-3 -mt-1 text-[13px] text-ink/70 sm:col-start-4 sm:mt-0 sm:text-right sm:text-sm">
                        {s.note}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </fieldset>

          <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-ink/70">Your name</span>
              <input
                value={name}
                onChange={(e) => {
                  setSent(false)
                  setName(e.target.value)
                }}
                autoComplete="name"
                placeholder="Write your name"
                className="mt-0.5 block h-11 w-full border-0 border-b-2 border-ink/80 bg-transparent px-0 font-hand text-[26px] text-carbon placeholder:font-sans placeholder:text-base placeholder:text-ink/70 focus:border-carbon focus:outline-none focus-visible:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-wider text-ink/70">Your business</span>
              <input
                value={business}
                onChange={(e) => {
                  setSent(false)
                  setBusiness(e.target.value)
                }}
                list={listId}
                placeholder="e.g. Cafe or restaurant"
                className="mt-0.5 block h-11 w-full border-0 border-b-2 border-ink/80 bg-transparent px-0 font-hand text-[26px] text-carbon placeholder:font-sans placeholder:text-base placeholder:text-ink/70 focus:border-carbon focus:outline-none focus-visible:outline-none"
              />
              <datalist id={listId}>
                {BUSINESS_TYPES.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </label>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t-2 border-ink pt-4">
            <div>
              <p className="font-brand text-2xl font-bold uppercase leading-none">Demo &amp; quote</p>
              <p className="mt-1 text-sm text-ink/70" aria-live="polite">
                {picked.length === 0
                  ? "Tap the lines you need above."
                  : `${picked.length} ${picked.length === 1 ? "line" : "lines"} ticked`}
              </p>
            </div>
            <span
              className="stamp -rotate-6 border-[3px] border-carbon px-3 py-1 font-brand text-[26px] font-extrabold uppercase leading-none tracking-wide text-carbon/90"
              aria-label={sent ? "Sent to WhatsApp" : "Free"}
            >
              {sent ? "Sent" : "Free"}
            </span>
          </div>

          <button
            type="submit"
            className="group mt-5 flex h-14 w-full items-center justify-center gap-3 bg-ink px-6 text-lg font-bold text-paper transition-colors hover:bg-ink-lift active:translate-y-px"
          >
            <span className="h-3 w-3 rounded-full bg-leaf transition-transform group-hover:scale-125" aria-hidden="true" />
            {sent ? "Open WhatsApp again" : "Send order on WhatsApp"}
          </button>
          <p className="mt-2.5 text-center text-sm text-ink/70">
            Opens WhatsApp with your order filled in. Nothing is sent until you press send there.
          </p>
        </div>
      </form>

      {/* The carbon copy: what the WhatsApp message will say, pressed through onto the pink duplicate */}
      <div className="relative mx-2 bg-duplicate px-5 pb-5 pt-4 sm:mx-3.5 sm:px-9">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/85">Carbon copy · your WhatsApp message</p>
        <p className="mt-2 whitespace-pre-line font-hand text-[22px] leading-snug text-carbon sm:text-2xl" aria-live="polite">
          {message}
        </p>
      </div>
    </div>
  )
}
