import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Oswald as FontHero } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"
import Header from "@/components/Header"

// Next.js font loaders must run at module scope
const heroFont = FontHero({ subsets: ["latin"], weight: ["700"], variable: "--font-hero" })

export const metadata: Metadata = {
  title: "İBA Group  - Güvenle İnşa Edilen Gelecek",
  description:
    "İBA Group  olarak güvenilir inşaat hizmetleri ile hayallerinizi gerçeğe dönüştürüyoruz. Kentsel dönüşüm, anahtar teslim projeler ve çelik konstrüksiyon hizmetleri.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="theme-color" content="#0a2540" />
        <meta name="color-scheme" content="light dark" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.2/css/all.min.css"
        />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${heroFont.variable}`}>
        <Header />
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
