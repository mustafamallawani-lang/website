"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function About() {
  const { ref: aboutRef, isVisible } = useScrollAnimation(0.2)

  return (
    <section
      id="about"
      ref={aboutRef}
      className={`py-20 px-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance mb-8">
              Dedicated to Creativity,
              <span className="block text-muted-foreground">Culture & Growth</span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Royal Media Solutions is a creative hub where brands and businesses come to define who they are, sharpen
                their vision, and carve out what's next.
              </p>
              <p>
                We help brands find their voice through storytelling and strategic marketing. Our team of creative
                professionals works in sync to ensure the best ideas don't just happen, they flow.
              </p>
              <p>
                That's why we created our unique approach - a new way to pause, reset, and spark the thinking that fuels
                not just careers, but entire brand ecosystems.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">25+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
              <img
                src="/creative-team-working-on-marketing-strategy.jpg"
                alt="Our creative team"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img
                  src="/modern-office-workspace-design.jpg"
                  alt="Our workspace"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                <img src="/creative-brainstorming.png" alt="Creative process" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
