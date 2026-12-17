import { NextResponse } from "next/server"
import { isAdminRequest } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

// GET /api/admin/session — { authenticated: boolean }
export async function GET(req: Request) {
  return NextResponse.json({ authenticated: isAdminRequest(req) }, { headers: { "Cache-Control": "no-store" } })
}
