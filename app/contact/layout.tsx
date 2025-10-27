import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - TechHub",
  description: "Get in touch with TechHub. We're ready to discuss your project and help bring your ideas to life.",
  keywords: ["contact", "inquiry", "support", "email"],
  openGraph: {
    title: "Contact Us - TechHub",
    description: "Get in touch with TechHub. We're ready to discuss your project and help bring your ideas to life.",
    url: "https://techhub.com/contact",
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
