"use client"

import { useEffect, useState } from "react"
import { BrandLogo } from "@/components/brand-logo"
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/site"

export function SiteFooter() {
  const [facebook, setFacebook] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        const fb = typeof d?.facebook === "string" ? d.facebook.trim() : ""
        if (fb) setFacebook(/^https?:\/\//.test(fb) ? fb : `https://facebook.com/${fb}`)
      })
      .catch(() => {})
  }, [])

  return (
    <footer className="border-t border-cover-line bg-cover-deep pb-28 lg:pb-0">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <BrandLogo className="text-[26px]" />
          <p className="mt-2 text-sm text-mist">Software company in Kandy, Sri Lanka.</p>
        </div>
        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-mist">
          <li>
            <a className="-my-3 inline-flex min-h-11 items-center hover:text-paper" href={`tel:${PHONE_E164}`}>
              {PHONE_DISPLAY}
            </a>
          </li>
          {facebook && (
            <li>
              <a className="hover:text-paper" href={facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          )}
          <li>© {new Date().getFullYear()} KandyCoder</li>
        </ul>
      </div>
    </footer>
  )
}
