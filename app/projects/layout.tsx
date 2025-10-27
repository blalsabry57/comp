import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Projects - TechHub",
  description: "Explore our portfolio of successful projects across development, cybersecurity, and AI domains.",
  keywords: ["projects", "portfolio", "case studies", "development"],
  openGraph: {
    title: "Our Projects - TechHub",
    description: "Explore our portfolio of successful projects across development, cybersecurity, and AI domains.",
    url: "https://techhub.com/projects",
  },
}

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
