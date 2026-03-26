"use client"

import { Heart, ArrowUp } from "lucide-react"

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative py-16 md:py-24 px-4 bg-gradient-to-b from-background to-primary/10 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {["🌸", "🌺", "🌷", "💐", "🌹", "💕"].map((flower, i) => (
          <span
            key={i}
            className="absolute text-xl md:text-2xl opacity-30"
            style={{
              left: `${10 + i * 15}%`,
              bottom: `${10 + (i % 3) * 20}%`,
              transform: `rotate(${i * 30}deg)`,
            }}
          >
            {flower}
          </span>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        {/* Final message */}
        <div className="mb-12">
          <Heart 
            className="mx-auto text-primary mb-6 animate-pulse-heart" 
            size={60} 
            fill="currentColor"
          />
          <h2 className="font-serif text-3xl md:text-5xl text-primary mb-6">
            Gracias por ser mi todo
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Cada dia a tu lado es una bendicion, Danna. Gracias por amarme, por elegirme,
            por ser mi companera en esta hermosa aventura llamada vida.
            Te amo infinitamente, mi amor. 
          </p>
        </div>

        {/* Signature */}
        <div className="mb-12">
          <p className="font-serif text-2xl md:text-3xl text-primary mb-2">
            Con todo mi amor,
          </p>
          <p className="font-serif text-3xl md:text-4xl text-primary">
            Tu Gilson
          </p>
        </div>

        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-primary/50" />
          <Heart className="text-primary" size={16} fill="currentColor" />
          <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-primary/50" />
        </div>

        {/* Back to top */}
        <button
          onClick={scrollToTop}
          className="group inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowUp className="group-hover:-translate-y-1 transition-transform" size={20} />
          <span>Volver arriba</span>
        </button>

        {/* Copyright */}
        <p className="mt-8 text-muted-foreground/60 text-sm">
          Hecho con 
          <Heart className="inline mx-1 text-primary" size={14} fill="currentColor" />
          para ti
        </p>
      </div>
    </footer>
  )
}
