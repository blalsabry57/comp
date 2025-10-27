import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Courses - TechHub",
  description: "Learn from industry experts. Comprehensive courses in web development, AI, cybersecurity, and more.",
  keywords: ["courses", "online learning", "tech education", "programming"],
  openGraph: {
    title: "Courses - TechHub",
    description: "Learn from industry experts. Comprehensive courses in web development, AI, cybersecurity, and more.",
    url: "https://techhub.com/courses",
  },
}

export default function CoursesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
