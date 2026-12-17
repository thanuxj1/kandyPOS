"use client"

import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react"
import {
  BarChart3,
  Bean,
  BookOpen,
  Candy,
  Coffee,
  Croissant,
  Droplet,
  Egg,
  Milk,
  Wheat,
  Bot,
  CalendarDays,
  CheckCheck,
  ClipboardList,
  CreditCard,
  GraduationCap,
  Heart,
  LayoutGrid,
  Minus,
  Package,
  Phone,
  Plus,
  Printer,
  ScanLine,
  Search,
  Settings,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Users,
  Video,
} from "lucide-react"
import { cn } from "@/lib/utils"

const DWELL = 5200

const TABS = ["POS & billing", "Online shop", "LMS", "WhatsApp AI"] as const

/** Fades a line in after `step` beats once its screen is showing, so each screen plays like a short clip. */
function Step({ step, className, children }: { step: number; className?: string; children: ReactNode }) {
  return (
    <div className={cn("kc-msg", className)} style={{ transitionDelay: `${0.35 + step * 0.55}s` }}>
      {children}
    </div>
  )
}

function Rail({ icons, active, dark }: { icons: typeof Package[]; active: number; dark?: boolean }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-[1.1em] py-[1.2em]",
        dark ? "bg-[#151815] text-[#7d867b]" : "border-r border-screen-line bg-white text-[#8a9287]",
      )}
    >
      <span className="mb-[0.4em] grid size-[2.2em] place-items-center rounded-[0.5em] bg-leaf font-bold text-leaf-ink">K</span>
      {icons.map((Icon, i) => (
        <span
          key={i}
          className={cn(
            "grid size-[2.2em] place-items-center rounded-[0.5em]",
            i === active && (dark ? "bg-white/10 text-white" : "bg-[#eef6e6] text-[#3f7a12]"),
          )}
        >
          <Icon className="size-[1.15em]" strokeWidth={2} />
        </span>
      ))}
    </div>
  )
}

