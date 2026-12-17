import { MapPin, WifiOff, Layers, MessageCircle } from "lucide-react"

const POINTS = [
  {
    icon: MapPin,
    title: "Local team in Kandy",
    text: "We set up, train your staff and support you in person, not from overseas.",
  },
  {
    icon: WifiOff,
    title: "Works online and offline",
    text: "Billing keeps running when the internet drops, and syncs when it is back.",
  },
  {
    icon: Layers,
    title: "One system for everything",
    text: "POS, stock, accounts and online orders in one place, instead of five apps.",
  },
  {
    icon: MessageCircle,
    title: "Help on WhatsApp",
    text: "Message us any time. Real people answer, in Sinhala or English.",
  },
]

/** Short benefit strip under the hero: quick reasons to choose KandyCoder. */
export function WhyKandyCoder() {
  return (
    <section aria-labelledby="why-heading" className="relative px-4 pb-6 sm:pb-10">
      <h2 id="why-heading" className="sr-only">
        Why businesses in Kandy choose KandyCoder
      </h2>
      <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {POINTS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
            <Icon className="mb-3 h-5 w-5 text-[#7bc832]" aria-hidden="true" />
            <h3 className="text-[15px] font-semibold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
