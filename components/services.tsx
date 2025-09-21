"use client"

import { useEffect, useRef, useState } from "react"

const services = [
  {
    category: "SEO",
    title: "MARKETING",
    description:
      "We utilize a diverse blend of strategic channels and tailored tactics, each carefully selected and refined to effectively reach your goals.",
    image: "/professional-marketing-team-working-on-strategy.jpg",
    side: "right",
  },
  {
    category: "BUSINESS",
    title: "BRANDING",
    description:
      "A thoughtful craft rooted in storytelling and design—shaping perceptions, stirring emotions, and curating meaningful experiences.",
    image: "/creative-branding-design-process.jpg",
    side: "left",
  },
  {
    category: "WEBSITE",
    title: "DESIGN",
    description:
      "Driven by a deep passion for design, we craft meaningful visuals that spark emotion and leave a powerful, lasting impression on your audience.",
    image: "/modern-website-design.png",
    side: "right",
  },
  {
    category: "FRONT-END",
    title: "PROTOTYPE",
    description:
      "Highlighting the essential features, interactive elements, and practical functionalities that bring your idea to life.",
    image: "/interactive-prototype-development.jpg",
    side: "left",
  },
]

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
        const sectionHeight = sectionRef.current.offsetHeight
        const viewportHeight = window.innerHeight

        const progress = Math.max(0, Math.min(1, (viewportHeight - rect.top) / (sectionHeight + viewportHeight)))
        setScrollProgress(progress)
      }
    }

    window.addEventListener("scroll", handleScroll)

    serviceRefs.current.forEach((ref, index) => {
      if (ref) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveIndex(index)
              }
            })
          },
          {
            threshold: 0.6,
            rootMargin: "-20% 0px -20% 0px",
          },
        )
        observer.observe(ref)
        observers.push(observer)
      }
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
      observers.forEach((observer) => observer.disconnect())
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-background">
      {/* Header Section */}
      <div className="h-screen flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-[12rem] md:text-[16rem] font-bold tracking-tight leading-none">SERVICES</h1>
        <div className="mt-8 max-w-2xl">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">OUR AGENCY'S</p>
          <h2 className="text-4xl md:text-5xl font-light leading-tight">
            Specializing In
            <br />
            Bringing Innovative
            <br />
            Ideas To Life.
          </h2>
        </div>
      </div>

      {/* Services Content */}
      <div className="relative">
        {/* Sticky Image Container - Centered and properly sized like reference */}
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div
            className="relative w-[320px] h-[400px] rounded-2xl overflow-hidden"
            style={{
              opacity:
                activeIndex === 0
                  ? Math.min(1, scrollProgress * 3)
                  : activeIndex === services.length - 1
                    ? Math.max(0, 1 - (scrollProgress - 0.7) * 3)
                    : 1,
            }}
          >
            {services.map((service, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-1000 ease-out ${
                  activeIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`}
              >
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Service Text Sections - Better alignment and text fade animations */}
        <div className="relative -mt-[100vh]">
          {services.map((service, index) => (
            <div key={index} ref={(el) => (serviceRefs.current[index] = el)} className="h-screen flex items-center">
              <div className="w-full max-w-[1400px] mx-auto px-16">
                <div className="flex items-center justify-between">
                  {service.side === "left" ? (
                    <>
                      <div
                        className="w-[35%] pr-16"
                        style={{
                          opacity: activeIndex === index ? 1 : 0,
                          transform: `translateY(${activeIndex === index ? "0" : "30px"})`,
                          transition: "all 0.8s ease-out",
                        }}
                      >
                        <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
                          {service.category}
                        </p>
                        <h3 className="text-7xl font-light mb-8 leading-tight tracking-tight">{service.title}</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                          {service.description}
                        </p>
                        <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.21 2.08-.64 3-1.22.92.58 1.91 1.01 3 1.22 5.16-1 9-5.45 9-11V7l-10-5z" />
                          </svg>
                          LEARN MORE
                        </button>
                      </div>
                      <div className="w-[65%]"></div>
                    </>
                  ) : (
                    <>
                      <div className="w-[65%]"></div>
                      <div
                        className="w-[35%] pl-16"
                        style={{
                          opacity: activeIndex === index ? 1 : 0,
                          transform: `translateY(${activeIndex === index ? "0" : "30px"})`,
                          transition: "all 0.8s ease-out",
                        }}
                      >
                        <p className="text-sm uppercase tracking-wider text-muted-foreground mb-4">
                          {service.category}
                        </p>
                        <h3 className="text-7xl font-light mb-8 leading-tight tracking-tight">{service.title}</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
                          {service.description}
                        </p>
                        <button className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10 9 11 1.09-.21 2.08-.64 3-1.22.92.58 1.91 1.01 3 1.22 5.16-1 9-5.45 9-11V7l-10-5z" />
                          </svg>
                          LEARN MORE
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress Indicator */}
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50">
          <div className="flex flex-col gap-3">
            {services.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "bg-foreground scale-125" : "bg-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
