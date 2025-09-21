"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const projects = [
  {
    title: "Brand Identity for Tech Startup",
    category: "Branding",
    description: "Complete brand development including logo, color palette, and brand guidelines.",
    image: "/modern-tech-startup-brand-identity-design.jpg",
  },
  {
    title: "Product Launch Campaign",
    category: "Marketing",
    description: "Multi-channel marketing campaign that increased brand awareness by 300%.",
    image: "/successful-product-launch-marketing-campaign.jpg",
  },
  {
    title: "Corporate Documentary",
    category: "Video Production",
    description: "Professional documentary showcasing company culture and values.",
    image: "/professional-corporate-documentary-production.jpg",
  },
  {
    title: "E-commerce Photography",
    category: "Photography",
    description: "High-quality product photography for online retail platform.",
    image: "/professional-ecommerce-product-photography.jpg",
  },
  {
    title: "Social Media Strategy",
    category: "Digital Marketing",
    description: "Comprehensive social media strategy that doubled engagement rates.",
    image: "/successful-social-media-marketing-strategy.jpg",
  },
  {
    title: "Event Coverage",
    category: "Media Production",
    description: "Complete event documentation including photography and videography.",
    image: "/professional-event-coverage-photography-video.jpg",
  },
]

export function Portfolio() {
  const { ref: portfolioRef, isVisible } = useScrollAnimation(0.2)

  return (
    <section
      id="portfolio"
      ref={portfolioRef}
      className={`py-20 px-6 bg-muted/30 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-6">Our Work</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            A showcase of our recent projects and creative solutions for diverse clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-primary font-medium mb-2">{project.category}</div>
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                <Button variant="ghost" size="sm" className="group/btn p-0 h-auto">
                  View Project
                  <ExternalLink className="ml-2 h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
