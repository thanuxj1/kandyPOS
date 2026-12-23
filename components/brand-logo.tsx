"use client"

import { cn } from "@/lib/utils"
import { useChristmasSeason } from "@/lib/season"

type BrandLogoProps = {
  className?: string
  /** "gradient" = white fading to brand green (default), "white" = solid white for coloured backgrounds */
  variant?: "gradient" | "white"
  /** Show a small Santa hat on the K during the Christmas season */
  festive?: boolean
  /** On hover, roll the wordmark over to the maker's name. At rest the logo is unchanged. */
  showMaker?: boolean
}

const MAKER = "Thanuja Weerasekara"
const STOPS: [number, number[]][] = [
  [0, [255, 255, 255]],
  [0.12, [255, 255, 255]],
  [0.45, [201, 230, 166]],
  [1, [123, 200, 50]],
]

/** The logo gradient's colour at a point from 0 to 1, so separate letters still read as one gradient. */
function gradientAt(t: number) {
  const i = Math.max(1, STOPS.findIndex(([at]) => at >= t))
  const [a, from] = STOPS[i - 1]
  const [b, to] = STOPS[i]
  return `rgb(${from.map((c, k) => Math.round(c + ((to[k] - c) * (t - a)) / (b - a))).join(" ")})`
}

function MakerName() {
  return (
    <span aria-hidden="true" className="absolute left-0 top-0 whitespace-pre">
      {[...MAKER].map((letter, i) => (
        <span
          key={i}
          className="inline-block translate-y-[115%] whitespace-pre transition-transform duration-500 ease-out-expo group-hover/logo:translate-y-0 group-hover/logo:[transition-delay:var(--d)] motion-reduce:transition-none"
          style={{ color: gradientAt(i / (MAKER.length - 1)), ["--d" as string]: `${60 + i * 22}ms` }}
        >
          {letter}
        </span>
      ))}
    </span>
  )
}

function SantaHat() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 52"
      className="pointer-events-none absolute left-[-0.2em] top-[-0.52em] w-[0.82em] -rotate-[18deg]"
    >
      <path d="M8 40 C 14 18, 30 4, 50 8 C 56 9, 60 16, 58 26 C 52 20, 44 20, 40 26 L 46 40 Z" fill="#d42a2a" />
      <path d="M40 26 C 44 20, 52 20, 58 26 L 54 30 C 50 26, 46 26, 43 30 Z" fill="#a91d1d" opacity="0.6" />
      <rect x="4" y="37" width="46" height="11" rx="5.5" fill="#ffffff" />
      <circle cx="58" cy="30" r="6" fill="#ffffff" />
    </svg>
  )
}

export function BrandLogo({ className, variant = "gradient", festive = false, showMaker = false }: BrandLogoProps) {
  const christmas = useChristmasSeason()
  return (
    <span className={cn("relative inline-block font-brand font-bold uppercase leading-none tracking-[-0.01em]", showMaker && "group/logo [clip-path:inset(-0.05em_-12em_-0.05em_0)]", className)}>
      {festive && christmas && <SantaHat />}
      <span
        className={cn(showMaker && "inline-block transition-transform duration-500 ease-out-expo group-hover/logo:-translate-y-[115%] motion-reduce:transition-none")}
        style={
          variant === "gradient"
            ? {
                backgroundImage: "linear-gradient(90deg,#ffffff 0%,#ffffff 12%,#c9e6a6 45%,#7bc832 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }
            : { color: "#ffffff" }
        }
      >
        KandyCoder
      </span>
      {showMaker && <MakerName />}
    </span>
  )
}
