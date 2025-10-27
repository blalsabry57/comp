"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "CEO, Tech Startup",
    content: "Outstanding work! The team delivered exactly what we needed on time and within budget.",
    rating: 5,
    image: "/professional-headshot.png",
  },
  {
    id: 2,
    name: "Ahmed Hassan",
    role: "Product Manager",
    content: "Exceptional attention to detail and great communication throughout the project.",
    rating: 5,
    image: "/professional-headshot.png",
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Founder, Digital Agency",
    content: "The best development team we've worked with. Highly recommended!",
    rating: 5,
    image: "/professional-headshot.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trusted by leading companies and startups worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.id} className={`hover-lift transition-smooth animate-scale-in stagger-${index + 1}`}>
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover transition-smooth hover-scale"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary transition-transform hover:scale-110" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
