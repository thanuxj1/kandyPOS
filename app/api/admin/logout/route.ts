import { NextResponse } from "next/server"
import { ADMIN_COOKIE, sessionCookieOptions } from "@/lib/admin-auth"

// POST /api/admin/logout — clears the session cookie
export async function POST() {
  const res = NextResponse.json({ authenticated: false })
  res.cookies.set(ADMIN_COOKIE, "", sessionCookieOptions(0))
  return res
}
