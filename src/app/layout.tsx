import "./globals.css"

import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"

import { Footer } from "@/components/Footer"
import { Navbar } from "@/components/Navbar"
import { profile } from "@/data/portfolio"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })

const description = profile.subtitle

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: {
    default: `${profile.name} — AI & Software Engineer`,
    template: `%s — ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: profile.url }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: profile.name,
    title: `${profile.name} — AI & Software Engineer`,
    description,
    url: profile.url,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — AI & Software Engineer`,
    description,
  },
}

export const viewport: Viewport = { themeColor: "#FFFFFF" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <div id="top" className="min-h-screen bg-white text-[#111111] flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
