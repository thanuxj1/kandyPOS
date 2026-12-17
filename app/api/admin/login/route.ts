import { NextResponse } from "next/server"
import { ADMIN_COOKIE, checkPasscode, createSessionToken, isAdminConfigured, sessionCookieOptions } from "@/lib/admin-auth"

// POST /api/admin/login — { passcode } → sets an httpOnly session cookie
export async function POST(req: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "Admin passcode is not set up on the server." }, { status: 503 })
  }

  let passcode = ""
  try {
    const body = await req.json()
    passcode = typeof body?.passcode === "string" ? body.passcode : ""
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 })
  }

  if (!checkPasscode(passcode)) {
    // Slow down guessing a little.
    await new Promise((r) => setTimeout(r, 800))
    return NextResponse.json({ error: "Incorrect passcode. Please try again." }, { status: 401 })
  }

  const { token, maxAge } = createSessionToken()
  const res = NextResponse.json({ authenticated: true })
  res.cookies.set(ADMIN_COOKIE, token, sessionCookieOptions(maxAge))
  return res
}
