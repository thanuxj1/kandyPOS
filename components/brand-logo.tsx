"use client"

import { cn } from "@/lib/utils"
import { useChristmasSeason } from "@/lib/season"

type BrandLogoProps = {
  className?: string
  /** "gradient" = white fading to brand green (default), "white" = solid white for coloured backgrounds */
  variant?: "gradient" | "white"
  /** Show a small Santa hat on the K during the Christmas season */
  festive?: boolean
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

export function BrandLogo({ className, variant = "gradient", festive = false }: BrandLogoProps) {
  const christmas = useChristmasSeason()
  return (
    <span className={cn("relative inline-block font-brand font-bold uppercase leading-none tracking-[-0.01em]", className)}>
      {festive && christmas && <SantaHat />}
      <span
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
    </span>
  )
}
