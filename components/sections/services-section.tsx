"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Server, Zap, Shield, Brain, Smartphone, Monitor } from "lucide-react"

const serviceIcons = {
  frontend: Code2,
  backend: Server,
  fullstack: Zap,
  cybersecurity: Shield,
  ai: Brain,
  mobile: Smartphone,
  desktop: Monitor,
}

export function ServicesSection() {
  const { t } = useTranslation()

  const services = [
    { key: "frontend", icon: "frontend" },
    { key: "backend", icon: "backend" },
    { key: "fullstack", icon: "fullstack" },
    { key: "cybersecurity", icon: "cybersecurity" },
    { key: "ai", icon: "ai" },
    { key: "mobile", icon: "mobile" },
    { key: "desktop", icon: "desktop" },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("services.title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer comprehensive tech solutions across multiple domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons]
            return (
              <Card
                key={service.key}
                className={`hover-lift transition-smooth animate-scale-in stagger-${(index % 8) + 1}`}
              >
                <CardHeader>
                  <Icon className="h-8 w-8 text-primary mb-2 transition-transform group-hover:scale-110" />
                  <CardTitle className="text-lg">{t(`services.${service.key}`)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Expert solutions in {t(`services.${service.key}`).toLowerCase()}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
