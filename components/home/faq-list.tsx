"use client"

import { useId, useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const base = useId()

  return (
    <div className="mx-auto max-w-[760px] border-t border-rule">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className="border-b border-rule">
            <h3>
              <button
                type="button"
                id={`${base}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-[68px] w-full items-center justify-between gap-4 py-3 text-left text-lg font-medium"
              >
                {f.q}
                <Plus
                  className={cn(
                    "h-6 w-6 shrink-0 transition-[transform,color] duration-300 ease-out-expo",
                    isOpen ? "rotate-45 text-leaf" : "text-fog",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={`${base}-a${i}`}
              role="region"
              aria-labelledby={`${base}-q${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-400 ease-out-expo",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" aria-hidden={!isOpen}>
                <p className="pb-[22px] text-fog">{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
