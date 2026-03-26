"use client"

import { useEffect, useState } from "react"
import { Heart, Quote, Sparkles } from "lucide-react"

const messages = [
  {
    text: "Eres la razon por la que sonrio cada dia, Danna. Tu amor me hace mejor persona.",
    author: "Tu Gilson",
  },
  {
    text: "En un mundo lleno de incertidumbre, tu amor es mi unica certeza, mi Danna hermosa.",
    author: "Siempre tuyo",
  },
  {
    text: "Cada momento contigo es un regalo que guardo en lo mas profundo de mi corazon.",
    author: "Con todo mi amor",
  },
  {
    text: "Gracias por elegirme cada dia, por amarme con mis defectos y virtudes, mi amor.",
    author: "Tu Gilson",
  },
  {
    text: "Eres mi persona favorita, mi mejor amiga, mi companera de vida, mi todo, Danna.",
    author: "Por siempre tuyo",
  },
  {
    text: "Contigo aprendi que el amor verdadero existe y esta en cada pequeno detalle.",
    author: "Gilson",
  },
]

export function LoveMessages() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("mensajes")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="mensajes" className="py-20 md:py-32 px-4 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-primary" size={28} />
            <h2 className="font-serif text-3xl md:text-5xl text-primary">
              Palabras del Corazón
            </h2>
            <Heart className="text-primary" size={28} fill="currentColor" />
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pequeñas cartas de amor escritas desde el alma.
          </p>
        </div>

        {/* Messages grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative bg-card rounded-2xl p-6 md:p-8 shadow-lg border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                {/* Quote icon */}
                <Quote className="absolute top-4 right-4 text-primary/20" size={40} />
                
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary/30 rounded-tl-2xl" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary/30 rounded-br-2xl" />

                {/* Content */}
                <div className="relative">
                  <p className="text-foreground text-lg md:text-xl leading-relaxed mb-6 italic">
                    {"\""}{message.text}{"\""}
                  </p>
                  
                  <div className="flex items-center gap-2">
                    <Heart className="text-primary" size={16} fill="currentColor" />
                    <span className="text-muted-foreground text-sm font-medium">
                      {message.author}
                    </span>
                  </div>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* Special message */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="inline-block bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 animate-pulse" />
            
            <div className="relative">
              <Heart className="mx-auto text-primary mb-4 animate-pulse-heart" size={48} fill="currentColor" />
              <p className="font-serif text-2xl md:text-4xl text-primary mb-4">
                Te Amo, Danna
              </p>
              <p className="text-muted-foreground text-lg max-w-md mx-auto">
                Estas palabras son pequenas para describir todo lo que siento por ti.
                Eres mi vida entera, mi amor.
              </p>
              <p className="text-primary font-medium mt-4">- Gilson</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
