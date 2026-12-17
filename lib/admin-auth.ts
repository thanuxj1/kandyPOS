import "server-only"
import { createHash, createHmac, timingSafeEqual } from "crypto"
import { NextResponse } from "next/server"

/**
 * Admin auth, checked on the server only.
 *
 * Set ADMIN_PASSCODE (server-only, never NEXT_PUBLIC_) in Vercel and .env.local.
 * Optional: ADMIN_SESSION_SECRET, a long random string for signing the session cookie.
 * Until ADMIN_PASSCODE is set, the old NEXT_PUBLIC_ADMIN_PASSCODE value is accepted on the server
 * so the owner is not locked out; it is no longer sent to browsers. Change it as soon as possible.
 */

export const ADMIN_COOKIE = "kc_admin"
const SESSION_SECONDS = 60 * 60 * 12 // 12 hours

function getPasscode(): string | null {
  const value = process.env.ADMIN_PASSCODE || process.env.NEXT_PUBLIC_ADMIN_PASSCODE || ""
  return value.trim() ? value : null
}

function getSecret(passcode: string): string {
  return process.env.ADMIN_SESSION_SECRET || createHash("sha256").update(`kc-session:${passcode}`).digest("hex")
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("hex")
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest()
  const hb = createHash("sha256").update(b).digest()
  return timingSafeEqual(ha, hb)
}

export function isAdminConfigured() {
  return getPasscode() !== null
}

export function checkPasscode(input: string): boolean {
  const passcode = getPasscode()
  if (!passcode || typeof input !== "string") return false
  return safeEqual(input, passcode)
}

export function createSessionToken(): { token: string; maxAge: number } {
  const passcode = getPasscode()
  if (!passcode) throw new Error("ADMIN_PASSCODE is not set")
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS
  const payload = String(exp)
  return { token: `${payload}.${sign(payload, getSecret(passcode))}`, maxAge: SESSION_SECONDS }
}

function readCookie(req: Request, name: string): string | null {
  const header = req.headers.get("cookie")
  if (!header) return null
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=")
    if (k === name) return decodeURIComponent(rest.join("="))
  }
  return null
}

export function isAdminRequest(req: Request): boolean {
  const passcode = getPasscode()
  if (!passcode) return false
  const token = readCookie(req, ADMIN_COOKIE)
  if (!token) return false
  const [payload, sig] = token.split(".")
  if (!payload || !sig) return false
  const exp = Number(payload)
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false
  return safeEqual(sig, sign(payload, getSecret(passcode)))
}

/** Returns a 401 response when the request is not from a logged-in admin, otherwise null. */
export function requireAdmin(req: Request): NextResponse | null {
  if (isAdminRequest(req)) return null
  return NextResponse.json({ error: "Not authorised" }, { status: 401 })
}

export function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
  }
}
