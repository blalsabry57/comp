"use client"

import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

const projectTypes = ["frontend", "backend", "fullstack", "cybersecurity", "ai", "mobile", "desktop"]

interface ProjectsFilterProps {
  selectedType: string | null
  onTypeChange: (type: string | null) => void
}

export function ProjectsFilter({ selectedType, onTypeChange }: ProjectsFilterProps) {
  const { t } = useTranslation()

  return (
    <div className="mb-12 animate-slide-up">
      <h2 className="text-lg font-semibold mb-4">{t("projects.filter")}</h2>
      <div className="flex flex-wrap gap-3">
        <Button
          variant={selectedType === null ? "default" : "outline"}
          onClick={() => onTypeChange(null)}
          className="rounded-full transition-smooth hover-lift"
        >
          All Projects
        </Button>
        {projectTypes.map((type, index) => (
          <Button
            key={type}
            variant={selectedType === type ? "default" : "outline"}
            onClick={() => onTypeChange(type)}
            className={`rounded-full capitalize transition-smooth hover-lift stagger-${index + 1}`}
          >
            {t(`services.${type}`)}
          </Button>
        ))}
      </div>
    </div>
  )
}
