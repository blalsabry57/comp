"use client"

import { useTranslation } from "react-i18next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { ServicesSection } from "@/components/sections/services-section"
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section"
import { CoursesPreviewSection } from "@/components/sections/courses-preview-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"

export default function Home() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <FeaturedProjectsSection />
        <CoursesPreviewSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
