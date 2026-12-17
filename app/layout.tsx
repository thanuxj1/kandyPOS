import type React from "react"
import type { Metadata } from "next"
import { Atkinson_Hyperlegible, Barlow_Condensed, Caveat } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, PHONE_E164 } from "@/lib/site"

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
})

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "POS system Kandy",
    "POS system Sri Lanka",
    "ERP Sri Lanka",
    "restaurant POS Kandy",
    "retail billing software Sri Lanka",
    "software company Kandy",
    "web development Kandy",
    "website design Sri Lanka",
    "LMS Sri Lanka",
    "custom software Sri Lanka",
    "KandyCoder",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_LK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
}

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/apple-icon.png`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: PHONE_E164,
  address: { "@type": "PostalAddress", addressLocality: "Kandy", addressCountry: "LK" },
  areaServed: [
    { "@type": "City", name: "Kandy" },
    { "@type": "Country", name: "Sri Lanka" },
  ],
  knowsAbout: ["POS systems", "ERP systems", "Websites", "Online shops", "Learning management systems", "Content management systems", "WhatsApp AI agents", "Custom software"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-LK" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </head>
      <body className={`${atkinson.variable} ${caveat.variable} ${barlowCondensed.variable} ${GeistMono.variable} font-sans antialiased bg-[#14251a] text-[#eef2ea]`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
