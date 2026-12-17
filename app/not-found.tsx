import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"

export default function NotFound() {
  return (
    <main className="relative min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-4 text-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] rounded-full bg-[#00b4b0]/[0.04] blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-[#7bc832]/[0.04] blur-[120px]" />
      </div>
      <div className="relative z-10 max-w-md space-y-6">
        <BrandLogo className="text-3xl" />
        <h1 className="font-brand font-bold uppercase text-6xl text-white">404</h1>
        <p className="text-zinc-400">This page doesn&apos;t exist. It may have moved, or the address has a typo.</p>
        <Link
          href="/"
          className="inline-flex h-12 items-center justify-center rounded-xl px-7 text-sm font-bold text-black"
          style={{ background: "linear-gradient(to right, #00b4b0, #7bc832)" }}
        >
          Back to the homepage
        </Link>
      </div>
    </main>
  )
}
