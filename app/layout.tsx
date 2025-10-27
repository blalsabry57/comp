import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/providers"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TechHub - Professional Tech Solutions & Courses",
  description:
    "Expert development, cybersecurity, and AI services. Learn from industry professionals through our comprehensive courses.",
  keywords: ["web development", "cybersecurity", "AI", "machine learning", "full-stack development", "tech courses"],
  authors: [{ name: "TechHub" }],
  creator: "TechHub",
  publisher: "TechHub",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://techhub.com",
    siteName: "TechHub",
    title: "TechHub - Professional Tech Solutions & Courses",
    description:
      "Expert development, cybersecurity, and AI services. Learn from industry professionals through our comprehensive courses.",
    images: [
      {
        url: "https://techhub.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechHub - Professional Tech Solutions & Courses",
    description:
      "Expert development, cybersecurity, and AI services. Learn from industry professionals through our comprehensive courses.",
    images: ["https://techhub.com/twitter-image.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1a1a2e" />
        <link rel="canonical" href="https://techhub.com" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`font-sans antialiased`}>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  )
}
