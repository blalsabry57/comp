"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users, ArrowRight } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "Advanced React Development",
    description: "Master modern React patterns and best practices",
    duration: "8 weeks",
    students: 250,
    level: "Advanced",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    description: "Complete guide to building full-stack applications",
    duration: "12 weeks",
    students: 450,
    level: "Intermediate",
  },
  {
    id: 3,
    title: "AI & Machine Learning Basics",
    description: "Introduction to AI and ML concepts",
    duration: "10 weeks",
    students: 180,
    level: "Beginner",
  },
]

export function CoursesPreviewSection() {
  const { t } = useTranslation()

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 animate-slide-up">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("courses.title")}</h2>
            <p className="text-lg text-muted-foreground">Learn from industry experts</p>
          </div>
          <Link href="/courses" className="mt-4 md:mt-0">
            <Button variant="outline" className="transition-smooth hover-lift bg-transparent">
              {t("courses.viewAll")}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card
              key={course.id}
              className={`hover-lift transition-smooth animate-scale-in stagger-${index + 1} flex flex-col`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge variant="outline" className="transition-smooth hover-scale">
                    {course.level}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <div className="flex gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1 transition-smooth hover:text-foreground">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1 transition-smooth hover:text-foreground">
                    <Users className="h-4 w-4" />
                    {course.students}
                  </div>
                </div>
                <Button className="w-full transition-smooth hover-lift">{t("courses.enroll")}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
