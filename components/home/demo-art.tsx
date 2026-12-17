import { cn } from "@/lib/utils"

export type ArtKind = "pos" | "chat" | "shop" | "hotel" | "cafe"

/** Picks a mini screen that matches what the demo system is. */
export function artFor(title: string, category: string): ArtKind {
  const t = `${title} ${category}`.toLowerCase()
  if (/salon|agent|\bai\b|whatsapp|chat|bot/.test(t)) return "chat"
  if (/hotel|room|resort|guest/.test(t)) return "hotel"
  if (/cafe|café|restaurant|bistro|food|kitchen/.test(t)) return "cafe"
  if (/clothing|fashion|shop|store|web|ecommerce|e-commerce/.test(t) && !/pos/.test(t)) return "shop"
  return "pos"
}

const mini = "grid aspect-[16/10] w-[70%] gap-[6%] rounded-md bg-screen p-[5%] text-[10px] text-[#1a1d1a] shadow-[0_20px_40px_-10px_#000] transition-transform duration-500 ease-out-expo [transform:perspective(600px)_rotateX(8deg)_translateY(6%)] group-hover:[transform:perspective(600px)_rotateX(0deg)_translateY(2%)]"

export function DemoArt({ kind }: { kind: ArtKind }) {
  return (
    <div aria-hidden="true" className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[#0d0f0d]">
      {kind === "pos" && (
        <div className={cn(mini, "grid-cols-[1fr_1fr_1.1fr] grid-rows-2 font-semibold")}>
          {["Item", "Item", "Item", "Item"].map((x, i) => (
            <i key={i} className={cn("grid place-items-center rounded-sm not-italic", i % 3 === 0 ? "bg-[#c9e0b2]" : "bg-[#dfe6d8]")}>
              {["Drill", "Saw", "Ladder", "Grinder"][i] ?? x}
            </i>
          ))}
          <b className="col-start-3 row-span-2 row-start-1 flex flex-col justify-end rounded bg-white p-[8%] text-[11px]">
            Rs 8,400
            <span className="mt-[8%] rounded-sm bg-[#1a1d1a] p-[6%] text-center text-white">Pay</span>
          </b>
        </div>
      )}
      {kind === "chat" && (
        <div className={cn(mini, "flex flex-col justify-end gap-[6%] bg-[#e8eee3]")}>
          <span className="max-w-[75%] rounded-lg bg-white px-[6%] py-[4%]">Book Saturday 10:30?</span>
          <span className="max-w-[75%] self-end rounded-lg bg-[#d8f5c2] px-[6%] py-[4%]">Booked ✓</span>
          <span className="max-w-[75%] rounded-lg bg-white px-[6%] py-[4%]">Thanks!</span>
        </div>
      )}
      {kind === "shop" && (
        <div className={cn(mini, "grid-cols-4")}>
          {["from-[#d9e6cf] to-[#b9d3a6]", "from-[#e6dccf] to-[#d3bfa6]", "from-[#cfdce6] to-[#a6bdd3]", "from-[#e6cfd9] to-[#d3a6bb]"].map((g) => (
            <i key={g} className={cn("rounded-sm bg-gradient-to-b", g)} />
          ))}
        </div>
      )}
      {kind === "hotel" && (
        <div className={cn(mini, "grid-cols-4 font-semibold")}>
          {["101", "102", "103", "104", "201", "202", "203", "204"].map((r, i) => (
            <i key={r} className={cn("grid place-items-center rounded-sm not-italic", [0, 2, 5, 7].includes(i) ? "bg-[#c9e0b2]" : "bg-[#f0e2e2]")}>
              {r}
            </i>
          ))}
        </div>
      )}
      {kind === "cafe" && (
        <div className={cn(mini, "flex flex-col gap-[5%]")}>
          {[
            ["Kottu", "Rs 950"],
            ["Iced coffee", "Rs 650"],
            ["Hoppers x4", "Rs 400"],
          ].map(([a, b]) => (
            <span key={a} className="flex justify-between rounded-sm bg-white px-[5%] py-[4%]">
              {a}
              <b>{b}</b>
            </span>
          ))}
          <span className="mt-auto rounded-sm bg-leaf p-[4%] text-center font-semibold">Order sent to kitchen</span>
        </div>
      )}
    </div>
  )
}
