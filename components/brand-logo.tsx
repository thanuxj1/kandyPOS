import { cn } from "@/lib/utils"

type BrandLogoProps = {
  className?: string
  /** "gradient" = white fading to brand green (default), "white" = solid white for coloured backgrounds */
  variant?: "gradient" | "white"
}

export function BrandLogo({ className, variant = "gradient" }: BrandLogoProps) {
  return (
    <span
      className={cn("font-brand font-bold uppercase leading-none tracking-[-0.01em]", className)}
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
  )
}
