import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-night px-5 py-16 text-center text-snow">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(123,200,50,0.14),transparent)]"
      />
      <div className="relative">
        <BrandLogo className="text-[28px]" />
        <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.12em] text-fog">Page not found</p>
        <h1 className="mt-2 font-display text-[clamp(5rem,18vw,9rem)] font-semibold leading-none tracking-[-0.04em]">404</h1>
        <p className="mx-auto mt-4 max-w-[40ch] text-fog">
          This page doesn&apos;t exist. It may have moved, or the address has a typo.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-[52px] items-center justify-center bg-leaf px-6 font-semibold text-leaf-ink transition-colors hover:bg-leaf-bright"
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  )
}
