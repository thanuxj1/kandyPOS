import Image from "next/image"
import { Reveal } from "./reveal"

const CLIENTS = [
  { name: "Regent Heights", logo: "/clients/regent-heights.webp", width: 480, height: 282 },
  { name: "Food House", logo: "/clients/food-house.webp", width: 320, height: 320 },
  { name: "DataLog", logo: "/clients/datalog.webp", width: 306, height: 320 },
]

/** One slim row under the hero: a short line on the left, small logo tiles on the right. */
export function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="scroll-mt-16">
      <Reveal className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 pt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:pt-14">
        <h2 id="clients-title" className="text-center font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] sm:text-left sm:text-xl lg:text-2xl">
          Businesses we work with
          <span className="block text-fog">in and around Kandy</span>
        </h2>
        <ul className="grid grid-cols-3 gap-2.5 sm:flex sm:shrink-0">
          {CLIENTS.map((c) => (
            <li key={c.name} className="grid h-[76px] place-items-center bg-white px-3 transition-transform duration-300 ease-out-expo hover:-translate-y-1 sm:w-[118px] lg:h-[84px] lg:w-[168px]">
              <Image src={c.logo} alt={c.name} title={c.name} width={c.width} height={c.height} className="h-[60px] w-auto max-w-full object-contain lg:h-[68px]" />
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
