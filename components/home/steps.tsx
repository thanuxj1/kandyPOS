import { Reveal } from "./reveal"

const STEPS = [
  { title: "Message us", text: "Tell us what you sell and how your day works." },
  { title: "Free demo", text: "See a working system with your products, before you pay." },
  { title: "We build & set up", text: "Installed at your place. Your staff trained in person." },
  { title: "We stay nearby", text: "Need a change? Talk to the people who built it." },
]

/** Four steps on a line that draws itself, and numbers that light up in turn, as it scrolls into view. */
export function Steps() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 pt-[76px] lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <Reveal className="mb-10 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fog">How it works</p>
          <h2 id="how-title" className="mx-auto mt-3 max-w-[20ch] font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            From one message to software that runs your day.
          </h2>
        </Reveal>

        <Reveal as="ol" className="group/steps relative grid gap-7 pl-16 lg:grid-cols-4 lg:gap-5 lg:pl-0">
          <li aria-hidden="true" className="absolute bottom-0 left-[21px] top-0 w-0.5 bg-rule lg:left-0 lg:right-0 lg:top-[21px] lg:h-0.5 lg:w-auto">
            <i className="block h-0 w-full bg-leaf transition-[height] duration-[1600ms] ease-out-expo group-data-[in]/steps:h-full lg:h-full lg:w-0 lg:transition-[width] lg:group-data-[in]/steps:w-full" />
          </li>
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                className="absolute -left-16 top-0 grid h-11 w-11 place-items-center bg-night font-semibold shadow-[inset_0_0_0_2px_var(--color-rule)] transition-[box-shadow,color] duration-500 group-data-[in]/steps:text-leaf group-data-[in]/steps:shadow-[inset_0_0_0_2px_var(--color-leaf)] lg:static"
                style={{ transitionDelay: `${i * 400}ms` }}
              >
                {i + 1}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.02em] lg:mt-[18px]">{s.title}</h3>
              <p className="mt-1.5 text-[15px] text-fog">{s.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
