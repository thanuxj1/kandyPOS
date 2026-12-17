import { ArrowRight, BarChart3, Bot, Globe, GraduationCap, LayoutDashboard, Monitor, Wrench, type LucideIcon } from "lucide-react"
import { whatsappLink } from "@/lib/site"
import { Reveal } from "./reveal"

const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Monitor, title: "POS & billing", text: "Fast billing for shops, cafes, restaurants and hotels." },
  { icon: BarChart3, title: "ERP & stock", text: "Stock, staff, branches and accounts in one place." },
  { icon: Globe, title: "Websites & online shops", text: "Websites and online shops that sync with your stock." },
  { icon: GraduationCap, title: "LMS", text: "Online classes, results and payments for schools and tutors." },
  { icon: LayoutDashboard, title: "CMS & admin panels", text: "Change your own site and data without calling anyone." },
  { icon: Bot, title: "WhatsApp AI agents", text: "Answers customers and takes bookings, day and night." },
  { icon: Wrench, title: "Custom software", text: "Something else? If your business needs it, we build it." },
]

const card =
  "flex min-h-[220px] shrink-0 snap-center flex-col gap-2.5 border border-rule p-[22px] max-lg:w-[74%] max-lg:max-w-[320px] lg:border-0"

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 pt-[76px] lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <Reveal className="mb-10 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fog">What we build</p>
          <h2 id="services-title" className="mt-3 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Everything your business runs on.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[52ch] text-fog">
            Pick one, or let one team build the whole thing so it all works together.
          </p>
        </Reveal>

        <Reveal>
          <ul className="kc-no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 pt-1 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-px lg:overflow-visible lg:border lg:border-rule lg:bg-rule lg:p-0">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <li key={title} className={`${card} bg-night transition-colors duration-300 hover:bg-night-2`}>
                <span className="grid h-11 w-11 place-items-center bg-panel text-leaf shadow-[inset_0_0_0_1px_var(--color-rule)]">
                  <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">{title}</h3>
                <p className="text-[15px] text-fog">{text}</p>
              </li>
            ))}
            <li className={`${card} bg-leaf text-leaf-ink`}>
              <a
                href={whatsappLink("Hi KandyCoder! I'm not sure what I need. Can you help?")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col gap-2.5"
              >
                <span className="grid h-11 w-11 place-items-center bg-leaf-ink text-leaf">
                  <ArrowRight className="h-[22px] w-[22px]" aria-hidden="true" />
                </span>
                <span className="mt-2 font-display text-xl font-semibold tracking-[-0.02em]">Not sure what you need?</span>
                <span className="text-[15px] text-leaf-deep">Tell us about your day. We&apos;ll suggest what helps.</span>
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
