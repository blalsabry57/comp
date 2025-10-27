import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog - TechHub",
  description: "Read insights, tutorials, and industry news from our team of tech experts.",
  keywords: ["blog", "articles", "tutorials", "tech news"],
  openGraph: {
    title: "Blog - TechHub",
    description: "Read insights, tutorials, and industry news from our team of tech experts.",
    url: "https://techhub.com/blog",
  },
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
