import type React from "react"
import type { Metadata } from "next"
import { Outfit, Barlow_Condensed } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/providers/lenis-provider"
import { LoadingScreen } from "@/components/loading-screen"
import { Snowfall } from "@/components/snowfall"
import "./globals.css"
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, PHONE_E164 } from "@/lib/site"

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
})

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-barlow-condensed",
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
  knowsAbout: ["POS systems", "ERP systems", "AI automation", "Web applications", "E-commerce"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
      </head>
      <body className={`${outfit.variable} ${barlowCondensed.variable} ${GeistMono.variable} font-sans antialiased bg-[#0a0a0a] text-zinc-100`}>
        <LoadingScreen />
        <LenisProvider>{children}</LenisProvider>
        <Snowfall />
        <Analytics />
      </body>
    </html>
  )
}
