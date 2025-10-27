import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - TechHub",
  description: "Learn about TechHub's mission, team, and achievements in delivering innovative tech solutions.",
  keywords: ["about", "team", "company", "mission"],
  openGraph: {
    title: "About Us - TechHub",
    description: "Learn about TechHub's mission, team, and achievements in delivering innovative tech solutions.",
    url: "https://techhub.com/about",
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
