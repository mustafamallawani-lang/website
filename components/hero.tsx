"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Video, Camera } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Hero() {
  const frameRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const [time, setTime] = useState("00:00:01")

  const { ref: heroRef, isVisible } = useScrollAnimation(0.2)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (frameRef.current && imgRef.current) {
        const frameWidth = frameRef.current.offsetWidth
        const frameHeight = frameRef.current.offsetHeight

        const frameX = e.clientX - frameWidth / 2
        const frameY = e.clientY - frameHeight / 2

        // Ensure frame stays within viewport bounds
        const maxX = window.innerWidth - frameWidth
        const maxY = window.innerHeight - frameHeight
        const clampedX = Math.max(0, Math.min(frameX, maxX))
        const clampedY = Math.max(0, Math.min(frameY, maxY))

        frameRef.current.style.left = `${clampedX}px`
        frameRef.current.style.top = `${clampedY}px`
        frameRef.current.style.transform = "none"

        imgRef.current.style.left = `${-clampedX}px`
        imgRef.current.style.top = `${-clampedY}px`
        imgRef.current.style.width = `${window.innerWidth}px`
        imgRef.current.style.height = `${window.innerHeight}px`
      }
    }

    document.addEventListener("mousemove", handleMouseMove)

    // Animate recording time
    const interval = setInterval(() => {
      setTime((prev) => {
        const [min, sec, ms] = prev.split(":").map(Number)
        const newMs = ms + 1
        if (newMs > 99) {
          const newSec = sec + 1
          if (newSec > 59) {
            return `${String(min + 1).padStart(2, "0")}:00:01`
          }
          return `${String(min).padStart(2, "0")}:${String(newSec).padStart(2, "0")}:01`
        }
        return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}:${String(newMs).padStart(2, "0")}`
      })
    }, 100)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  return (
    <section
      ref={heroRef}
      className={`relative h-screen overflow-hidden transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div
        className="fixed top-0 left-0 w-full h-full bg-cover bg-center z-[-1]"
        style={{
          backgroundImage: "url(/logo.png)",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundColor: "#0f172a",
          filter: "blur(2px) brightness(0.3)",
        }}
      />

      {/* Camera viewfinder frame */}
      <div
        ref={frameRef}
        className="absolute w-96 h-64 rounded-xl overflow-hidden pointer-events-none shadow-2xl border-2 border-white/70"
        style={{
          boxShadow: "0 0 25px rgba(0,0,0,0.4)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        <img
          ref={imgRef}
          src="/logo.png"
          alt="ROYAL logo"
          className="absolute object-contain"
          style={{
            width: "100vw",
            height: "100vh",
            left: "-50vw",
            top: "-50vh",
            backgroundColor: "#f8fafc",
          }}
        />

        {/* Camera overlay UI */}
        <div className="absolute inset-0 border-2 border-white/80 box-border">
          {/* Recording indicator */}
          <div className="absolute top-2 left-3 text-red-500 font-bold text-sm flex items-center">
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full mr-2 animate-pulse" />
            REC
          </div>

          {/* Time display */}
          <div className="absolute top-2 right-3 text-white font-mono text-sm">{time}</div>

          {/* Focus mark */}
          <div className="absolute top-1/2 left-1/2 w-15 h-10 border-2 border-white transform -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Content overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/40">
        <div className="text-center text-white px-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-creative/20 backdrop-blur-sm text-white text-sm font-medium mb-8">
            <Camera className="w-4 h-4" />
            Creative Marketing & Media Production
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance mb-8 leading-tight">
            We Capture
            <span className="block bg-gradient-to-r from-creative to-accent bg-clip-text text-transparent">
              Your Vision
            </span>
            <span className="block text-white/90">In Motion</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 text-balance mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional media production and marketing strategies that bring your brand to life through the lens of
            creativity.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="group bg-creative text-white hover:bg-creative/90 px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Video className="mr-2 h-5 w-5" />
              Start Recording
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="px-8 py-4 text-lg rounded-full border-2 border-creative/50 text-white hover:bg-creative/10 transition-all duration-300 bg-transparent backdrop-blur-sm"
            >
              View Our Reel
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
