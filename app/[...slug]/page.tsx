import type { Metadata } from "next"
import { notFound } from "next/navigation"
import sql from "@/lib/db"
import { GeistMono } from "geist/font/mono"
import AdminDashboard from "@/components/admin-dashboard"

export const dynamic = "force-dynamic"


async function getAdminPath(): Promise<string> {
  try {
    const rows = await sql`SELECT value FROM settings WHERE key = 'admin_path'`
    const value = (rows[0]?.value as string | undefined)?.trim()
    return (value || "admin").toLowerCase()
  } catch {
    return "admin"
  }
}

type Props = { params: Promise<{ slug?: string[] }> }

async function isAdminSlug(slug?: string[]) {
  if (!slug || slug.length !== 1) return false
  return slug[0].toLowerCase() === (await getAdminPath())
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: (await isAdminSlug(slug)) ? "Admin | KandyCoder" : "Page not found | KandyCoder",
    robots: { index: false, follow: false },
  }
}

// Only the configured admin path renders the dashboard; every other address is a real 404.
export default async function CatchAllPage({ params }: Props) {
  const { slug } = await params
  if (!(await isAdminSlug(slug))) notFound()
  // The code font is only used here, so only the admin page downloads it.
  return (
    <div className={GeistMono.variable}>
      <AdminDashboard />
    </div>
  )
}
