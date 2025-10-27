import type { Metadata } from "next"

export function generatePageMetadata(title: string, description: string, path: string, keywords?: string[]): Metadata {
  return {
    title: `${title} - TechHub`,
    description,
    keywords,
    openGraph: {
      title: `${title} - TechHub`,
      description,
      url: `https://techhub.com${path}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} - TechHub`,
      description,
    },
  }
}
