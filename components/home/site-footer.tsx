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
    <footer className="border-t border-rule pb-[120px] lg:pb-0">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <BrandLogo showMaker className="text-[24px]" />
          <p className="mt-2 text-sm text-fog">Software company in Kandy, Sri Lanka.</p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-7 gap-y-1 text-sm text-fog">
          <li>
            <a className="inline-flex min-h-11 items-center transition-colors hover:text-snow" href={`tel:${PHONE_E164}`}>
              {PHONE_DISPLAY}
            </a>
          </li>
          {facebook && (
            <li>
              <a
                className="inline-flex min-h-11 items-center transition-colors hover:text-snow"
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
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
