import type React from "react"
import type { Metadata } from "next"
import { Outfit, Barlow_Condensed } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { LenisProvider } from "@/components/providers/lenis-provider"
import { LoadingScreen } from "@/components/loading-screen"
import { Snowfall } from "@/components/snowfall"
import "./globals.css"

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
  title: "KandyCoder | POS & ERP Systems in Kandy, Sri Lanka",
  description:
    "KandyCoder builds POS, ERP and AI agent systems for businesses in Kandy and across Sri Lanka. Your business's plug-and-play operating system.",
  applicationName: "KandyCoder",
  generator: "v0.app",
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "KandyCoder | POS & ERP Systems in Kandy, Sri Lanka",
    description:
      "POS, ERP and AI agent systems for businesses in Kandy and across Sri Lanka.",
    siteName: "KandyCoder",
    locale: "en_LK",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cal+Sans&family=Instrument+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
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
