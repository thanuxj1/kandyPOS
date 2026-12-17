const STEPS = [
  {
    t: "Send your order",
    d: "Tick what you need above, or just call us. Tell us how your business works today.",
  },
  {
    t: "Free demo",
    d: "We show you a working system with your kind of products and prices, before you pay anything.",
  },
  {
    t: "We build and set up",
    d: "Shaped to your business, installed on your devices, and your staff trained in person.",
  },
  {
    t: "We stay nearby",
    d: "Our team is in Kandy. When something needs changing, you talk to the people who built it.",
  },
]

/** Four stubs on one perforated strip: the steps from order to working software. */
export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="scroll-mt-4 bg-cover">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
        <h2 id="how-heading" className="max-w-[48rem] font-brand text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.92] text-paper [text-wrap:balance]">
          From your order to software that runs your day.
        </h2>

        <ol className="mt-12 grid bg-paper text-ink md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.t}
              className="relative px-6 pb-8 pt-6 md:[&:nth-child(odd)]:stub-perf xl:[&:not(:last-child)]:stub-perf"
            >
              {/* Tear line between stubs: across on phones, between rows on tablets */}
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className={`perforation absolute inset-x-0 top-0 -translate-y-1/2 [--hole:var(--color-cover)] xl:hidden ${i < 2 ? "md:hidden" : ""}`}
                />
              )}
              <span className="font-hand text-[44px] leading-none text-carbon" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-2 font-brand text-[28px] font-bold uppercase leading-none">{s.t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/75">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
