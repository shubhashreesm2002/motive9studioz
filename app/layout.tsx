import type { Metadata, Viewport } from "next"
import { Caveat, Inter } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"
import { SITE } from "@/lib/site"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const caveat = Caveat({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-caveat",
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  alternates: { canonical: "/" },
  icons: { icon: { url: "/assets/logo/m9-black.svg", type: "image/svg+xml" } },
  openGraph: {
    type: "website",
    url: "/",
    title: SITE.title,
    description: SITE.description,
    images: [{ url: "/assets/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = { themeColor: "#FFFFFF" }

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn("antialiased", inter.variable, caveat.variable)}
    >
      <body>{children}</body>
    </html>
  )
}
