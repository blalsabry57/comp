"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

const featuredProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration",
    type: "fullstack",
    image: "/ecommerce-dashboard.png",
  },
  {
    id: 2,
    title: "AI Chatbot System",
    description: "Intelligent chatbot with NLP capabilities",
    type: "ai",
    image: "/ai-chatbot-interface.png",
  },
  {
    id: 3,
    title: "Security Audit Tool",
    description: "Comprehensive cybersecurity vulnerability scanner",
    type: "cybersecurity",
    image: "/security-dashboard.png",
  },
]

export function FeaturedProjectsSection() {
  const { t } = useTranslation()

  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 animate-slide-up">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("projects.title")}</h2>
            <p className="text-lg text-muted-foreground">Showcase of our recent successful projects</p>
          </div>
          <Link href="/projects" className="mt-4 md:mt-0">
            <Button variant="outline" className="transition-smooth hover-lift bg-transparent">
              {t("projects.viewAll")}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`overflow-hidden hover-lift transition-smooth animate-scale-in stagger-${index + 1}`}
            >
              <div className="h-48 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  <Badge variant="secondary" className="transition-smooth hover-scale">
                    {project.type}
                  </Badge>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
