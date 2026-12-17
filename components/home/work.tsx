import { MessageCircle } from "lucide-react"
import sql from "@/lib/db"
import { whatsappLink } from "@/lib/site"
import { artFor } from "./demo-art"
import { Reveal } from "./reveal"
import { WorkCarousel, type DemoCard } from "./work-carousel"

/** True when every word of the category is already in the title ("Hotel" for "Hotel POS System"). */
function categoryInTitle(title: string, category: string) {
  const t = title.toLowerCase()
  const words = category.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  return words.length > 0 && words.every((w) => t.includes(w))
}

async function loadDemos(): Promise<DemoCard[]> {
  try {
    const rows = await sql`SELECT id, title, category, description, requires_permission, project_url FROM projects ORDER BY sort_order ASC, id ASC`
    return rows.map((r) => {
      const title = String(r.title ?? "").trim()
      const category = String(r.category ?? "").trim()
      const url = r.project_url ? String(r.project_url) : null
      const locked = Boolean(r.requires_permission) || !url
      return {
        id: String(r.id),
        title,
        category: categoryInTitle(title, category) ? "" : category,
        description: String(r.description ?? "").trim(),
        locked,
        href: locked ? whatsappLink(`Hi KandyCoder! Can I get access to the ${title} demo?`) : url!,
        art: artFor(title, category),
      }
    })
  } catch (err) {
    console.error("Work: could not load projects", err)
    return []
  }
}

export async function Work() {
  const demos = await loadDemos()

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 pt-[76px] lg:pt-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <Reveal className="mb-10 text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-fog">Our work</p>
          <h2 id="work-title" className="mt-3 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Systems we&apos;ve built.
            <br />
            Open them and try.
          </h2>
          <p className="mx-auto mt-3.5 max-w-[52ch] text-fog">
            Working demo systems, not pictures. Swipe through and open one.
          </p>
        </Reveal>

        {demos.length > 0 ? (
          <Reveal>
            <WorkCarousel demos={demos} />
          </Reveal>
        ) : (
          <div className="mx-auto max-w-md border border-rule p-8 text-center">
            <p className="text-fog">Our demo list is being updated. Ask us and we&apos;ll send you a live demo.</p>
            <a
              href={whatsappLink("Hi KandyCoder! Can you show me a demo?")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-12 items-center gap-2 bg-leaf px-5 font-semibold text-leaf-ink"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Ask for a demo
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
