"use client"

import { useTranslation } from "react-i18next"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProjectsGrid } from "@/components/projects/projects-grid"
import { ProjectsFilter } from "@/components/projects/projects-filter"

export default function ProjectsPage() {
  const { t } = useTranslation()
  const [selectedType, setSelectedType] = useState<string | null>(null)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("projects.title")}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Explore our portfolio of successful projects across various domains
            </p>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <ProjectsFilter selectedType={selectedType} onTypeChange={setSelectedType} />
            <ProjectsGrid selectedType={selectedType} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
