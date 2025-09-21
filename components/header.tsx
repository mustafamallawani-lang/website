"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Sparkles } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="text-2xl font-bold tracking-tight">
              ROYAL<span className="gradient-text">MS</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              className="text-sm font-medium hover:text-primary transition-all duration-300 relative group"
            >
              Services
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#about"
              className="text-sm font-medium hover:text-primary transition-all duration-300 relative group"
            >
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#portfolio"
              className="text-sm font-medium hover:text-primary transition-all duration-300 relative group"
            >
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a
              href="#contact"
              className="text-sm font-medium hover:text-primary transition-all duration-300 relative group"
            >
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </a>
            <Button className="ml-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Get Started
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border/50 pt-4 glass-effect rounded-lg">
            <div className="flex flex-col space-y-4 p-4">
              <a href="#services" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Services
              </a>
              <a href="#about" className="text-sm font-medium hover:text-primary transition-colors py-2">
                About
              </a>
              <a href="#portfolio" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Portfolio
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors py-2">
                Contact
              </a>
              <Button className="mt-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Get Started
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
