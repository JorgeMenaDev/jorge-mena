import type React from "react"
import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { Analytics } from "@vercel/analytics/next"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: "Jorge Mena — Senior Software Engineer & Founder",
  description:
    "Senior Software Engineer at Lloyds Banking Group and founder of Andesphere. Shipping regulated banking platforms on GCP and CLI/MCP-first AI products.",
  metadataBase: new URL("https://jorgemena.dev"),
  openGraph: {
    title: "Jorge Mena — Senior Software Engineer & Founder",
    description:
      "Senior Software Engineer shipping regulated banking platforms on GCP and production multi-agent AI products, CLIs, and MCP developer tooling.",
    url: "https://jorgemena.dev",
    siteName: "Jorge Mena",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Jorge Mena — Senior Software Engineer & Founder",
    description:
      "Senior Software Engineer & Founder. TypeScript, Next.js, Convex, MCP/CLIs, AI agents.",
    creator: "@JorgeMenaDev",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} dark`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
