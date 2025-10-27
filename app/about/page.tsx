"use client"

import { useTranslation } from "react-i18next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Users, Zap } from "lucide-react"

const teamMembers = [
  {
    id: 1,
    name: "John Smith",
    role: "Founder & Lead Developer",
    image: "/professional-headshot.png",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "CTO & Full-Stack Developer",
    image: "/professional-headshot.png",
  },
  {
    id: 3,
    name: "Ahmed Hassan",
    role: "AI/ML Specialist",
    image: "/professional-headshot.png",
  },
  {
    id: 4,
    name: "Emily Chen",
    role: "Security Expert",
    image: "/professional-headshot.png",
  },
]

const achievements = [
  {
    icon: Award,
    title: "50+ Projects Delivered",
    description: "Successfully completed projects for startups and enterprises",
  },
  {
    icon: Users,
    title: "100+ Happy Clients",
    description: "Building long-term relationships with satisfied customers",
  },
  {
    icon: Zap,
    title: "15+ Courses Created",
    description: "Educating the next generation of tech professionals",
  },
]

export default function AboutPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{t("about.title")}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Learn about our mission, team, and the values that drive us
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4">
                  Founded in 2018, TechHub started with a simple mission: to deliver cutting-edge technology solutions
                  that transform businesses. What began as a small team of passionate developers has grown into a
                  full-service tech company.
                </p>
                <p className="text-muted-foreground mb-4">
                  We specialize in front-end development, back-end systems, AI/ML solutions, cybersecurity, and mobile
                  applications. Our team combines technical expertise with creative problem-solving to deliver
                  exceptional results.
                </p>
                <p className="text-muted-foreground">
                  Today, we're proud to have worked with over 100 clients worldwide, delivering more than 50 successful
                  projects and educating thousands of students through our online courses.
                </p>
              </div>
              <div className="relative h-96">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <img src="/modern-tech-workspace.png" alt="Our team" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold mb-12 text-center">Our Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => {
                  const Icon = achievement.icon
                  return (
                    <Card key={index} className="text-center">
                      <CardHeader>
                        <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                        <CardTitle>{achievement.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">{achievement.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Team Section */}
            <div>
              <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamMembers.map((member) => (
                  <Card key={member.id} className="text-center hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <img
                        src={member.image || "/placeholder.svg"}
                        alt={member.name}
                        className="h-32 w-32 rounded-full mx-auto mb-4 object-cover"
                      />
                      <CardTitle className="text-lg">{member.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