function PosScreen() {
  const items: [string, string, number, typeof Package, string][] = [
    ["Ceylon tea 400g", "Rs 1,240", 24, Coffee, "bg-[#efe6da] text-[#7a5532]"],
    ["Basmati rice 5kg", "Rs 2,950", 9, Wheat, "bg-[#f3eedd] text-[#8a7228]"],
    ["Fresh milk 1L", "Rs 520", 31, Milk, "bg-[#e4edf5] text-[#3f6a92]"],
    ["White sugar 1kg", "Rs 310", 40, Candy, "bg-[#f3e4ea] text-[#9a4a6a]"],
    ["Sandwich bread", "Rs 260", 12, Croissant, "bg-[#f3e9dc] text-[#94622a]"],
    ["Eggs (10)", "Rs 590", 18, Egg, "bg-[#f4efe2] text-[#8b7a45]"],
    ["Red dhal 1kg", "Rs 420", 22, Bean, "bg-[#f4e3dc] text-[#a24f2e]"],
    ["Coconut oil 1L", "Rs 980", 7, Droplet, "bg-[#e7f0dc] text-[#4f7a22]"],
  ]
  const bill: [string, string, string][] = [
    ["Ceylon tea 400g", "2", "Rs 2,480"],
    ["Fresh milk 1L", "1", "Rs 520"],
    ["Eggs (10)", "1", "Rs 590"],
    ["White sugar 1kg", "2", "Rs 620"],
    ["Sandwich bread", "1", "Rs 260"],
  ]
  return (
    <div className="grid h-full grid-cols-[auto_1fr_34%] bg-[#f6f7f4]">
      <Rail icons={[LayoutGrid, ShoppingCart, Package, Users, BarChart3, Settings]} active={1} dark />
      <div className="flex min-w-0 flex-col gap-[1em] p-[1.3em]">
        <div className="flex items-center gap-[0.8em]">
          <div className="flex flex-1 items-center gap-[0.6em] rounded-[0.5em] border border-screen-line bg-white px-[0.8em] py-[0.55em] text-[#8a9287]">
            <Search className="size-[1.1em]" />
            Search items or scan barcode
            <ScanLine className="ml-auto size-[1.1em]" />
          </div>
          <span className="whitespace-nowrap text-[#5c645a]">Cashier: Nimal</span>
        </div>
        <div className="flex gap-[0.5em]">
          {["All", "Groceries", "Dairy", "Bakery", "Household"].map((c, i) => (
            <span
              key={c}
              className={cn(
                "rounded-full px-[0.9em] py-[0.3em] font-medium",
                i === 0 ? "bg-[#1a1d1a] text-white" : "border border-screen-line bg-white text-[#5c645a]",
              )}
            >
              {c}
            </span>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-4 content-start gap-[0.7em]">
          {items.map(([name, price, stock, Icon, tint], i) => (
            <div
              key={name}
              className={cn(
                "flex flex-col gap-[0.25em] rounded-[0.6em] border bg-white p-[0.7em]",
                i === 0 || i === 2 || i === 3 || i === 4 || i === 5 ? "border-leaf shadow-[0_0_0_1px_var(--color-leaf)]" : "border-screen-line",
              )}
            >
              <span className={cn("mb-[0.3em] grid aspect-[5/3] place-items-center rounded-[0.4em]", tint)}>
                <Icon className="size-[2em]" strokeWidth={1.5} />
              </span>
              <span className="truncate font-medium">{name}</span>
              <span className="flex justify-between">
                <b>{price}</b>
                <span className={stock < 10 ? "text-[#b4541c]" : "text-[#8a9287]"}>{stock} left</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col border-l border-screen-line bg-white p-[1.3em]">
        <div className="flex items-baseline justify-between">
          <b className="text-[1.15em]">Bill #0241</b>
          <span className="text-[#8a9287]">Walk-in</span>
        </div>
        <div className="mt-[0.8em] grid gap-[0.2em]">
          {bill.map(([name, qty, total], i) => (
            <Step key={name} step={i} className="flex items-center justify-between border-b border-screen-line py-[0.45em]">
              <span className="min-w-0">
                <span className="block truncate font-medium">{name}</span>
                <span className="mt-[0.2em] flex items-center gap-[0.5em] text-[#5c645a]">
                  <Minus className="size-[0.9em]" /> {qty} <Plus className="size-[0.9em]" />
                </span>
              </span>
              <b className="whitespace-nowrap">{total}</b>
            </Step>
          ))}
        </div>
        <Step step={5} className="mt-auto grid gap-[0.35em]">
          <span className="flex justify-between text-[#5c645a]">
            Subtotal <span>Rs 4,470</span>
          </span>
          <span className="flex justify-between text-[#5c645a]">
            Discount <span>- Rs 90</span>
          </span>
          <span className="flex justify-between border-t border-screen-line pt-[0.5em] text-[1.35em] font-bold">
            Total <span>Rs 4,380</span>
          </span>
          <span className="mt-[0.4em] grid grid-cols-2 gap-[0.5em]">
            <span className="flex items-center justify-center gap-[0.4em] rounded-[0.5em] border border-screen-line py-[0.6em] font-medium">
              <CreditCard className="size-[1em]" /> Card
            </span>
            <span className="flex items-center justify-center gap-[0.4em] rounded-[0.5em] bg-leaf py-[0.6em] font-semibold text-leaf-ink">
              <Printer className="size-[1em]" /> Cash &amp; print
            </span>
          </span>
        </Step>
      </div>
    </div>
  )
}

function ShopScreen() {
  const products: [string, string, string][] = [
    ["Linen shirt", "Rs 3,900", "from-[#dfe9d5] to-[#c3d8b0]"],
    ["Batik sarong", "Rs 2,450", "from-[#ece1d2] to-[#d9c4a8]"],
    ["Denim jacket", "Rs 6,200", "from-[#d6e1ec] to-[#adc2d8]"],
    ["Kids frock", "Rs 1,850", "from-[#efd9e2] to-[#dbb2c3]"],
  ]
  return (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-[1.6em] border-b border-screen-line px-[1.8em] py-[0.9em]">
        <b className="text-[1.25em] tracking-[-0.02em]">Lanka Threads</b>
        <span className="flex gap-[1.3em] text-[#5c645a]">
          <span className="font-semibold text-[#1a1d1a]">New in</span>
          <span>Men</span>
          <span>Women</span>
          <span>Kids</span>
        </span>
        <span className="ml-auto flex items-center gap-[1em] text-[#5c645a]">
          <Search className="size-[1.2em]" />
          <span className="relative">
            <ShoppingBag className="size-[1.25em] text-[#1a1d1a]" />
            <Step step={2} className="absolute -right-[0.7em] -top-[0.6em]">
              <span className="grid size-[1.3em] place-items-center rounded-full bg-leaf text-[0.8em] font-bold text-leaf-ink">1</span>
            </Step>
          </span>
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-[1.1em] p-[1.8em]">
        <div className="flex items-end justify-between">
          <div>
            <span className="text-[#8a9287]">December collection</span>
            <b className="block text-[1.7em] leading-tight tracking-[-0.02em]">New arrivals</b>
          </div>
          <span className="rounded-full border border-screen-line px-[1em] py-[0.35em] text-[#5c645a]">Sort: Newest</span>
        </div>
        <div className="grid grid-cols-4 gap-[1em]">
          {products.map(([name, price, grad], i) => (
            <div key={name} className="flex flex-col gap-[0.4em]">
              <div className={cn("relative grid aspect-[4/5] place-items-center rounded-[0.6em] bg-gradient-to-br", grad)}>
                <Shirt className="size-[3.2em] text-white/80" strokeWidth={1.25} />
                <Heart className="absolute right-[0.7em] top-[0.7em] size-[1.1em] text-[#1a1d1a]/50" />
                {i === 0 && (
                  <span className="absolute left-[0.7em] top-[0.7em] rounded-full bg-white px-[0.6em] py-[0.15em] text-[0.85em] font-semibold">
                    New
                  </span>
                )}
              </div>
              <span className="font-medium">{name}</span>
              <span className="flex items-center justify-between">
                <b>{price}</b>
                {i === 0 ? (
                  <Step step={1}>
                    <span className="rounded-full bg-[#1a1d1a] px-[0.8em] py-[0.25em] text-[0.9em] font-semibold text-white">Added ✓</span>
                  </Step>
                ) : (
                  <Plus className="size-[1.1em] text-[#5c645a]" />
                )}
              </span>
            </div>
          ))}
        </div>
        <Step step={3} className="mt-auto flex items-center justify-between rounded-[0.6em] bg-[#f3f7ee] px-[1.1em] py-[0.8em]">
          <span>
            <b>1 item</b> <span className="text-[#5c645a]">· Linen shirt, size M</span>
          </span>
          <span className="rounded-[0.5em] bg-[#25d366] px-[1em] py-[0.45em] font-semibold text-[#0b2e16]">Order on WhatsApp</span>
        </Step>
      </div>
    </div>
  )
}

function LmsScreen() {
  const courses: [string, string, string, string][] = [
    ["Grade 10 Maths", "Mr. Perera · 24 lessons", "78%", "bg-[#e3efd6]"],
    ["English Speaking", "Ms. Silva · 16 lessons", "52%", "bg-[#dde7f1]"],
    ["ICT for O/L", "Mr. Fernando · 30 lessons", "91%", "bg-[#f1e7d9]"],
    ["Science", "Mrs. Jayasinghe · 20 lessons", "64%", "bg-[#ebdff0]"],
  ]
  return (
    <div className="grid h-full grid-cols-[auto_1fr] bg-[#f6f7f4]">
      <Rail icons={[LayoutGrid, BookOpen, Video, ClipboardList, CalendarDays, Settings]} active={1} />
      <div className="flex min-w-0 flex-col gap-[1.1em] p-[1.5em]">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[#8a9287]">Good afternoon</span>
            <b className="block text-[1.5em] leading-tight tracking-[-0.02em]">Kavindi&apos;s classes</b>
          </div>
          <span className="grid size-[2.3em] place-items-center rounded-full bg-[#1a1d1a] font-semibold text-white">KD</span>
        </div>
        <div className="grid grid-cols-3 gap-[0.8em]">
          {[
            ["Enrolled", "4 courses"],
            ["This term", "82% avg"],
            ["Fees", "Paid ✓"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[0.6em] border border-screen-line bg-white px-[1em] py-[0.7em]">
              <span className="text-[#8a9287]">{k}</span>
              <b className="block text-[1.25em]">{v}</b>
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[1.6fr_1fr] gap-[0.9em]">
          <div className="grid content-start gap-[0.6em]">
            {courses.map(([name, meta, w, tint]) => (
              <div key={name} className="flex items-center gap-[0.9em] rounded-[0.6em] border border-screen-line bg-white p-[0.8em]">
                <span className={cn("grid size-[2.6em] shrink-0 place-items-center rounded-[0.5em]", tint)}>
                  <GraduationCap className="size-[1.3em]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex justify-between font-semibold">
                    {name} <span className="font-normal text-[#5c645a]">{w}</span>
                  </span>
                  <span className="block truncate text-[#8a9287]">{meta}</span>
                  <span className="mt-[0.4em] block h-[0.4em] overflow-hidden rounded-full bg-[#e9ece5]">
                    <i className="kc-bar-fill block h-full rounded-full bg-leaf" style={{ "--w": w } as CSSProperties} />
                  </span>
                </span>
              </div>
            ))}
          </div>
          <Step step={1} className="flex flex-col rounded-[0.6em] bg-[#1a1d1a] p-[1em] text-white">
            <span className="flex items-center gap-[0.4em] text-[#9be04f]">
              <span className="size-[0.55em] rounded-full bg-[#ff5b4f]" /> Live in 10 min
            </span>
            <b className="mt-[0.5em] text-[1.2em] leading-snug">Maths: Algebra revision</b>
            <span className="mt-[0.3em] text-[#a2aaa0]">Today · 4:00 PM · Zoom</span>
            <span className="mt-[0.9em] flex items-center justify-center gap-[0.4em] rounded-[0.5em] bg-leaf py-[0.6em] font-semibold text-leaf-ink">
              <Video className="size-[1.1em]" /> Join class
            </span>
            <span className="mt-auto border-t border-white/10 pt-[0.8em] text-[#a2aaa0]">Homework due</span>
            {[
              ["Algebra worksheet", "Fri"],
              ["Essay: My village", "Mon"],
            ].map(([t, d]) => (
              <span key={t} className="mt-[0.4em] flex justify-between">
                {t} <span className="text-[#a2aaa0]">{d}</span>
              </span>
            ))}
          </Step>
        </div>
      </div>
    </div>
  )
}

function ChatScreen() {
  const msgs: [string, boolean, string][] = [
    ["Do you do bridal makeup?", false, "9:40"],
    ["Yes! Bridal packages include a trial session. Shall I send the price list?", true, "9:40"],
    ["Hi, can I book a haircut for Saturday?", false, "9:41"],
    ["Hi! Saturday has 10:30 AM and 2:00 PM free with Dilini. Which one suits you?", true, "9:41"],
    ["10:30 please", false, "9:42"],
    ["Booked ✓ Haircut, Sat 10:30 AM with Dilini. We'll remind you the day before.", true, "9:42"],
  ]
  const bookings: [string, string, string][] = [
    ["9:00", "Sachini R.", "Hair colour"],
    ["10:30", "New: WhatsApp", "Haircut"],
    ["11:45", "Ishara M.", "Facial"],
    ["2:00", "Tharushi P.", "Bridal trial"],
    ["3:30", "Nadeesha K.", "Manicure"],
    ["4:45", "Ruwani S.", "Hair spa"],
  ]
  return (
    <div className="grid h-full grid-cols-[1.25fr_1fr] bg-[#f6f7f4]">
      <div className="flex min-w-0 flex-col bg-[#efeae2]">
        <div className="flex items-center gap-[0.8em] bg-[#075e54] px-[1.2em] py-[0.8em] text-white">
          <span className="grid size-[2.3em] place-items-center rounded-full bg-[#d9fdd3] font-bold text-[#075e54]">GS</span>
          <span className="flex-1">
            <b className="block">Glow Salon Kandy</b>
            <span className="text-[0.9em] text-white/75">online</span>
          </span>
          <Video className="size-[1.2em]" />
          <Phone className="size-[1.1em]" />
        </div>
        <div className="flex flex-1 flex-col justify-end gap-[0.6em] p-[1.2em]">
          <span className="self-center rounded-[0.5em] bg-white px-[0.8em] py-[0.25em] text-[0.85em] text-[#667781]">TODAY</span>
          {msgs.map(([text, me, time], i) => (
            <Step
              key={text}
              step={i}
              className={cn(
                "max-w-[80%] rounded-[0.6em] px-[0.8em] py-[0.5em] shadow-[0_1px_0_rgba(0,0,0,0.08)]",
                me ? "self-end rounded-tr-none bg-[#d9fdd3]" : "self-start rounded-tl-none bg-white",
              )}
            >
              {me && (
                <span className="mb-[0.2em] flex items-center gap-[0.3em] text-[0.85em] font-semibold text-[#128c7e]">
                  <Bot className="size-[1em]" /> AI assistant
                </span>
              )}
              {text}
              <span className="ml-[0.6em] inline-flex items-center gap-[0.2em] align-bottom text-[0.8em] text-[#667781]">
                {time}
                {me && <CheckCheck className="size-[1.1em] text-[#53bdeb]" />}
              </span>
            </Step>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-[0.8em] border-l border-screen-line p-[1.3em]">
        <div className="flex items-baseline justify-between">
          <b className="text-[1.2em]">Saturday bookings</b>
          <span className="text-[#8a9287]">Dilini</span>
        </div>
        <div className="grid gap-[0.5em]">
          {bookings.map(([time, who, what]) => {
            const isNew = who.startsWith("New")
            const row = (
              <div
                className={cn(
                  "flex items-center gap-[0.8em] rounded-[0.5em] border bg-white px-[0.8em] py-[0.6em]",
                  isNew ? "border-leaf shadow-[0_0_0_1px_var(--color-leaf)]" : "border-screen-line",
                )}
              >
                <b className="w-[3em]">{time}</b>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{isNew ? "Customer via WhatsApp" : who}</span>
                  <span className="text-[#8a9287]">{what}</span>
                </span>
                {isNew && <span className="rounded-full bg-[#eef6e6] px-[0.6em] py-[0.15em] text-[0.85em] font-semibold text-[#3f7a12]">New</span>}
              </div>
            )
            return isNew ? (
              <Step key={time} step={5}>
                {row}
              </Step>
            ) : (
              <div key={time}>{row}</div>
            )
          })}
        </div>
        <Step step={5} className="mt-auto rounded-[0.5em] bg-[#1a1d1a] px-[0.9em] py-[0.7em] text-white">
          <span className="text-[#a2aaa0]">Booked by the AI today</span>
          <b className="block text-[1.4em]">14 appointments</b>
        </Step>
      </div>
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
    <div className="kc-rise relative mx-auto mt-14 max-w-[1040px]" style={{ animationDelay: "0.8s" }}>
      <div
        aria-hidden="true"
        className="absolute inset-x-[15%] bottom-[-10%] top-[10%] bg-[radial-gradient(closest-side,rgba(123,200,50,0.22),transparent)] blur-3xl"
      />
      <div className="relative rounded-[14px] border border-rule bg-[#0d0f0d] p-2 shadow-[0_40px_80px_-30px_#000] sm:p-2.5">
        <div aria-hidden="true" className="flex items-center gap-1.5 px-1.5 pb-2 pt-0.5">
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
          <i className="h-2.5 w-2.5 rounded-full bg-rule" />
        </div>
        <div
          role="img"
          aria-label={`Example screen: ${TABS[active]}`}
          className="relative aspect-[16/10] overflow-hidden rounded-lg bg-screen text-left text-[#1a1d1a] [container-type:inline-size]"
        >
          {SCREENS.map((Screen, i) => (
            <div
              key={TABS[i]}
              aria-hidden="true"
              data-active={i === active ? "" : undefined}
              className={cn(
                "absolute inset-0 text-[clamp(5px,1.32cqw,13px)] leading-[1.35] transition-[opacity,transform] duration-700 ease-out-expo",
                i === active ? "opacity-100" : "pointer-events-none scale-[1.02] opacity-0",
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
                style={{ "--kc-dwell": `${DWELL}ms` } as CSSProperties}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
