import { FaqList } from "./faq-list"
import { Reveal } from "./reveal"

export const FAQS = [
  {
    q: "How much does it cost?",
    a: "It depends on what you need. Tell us about your business and we'll give you a clear price after the free demo. Usually less than the big POS companies.",
  },
  {
    q: "Can I see it working before I pay?",
    a: "Yes. We show you a working demo with your kind of products and prices first. The demo is free.",
  },
  {
    q: "Who looks after it after setup?",
    a: "We do. Our team is in Kandy, so you talk to the people who built your system.",
  },
  {
    q: "Can you change it to fit how we work?",
    a: "Yes. Everything is built for your business, not a one-size-fits-all package.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 pt-[76px] lg:pt-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="mx-auto max-w-[1200px] px-5">
        <Reveal className="mb-10 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fog">Questions</p>
          <h2 id="faq-title" className="mt-3 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Questions? Answered.
          </h2>
        </Reveal>
        <Reveal>
          <FaqList items={FAQS} />
        </Reveal>
      </div>
    </section>
  )
}
