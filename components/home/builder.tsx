import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

/** The person behind the work, with their real CV pages. Sits after the steps: who actually does them. */
export function Builder() {
  return (
    <section id="builder" aria-labelledby="builder-title" className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pt-[76px] lg:pt-24">
      <a
        href="/thanuja-weerasekara-cv.pdf"
        target="_blank"
        rel="noopener"
        className="group grid overflow-hidden bg-leaf text-leaf-ink sm:grid-cols-[1fr_1fr]"
      >
        <div className="flex flex-col items-start p-6 sm:p-8 lg:p-10">
          <h2 id="builder-title" className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Built by Thanuja Weerasekara.
          </h2>
          <span className="mt-3 max-w-[38ch] text-base text-leaf-deep">
            You deal directly with the person who builds your system, from the first demo to support.
          </span>
          <span className="mt-6 inline-flex h-12 items-center gap-2 bg-leaf-ink px-6 font-semibold text-snow sm:mt-auto">
            View my CV
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
        <span aria-hidden="true" className="relative block h-[190px] sm:h-[270px] lg:h-[300px]">
          <Image
            src="/clients/cv-2.webp"
            alt=""
            width={820}
            height={1161}
            className="absolute left-[34%] top-9 w-[52%] rotate-[7deg] shadow-[0_20px_40px_-10px_rgba(15,20,12,0.55)] transition-transform duration-700 ease-out-expo group-hover:rotate-[10deg]"
          />
          <Image
            src="/clients/cv-1.webp"
            alt=""
            width={820}
            height={1161}
            className="absolute left-[14%] top-6 w-[52%] -rotate-[4deg] shadow-[0_20px_40px_-10px_rgba(15,20,12,0.55)] transition-transform duration-700 ease-out-expo group-hover:-translate-y-3 group-hover:-rotate-[6deg]"
          />
        </span>
      </a>
    </section>
  )
}
