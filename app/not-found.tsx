import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cover px-5 py-16">
      <BrandLogo className="text-[30px]" />
      <div className="mt-8 w-full max-w-md bg-paper text-ink">
        <div className="perforation [--hole:var(--color-cover)]" />
        <div className="px-7 pb-8 pt-5 text-center">
          <p className="font-hand text-3xl text-carbon">Page not found</p>
          <h1 className="mt-1 font-brand text-[88px] font-extrabold uppercase leading-none">404</h1>
          <p className="mt-3 text-ink/75">This page isn&apos;t in the book. It may have moved, or the address has a typo.</p>
          <Link
            href="/"
            className="mt-6 flex h-14 items-center justify-center gap-3 bg-ink px-6 text-lg font-bold text-paper transition-colors hover:bg-ink-lift"
          >
            <span className="h-3 w-3 rounded-full bg-leaf" aria-hidden="true" />
            Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  )
}
