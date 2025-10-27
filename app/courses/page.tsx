"use client"

import { useTranslation } from "react-i18next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CoursesGrid } from "@/components/courses/courses-grid"

export default function CoursesPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("courses.title")}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Learn from industry experts and advance your tech skills
            </p>
          </div>
        </section>

        {/* Courses Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <CoursesGrid />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
