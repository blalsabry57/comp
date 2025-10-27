"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "Advanced React Development",
    description: "Master modern React patterns, hooks, and best practices for building scalable applications",
    duration: "8 weeks",
    students: 250,
    level: "Advanced",
    rating: 4.9,
    price: "$299",
    instructor: "John Smith",
    topics: ["React Hooks", "Context API", "Performance Optimization", "Testing"],
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    description: "Complete guide to building full-stack applications with modern tech stack",
    duration: "12 weeks",
    students: 450,
    level: "Intermediate",
    rating: 4.8,
    price: "$399",
    instructor: "Sarah Johnson",
    topics: ["Frontend", "Backend", "Databases", "Deployment"],
  },
  {
    id: 3,
    title: "AI & Machine Learning Basics",
    description: "Introduction to AI and ML concepts with hands-on projects",
    duration: "10 weeks",
    students: 180,
    level: "Beginner",
    rating: 4.7,
    price: "$349",
    instructor: "Dr. Ahmed Hassan",
    topics: ["Python", "TensorFlow", "Neural Networks", "Data Science"],
  },
  {
    id: 4,
    title: "Cybersecurity Fundamentals",
    description: "Learn essential cybersecurity concepts and practices",
    duration: "6 weeks",
    students: 320,
    level: "Beginner",
    rating: 4.9,
    price: "$279",
    instructor: "Mike Chen",
    topics: ["Network Security", "Encryption", "Penetration Testing", "Compliance"],
  },
  {
    id: 5,
    title: "Mobile App Development with React Native",
    description: "Build cross-platform mobile applications using React Native",
    duration: "9 weeks",
    students: 210,
    level: "Intermediate",
    rating: 4.8,
    price: "$329",
    instructor: "Lisa Anderson",
    topics: ["React Native", "Navigation", "APIs", "App Store Deployment"],
  },
  {
    id: 6,
    title: "Backend Development with Node.js",
    description: "Master backend development with Node.js and Express",
    duration: "8 weeks",
    students: 380,
    level: "Intermediate",
    rating: 4.8,
    price: "$299",
    instructor: "David Wilson",
    topics: ["Express.js", "Databases", "Authentication", "REST APIs"],
  },
]

export function CoursesGrid() {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course, index) => (
        <Card
          key={course.id}
          className={`hover-lift transition-smooth animate-scale-in stagger-${(index % 8) + 1} flex flex-col overflow-hidden`}
        >
          {/* Course Header */}
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <Badge variant="outline" className="capitalize transition-smooth hover-scale">
                {course.level}
              </Badge>
              <div className="flex items-center gap-1 transition-smooth hover:text-primary">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span className="text-sm font-semibold">{course.rating}</span>
              </div>
            </div>
            <CardTitle className="text-lg">{course.title}</CardTitle>
            <CardDescription className="line-clamp-2">{course.description}</CardDescription>
          </CardHeader>

          {/* Course Content */}
          <CardContent className="flex-1 flex flex-col justify-between pb-4">
            {/* Course Info */}
            <div className="space-y-4 mb-4">
              {/* Instructor */}
              <div className="flex items-center gap-2 text-sm transition-smooth hover:translate-x-1">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center transition-smooth hover-scale">
                  <span className="text-xs font-semibold">{course.instructor.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Instructor</p>
                  <p className="font-semibold text-sm">{course.instructor}</p>
                </div>
              </div>

              {/* Course Details */}
              <div className="flex gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1 transition-smooth hover:text-foreground">
                  <Clock className="h-4 w-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1 transition-smooth hover:text-foreground">
                  <Users className="h-4 w-4" />
                  {course.students}
                </div>
              </div>

              {/* Topics */}
              <div>
                <p className="text-xs font-semibold text-foreground mb-2">Topics Covered:</p>
                <div className="flex flex-wrap gap-2">
                  {course.topics.slice(0, 3).map((topic) => (
                    <Badge key={topic} variant="secondary" className="text-xs transition-smooth hover-scale">
                      {topic}
                    </Badge>
                  ))}
                  {course.topics.length > 3 && (
                    <Badge variant="secondary" className="text-xs transition-smooth hover-scale">
                      +{course.topics.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Price and CTA */}
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{course.price}</span>
                <span className="text-xs text-muted-foreground">per course</span>
              </div>
              <Button className="w-full transition-smooth hover-lift">{t("courses.enroll")}</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
