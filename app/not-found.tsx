"use client"

import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center space-y-8 max-w-2xl mx-auto">
            {/* 404 Illustration */}
            <div className="relative h-64 md:h-80 mb-8">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-9xl md:text-[150px] font-bold text-primary/20 leading-none">404</h1>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-2xl md:text-4xl font-bold text-foreground">Page Not Found</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">Oops! Something went wrong</h2>
              <p className="text-lg text-muted-foreground">
                The page you're looking for doesn't exist or has been moved. Don't worry, we can help you find what
                you're looking for.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/">
                <Button size="lg" className="w-full sm:w-auto">
                  <Home className="mr-2 h-4 w-4" />
                  Go Home
                </Button>
              </Link>
              <Button size="lg" variant="outline" onClick={() => window.history.back()} className="w-full sm:w-auto">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Go Back
              </Button>
            </div>

            {/* Helpful Links */}
            <div className="pt-12 border-t border-border">
              <p className="text-sm text-muted-foreground mb-6">Here are some helpful links instead:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link href="/" className="text-primary hover:underline text-sm">
                  Home
                </Link>
                <Link href="/projects" className="text-primary hover:underline text-sm">
                  Projects
                </Link>
                <Link href="/courses" className="text-primary hover:underline text-sm">
                  Courses
                </Link>
                <Link href="/about" className="text-primary hover:underline text-sm">
                  About
                </Link>
                <Link href="/blog" className="text-primary hover:underline text-sm">
                  Blog
                </Link>
                <Link href="/contact" className="text-primary hover:underline text-sm">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
