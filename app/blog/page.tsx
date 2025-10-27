"use client"

import { useTranslation } from "react-i18next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, User, ArrowRight } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Web Development in 2025",
    description: "Exploring emerging trends and technologies shaping the web development landscape",
    content:
      "Web development continues to evolve rapidly. In this post, we explore the latest trends including AI-powered development tools, edge computing, and new frameworks...",
    author: "John Smith",
    date: "2025-01-15",
    category: "Technology",
    image: "/modern-tech-workspace.png",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Cybersecurity Best Practices for 2025",
    description: "Essential security measures every developer should implement",
    content:
      "Security is more important than ever. Learn about the latest cybersecurity threats and how to protect your applications from common vulnerabilities...",
    author: "Emily Chen",
    date: "2025-01-10",
    category: "Security",
    image: "/security-dashboard.png",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Getting Started with AI and Machine Learning",
    description: "A beginner's guide to AI/ML concepts and tools",
    content:
      "Artificial Intelligence is transforming industries. This guide covers the fundamentals of machine learning, popular frameworks, and practical applications...",
    author: "Ahmed Hassan",
    date: "2025-01-05",
    category: "AI/ML",
    image: "/ai-chatbot-interface.png",
    readTime: "8 min read",
  },
  {
    id: 4,
    title: "React Performance Optimization Tips",
    description: "Techniques to improve your React application's performance",
    content:
      "Performance matters. Discover proven techniques for optimizing React applications including code splitting, lazy loading, and memoization...",
    author: "Sarah Johnson",
    date: "2024-12-28",
    category: "React",
    image: "/ecommerce-dashboard.png",
    readTime: "6 min read",
  },
  {
    id: 5,
    title: "Building Scalable Backend Systems",
    description: "Architecture patterns for large-scale applications",
    content:
      "As your application grows, scalability becomes crucial. Learn about microservices, load balancing, and database optimization strategies...",
    author: "David Wilson",
    date: "2024-12-20",
    category: "Backend",
    image: "/security-dashboard.png",
    readTime: "9 min read",
  },
  {
    id: 6,
    title: "Mobile Development Trends",
    description: "Latest developments in mobile app development",
    content:
      "Mobile development is evolving with new frameworks and tools. Explore React Native, Flutter, and native development best practices...",
    author: "Lisa Anderson",
    date: "2024-12-15",
    category: "Mobile",
    image: "/ai-chatbot-interface.png",
    readTime: "6 min read",
  },
]

export default function BlogPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Page Header */}
        <section className="py-12 md:py-20 bg-muted/30 border-b border-border">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Insights, tutorials, and industry news from our team
            </p>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
                  {/* Featured Image */}
                  <div className="h-48 overflow-hidden bg-muted">
                    <img
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="text-xs text-muted-foreground">{post.readTime}</span>
                    </div>
                    <CardTitle className="text-lg">{post.title}</CardTitle>
                    <CardDescription>{post.description}</CardDescription>
                  </CardHeader>

                  {/* Footer */}
                  <CardContent className="flex-1 flex flex-col justify-between">
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.content}</p>

                    <div className="space-y-4 pt-4 border-t border-border">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {post.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <Button className="w-full bg-transparent" variant="outline">
                          Read More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
