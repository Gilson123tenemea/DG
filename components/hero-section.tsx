"use client"

import { useEffect, useState, useMemo } from "react"
import { Heart, ChevronDown } from "lucide-react"

interface HeartData {
  left: number
  duration: number
  delay: number
  size: number
}

export function HeroSection() {
  const [showText, setShowText] = useState(false)
  const [showSubtext, setShowSubtext] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [hearts, setHearts] = useState<HeartData[]>([])

  useEffect(() => {
    // Generate random values only on client side
    setMounted(true)
    setHearts(
      Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        duration: 10 + Math.random() * 20,
        delay: Math.random() * 10,
        size: 20 + Math.random() * 30,
      }))
    )

    const timer1 = setTimeout(() => setShowText(true), 500)
    const timer2 = setTimeout(() => setShowSubtext(true), 2000)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  const scrollToContent = () => {
    const element = document.getElementById("contador")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Animated hearts background - only render after mount to avoid hydration mismatch */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {hearts.map((heart, i) => (
            <Heart
              key={i}
              className="absolute text-primary/20 animate-fall"
              style={{
                left: `${heart.left}%`,
                animationDuration: `${heart.duration}s`,
                animationDelay: `${heart.delay}s`,
              }}
              size={heart.size}
            />
          ))}
        </div>
      )}

      {/* Floating flowers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["🌸", "🌺", "🌷", "💐", "🌹"].map((flower, i) => (
          <span
            key={i}
            className="absolute text-2xl md:text-4xl animate-float-slow opacity-60"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {flower}
          </span>
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Animated heart */}
        <div className="mb-8">
          <Heart 
            className="mx-auto text-primary animate-pulse-heart" 
            size={80} 
            fill="currentColor"
          />
        </div>

        {/* Main title with typing effect */}
        <div className="overflow-hidden">
          <h1 
            className={`font-serif text-5xl md:text-7xl lg:text-8xl text-primary mb-6 transition-all duration-1000 ${
              showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Para Ti, Danna
          </h1>
        </div>

        {/* Subtitle */}
        <p 
          className={`text-lg md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${
            showSubtext ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Cada momento contigo es un regalo que guardo en mi corazon.
          Esta pagina es mi forma de decirte cuanto te amo, mi Danna.
        </p>
        <p 
          className={`text-primary font-medium transition-all duration-1000 delay-700 ${
            showSubtext ? "opacity-100" : "opacity-0"
          }`}
        >
          Con amor, Gilson
        </p>

        {/* Decorative line */}
        <div className={`flex items-center justify-center gap-4 mb-12 mt-8 transition-all duration-1000 delay-700 ${
          showSubtext ? "opacity-100" : "opacity-0"
        }`}>
          <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-primary/50" />
          <Heart className="text-primary" size={16} fill="currentColor" />
          <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-primary/50" />
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          className={`animate-bounce cursor-pointer transition-all duration-1000 delay-1000 ${
            showSubtext ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Scroll down"
        >
          <ChevronDown className="mx-auto text-primary" size={40} />
        </button>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
