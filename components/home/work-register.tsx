import { ArrowUpRight, Lock } from "lucide-react"
import sql from "@/lib/db"
import { whatsappLink } from "@/lib/site"

interface Project {
  id: string
  title: string
  category: string
  description: string
  requiresPermission?: boolean
  projectUrl?: string | null
}

/** The live demo systems, written up like lines in a bill book register. */
/** True when every word of the category already appears in the title ("Hotel" under "Hotel POS System"). */
function categoryInTitle(p: Project) {
  const title = p.title.toLowerCase()
  return p.category
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .every((w) => title.includes(w))
}

async function loadProjects(): Promise<Project[]> {
  try {
    const rows = await sql`SELECT id, title, category, description, requires_permission, project_url FROM projects ORDER BY sort_order ASC, id ASC`
    return rows.map((r) => ({
      id: String(r.id),
      title: String(r.title ?? ""),
      category: String(r.category ?? ""),
      description: String(r.description ?? ""),
      requiresPermission: Boolean(r.requires_permission),
      projectUrl: r.project_url ? String(r.project_url) : null,
    }))
  } catch (err) {
    console.error("WorkRegister: could not load projects", err)
    return []
  }
}

export async function WorkRegister() {
  const projects = await loadProjects()

  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-4 bg-paper text-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <h2 id="work-heading" className="font-brand text-[clamp(2.6rem,6vw,4.5rem)] font-extrabold uppercase leading-[0.92] [text-wrap:balance]">
            Systems we&apos;ve built. <span className="text-carbon">Open them and try.</span>
          </h2>
          <p className="max-w-[36rem] text-lg leading-relaxed text-ink/85">
            These are working demo systems, not pictures. Click around like a customer or a cashier would, then tell us
            what yours needs.
          </p>
        </div>

        <div className="mt-12 bg-duplicate">
          <div aria-hidden="true" className="perforation [--hole:var(--color-paper)]" />
          <div className="px-4 pb-4 sm:px-8">
          <div className="mt-4 border-t-2 border-ink">
          <div className="hidden grid-cols-[56px_1.1fr_1.6fr_190px] gap-6 border-b border-ink/40 py-3 text-xs font-bold uppercase tracking-wider text-ink/85 md:grid">
            <span>No.</span>
            <span>System</span>
            <span>What it does</span>
            <span className="text-right">Demo</span>
          </div>


          {projects.length === 0 && (
            <p className="py-10 text-lg text-ink/85">
              Demo systems are being updated.{" "}
              <a className="font-bold text-carbon underline underline-offset-4" href={whatsappLink("Hi KandyCoder! Can you show me a demo?")}>
                Ask us for one on WhatsApp
              </a>
              .
            </p>
          )}

          {projects.length > 0 && (
            <ol>
              {projects.map((p, i) => {
                const locked = p.requiresPermission || !p.projectUrl
                const href = locked
                  ? whatsappLink(`Hi KandyCoder! Can I get access to the ${p.title.trim()} demo?`)
                  : p.projectUrl!
                return (
                  <li key={p.id} className="ruled">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title.trim()}: ${locked ? "ask for access on WhatsApp" : "open live demo"} (opens in a new tab)`}
                      className="group grid grid-cols-[40px_1fr] gap-x-4 gap-y-1 py-6 md:grid-cols-[56px_1.1fr_1.6fr_190px] md:items-center md:gap-6"
                    >
                      <span className="font-hand text-[28px] leading-none text-carbon">{i + 1}</span>
                      <span>
                        <span className="block font-brand text-[28px] font-bold uppercase leading-none transition-colors group-hover:text-carbon md:text-[30px]">
                          {p.title.trim()}
                        </span>
                        {!categoryInTitle(p) && (
                          <span className="mt-1 block text-sm capitalize text-ink/85">{p.category}</span>
                        )}
                      </span>
                      <span className="col-start-2 text-[16px] leading-relaxed text-ink/85 first-letter:uppercase md:col-start-auto">
                        {p.description.trim()}
                      </span>
                      <span className="col-start-2 mt-3 md:col-start-auto md:mt-0 md:text-right">
                        <span
                          className={`stamp inline-flex -rotate-2 items-center gap-1.5 border-2 px-3 py-1.5 font-brand text-xl font-bold uppercase leading-none transition-transform group-hover:rotate-0 ${
                            locked ? "border-ink/60 text-ink/85" : "border-carbon text-carbon"
                          }`}
                        >
                          {locked ? (
                            <>
                              <Lock className="h-4 w-4" aria-hidden="true" /> Ask for access
                            </>
                          ) : (
                            <>
                              Open live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </>
                          )}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          )}
          </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="perforation [--hole:var(--color-cover)]" />
    </section>
  )
}
