"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const allProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and inventory management",
    type: "fullstack",
    image: "/ecommerce-dashboard.png",
    challenge: "Building a scalable platform handling 10k+ daily transactions",
    solution: "Implemented microservices architecture with Redis caching",
    link: "#",
  },
  {
    id: 2,
    title: "AI Chatbot System",
    description: "Intelligent chatbot with NLP capabilities for customer support",
    type: "ai",
    image: "/ai-chatbot-interface.png",
    challenge: "Creating natural language understanding for multiple languages",
    solution: "Integrated GPT-4 API with custom fine-tuning",
    link: "#",
  },
  {
    id: 3,
    title: "Security Audit Tool",
    description: "Comprehensive cybersecurity vulnerability scanner",
    type: "cybersecurity",
    image: "/security-dashboard.png",
    challenge: "Detecting zero-day vulnerabilities in real-time",
    solution: "Developed custom scanning algorithms with ML detection",
    link: "#",
  },
  {
    id: 4,
    title: "React Dashboard",
    description: "Interactive analytics dashboard with real-time data visualization",
    type: "frontend",
    image: "/ecommerce-dashboard.png",
    challenge: "Rendering 100k+ data points without performance degradation",
    solution: "Implemented virtual scrolling and data aggregation",
    link: "#",
  },
  {
    id: 5,
    title: "REST API Gateway",
    description: "High-performance API gateway with rate limiting and authentication",
    type: "backend",
    image: "/security-dashboard.png",
    challenge: "Handling 50k requests per second with sub-100ms latency",
    solution: "Built with Node.js and implemented advanced caching strategies",
    link: "#",
  },
  {
    id: 6,
    title: "Mobile Banking App",
    description: "Cross-platform mobile banking application",
    type: "mobile",
    image: "/ai-chatbot-interface.png",
    challenge: "Ensuring security and compliance across platforms",
    solution: "Implemented end-to-end encryption and biometric authentication",
    link: "#",
  },
  {
    id: 7,
    title: "Desktop IDE",
    description: "Code editor with syntax highlighting and debugging tools",
    type: "desktop",
    image: "/ecommerce-dashboard.png",
    challenge: "Creating responsive UI for large codebases",
    solution: "Used Electron with optimized rendering pipeline",
    link: "#",
  },
  {
    id: 8,
    title: "Cybersecurity Framework",
    description: "Enterprise security framework for threat detection",
    type: "cybersecurity",
    image: "/security-dashboard.png",
    challenge: "Detecting sophisticated attack patterns",
    solution: "Implemented behavioral analysis with ML models",
    link: "#",
  },
]

interface ProjectsGridProps {
  selectedType: string | null
}

export function ProjectsGrid({ selectedType }: ProjectsGridProps) {
  const filteredProjects = selectedType ? allProjects.filter((project) => project.type === selectedType) : allProjects

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {filteredProjects.map((project, index) => (
        <Card
          key={project.id}
          className={`overflow-hidden hover-lift transition-smooth animate-scale-in stagger-${(index % 8) + 1} flex flex-col`}
        >
          <div className="h-48 overflow-hidden bg-muted">
            <img
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
            />
          </div>
          <CardHeader>
            <div className="flex items-start justify-between gap-2 mb-2">
              <CardTitle className="text-lg">{project.title}</CardTitle>
              <Badge variant="secondary" className="transition-smooth hover-scale capitalize">
                {project.type}
              </Badge>
            </div>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between">
            <div className="space-y-3 mb-4">
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Challenge:</p>
                <p className="text-sm text-muted-foreground">{project.challenge}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">Solution:</p>
                <p className="text-sm text-muted-foreground">{project.solution}</p>
              </div>
            </div>
            <Button className="w-full bg-transparent transition-smooth hover-lift" variant="outline">
              View Case Study
              <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
