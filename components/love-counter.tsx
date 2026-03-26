"use client"

import { useEffect, useState } from "react"
import { Heart, Calendar, Clock, Gift, Sparkles } from "lucide-react"

interface TimeUnit {
  value: number
  label: string
  sublabel?: string
}

interface Anniversary {
  name: string
  date: Date
  isPast: boolean
  daysUntil: number
}

export function LoveCounter() {
  const [timeUnits, setTimeUnits] = useState<TimeUnit[]>([
    { value: 0, label: "Años", sublabel: "de amor" },
    { value: 0, label: "Meses", sublabel: "juntos" },
    { value: 0, label: "Días", sublabel: "felices" },
    { value: 0, label: "Horas", sublabel: "contigo" },
  ])
  const [seconds, setSeconds] = useState(0)
  const [totalDays, setTotalDays] = useState(0)
  const [anniversaries, setAnniversaries] = useState<Anniversary[]>([])
  const [isVisible, setIsVisible] = useState(false)

  // Fecha de inicio de la relacion - 31 de octubre de 2025
  const startDate = new Date("2025-10-31T00:00:00")

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date()
      const diff = now.getTime() - startDate.getTime()

      // Si la fecha de inicio es en el futuro, mostrar 0
      if (diff < 0) {
        setTimeUnits([
          { value: 0, label: "Años", sublabel: "de amor" },
          { value: 0, label: "Meses", sublabel: "juntos" },
          { value: 0, label: "Días", sublabel: "felices" },
          { value: 0, label: "Horas", sublabel: "contigo" },
        ])
        setSeconds(0)
        setTotalDays(0)
        return
      }

      const totalDaysCalc = Math.floor(diff / (24 * 60 * 60 * 1000))
      setTotalDays(totalDaysCalc)

      const years = Math.floor(diff / (365.25 * 24 * 60 * 60 * 1000))
      const remainingAfterYears = diff % (365.25 * 24 * 60 * 60 * 1000)
      const months = Math.floor(remainingAfterYears / (30.44 * 24 * 60 * 60 * 1000))
      const remainingAfterMonths = remainingAfterYears % (30.44 * 24 * 60 * 60 * 1000)
      const days = Math.floor(remainingAfterMonths / (24 * 60 * 60 * 1000))
      const remainingAfterDays = remainingAfterMonths % (24 * 60 * 60 * 1000)
      const hours = Math.floor(remainingAfterDays / (60 * 60 * 1000))
      const remainingAfterHours = remainingAfterDays % (60 * 60 * 1000)
      const mins = Math.floor(remainingAfterHours / (60 * 1000))
      const secs = Math.floor((remainingAfterHours % (60 * 1000)) / 1000)

      setTimeUnits([
        { value: years, label: "Años", sublabel: "de amor" },
        { value: months, label: "Meses", sublabel: "juntos" },
        { value: days, label: "Días", sublabel: "felices" },
        { value: hours, label: "Horas", sublabel: "contigo" },
        { value: mins, label: "Minutos", sublabel: "especiales" },
      ])
      setSeconds(secs)

      // Calcular aniversarios
      const currentYear = now.getFullYear()
      const anniversaryList: Anniversary[] = []

      for (let i = 0; i <= 10; i++) {
        const anniversaryDate = new Date(startDate)
        anniversaryDate.setFullYear(startDate.getFullYear() + i)
        
        const daysUntil = Math.ceil((anniversaryDate.getTime() - now.getTime()) / (24 * 60 * 60 * 1000))
        const isPast = anniversaryDate.getTime() < now.getTime()

        if (i === 0) continue // Skip the start date itself

        let name = ""
        if (i === 1) name = "Primer Aniversario"
        else if (i === 2) name = "Segundo Aniversario"
        else if (i === 3) name = "Tercer Aniversario"
        else if (i === 4) name = "Cuarto Aniversario"
        else if (i === 5) name = "Quinto Aniversario"
        else name = `${i}to Aniversario`

        anniversaryList.push({
          name,
          date: anniversaryDate,
          isPast,
          daysUntil
        })
      }

      setAnniversaries(anniversaryList.slice(0, 5))
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById("contador")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    })
  }

  return (
    <section 
      id="contador" 
      className="py-20 md:py-32 px-4 bg-gradient-to-b from-background via-primary/5 to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Section title */}
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-primary animate-pulse" size={28} />
            <h2 className="font-serif text-3xl md:text-5xl text-primary">
              Gilson & Danna
            </h2>
            <Sparkles className="text-primary animate-pulse" size={28} />
          </div>
          <p className="text-muted-foreground text-lg flex items-center justify-center gap-2">
            <Calendar className="text-primary" size={18} />
            Juntos desde el 31 de octubre de 2025
          </p>
          <p className="text-primary/80 text-sm mt-2 font-medium">
            {totalDays > 0 ? `${totalDays.toLocaleString()} dias de amor puro` : "Nuestra historia esta por comenzar"}
          </p>
        </div>

        {/* Main counter cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-8">
          {timeUnits.map((unit, index) => (
            <div
              key={unit.label}
              className={`relative group transition-all duration-700 ${
                isVisible 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-card rounded-2xl p-4 md:p-6 shadow-lg border border-border hover:shadow-xl hover:scale-105 hover:border-primary/30 transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative">
                  <span className="block text-3xl md:text-5xl font-bold text-primary mb-1 tabular-nums">
                    {unit.value.toString().padStart(2, '0')}
                  </span>
                  <span className="text-foreground text-sm md:text-base font-medium">
                    {unit.label}
                  </span>
                  <span className="block text-muted-foreground text-xs mt-1">
                    {unit.sublabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Seconds counter - animated */}
        <div className={`mb-12 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
          <div className="inline-flex items-center gap-3 bg-primary/10 rounded-full px-6 py-3 border border-primary/20">
            <Heart className="text-primary animate-pulse" size={20} fill="currentColor" />
            <span className="text-2xl md:text-3xl font-bold text-primary tabular-nums">
              {seconds.toString().padStart(2, '0')}
            </span>
            <span className="text-muted-foreground">segundos</span>
            <Clock className="text-primary" size={18} />
          </div>
        </div>

        {/* Anniversaries section */}
        <div className={`bg-card rounded-3xl p-6 md:p-8 shadow-xl border border-border transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Gift className="text-primary" size={24} />
            <h3 className="font-serif text-2xl md:text-3xl text-foreground">
              Nuestros Aniversarios
            </h3>
            <Gift className="text-primary" size={24} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {anniversaries.map((anniversary, index) => (
              <div 
                key={anniversary.name}
                className={`relative p-4 rounded-xl transition-all duration-500 ${
                  anniversary.isPast 
                    ? "bg-muted/50 border border-muted" 
                    : anniversary.daysUntil <= 30 
                      ? "bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-primary animate-pulse" 
                      : "bg-secondary/50 border border-secondary hover:border-primary/30"
                }`}
                style={{ transitionDelay: `${800 + index * 100}ms` }}
              >
                {anniversary.daysUntil <= 30 && anniversary.daysUntil > 0 && (
                  <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-bold">
                    Pronto!
                  </div>
                )}
                
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${anniversary.isPast ? "bg-muted" : "bg-primary/20"}`}>
                    {anniversary.isPast ? (
                      <Heart className="text-muted-foreground" size={18} fill="currentColor" />
                    ) : (
                      <Heart className="text-primary" size={18} />
                    )}
                  </div>
                  <div className="text-left flex-1">
                    <p className={`font-semibold ${anniversary.isPast ? "text-muted-foreground" : "text-foreground"}`}>
                      {anniversary.name}
                    </p>
                    <p className={`text-sm ${anniversary.isPast ? "text-muted-foreground/70" : "text-muted-foreground"}`}>
                      {formatDate(anniversary.date)}
                    </p>
                    {!anniversary.isPast && (
                      <p className="text-xs text-primary font-medium mt-1">
                        {anniversary.daysUntil === 0 
                          ? "Hoy es el dia!" 
                          : anniversary.daysUntil === 1 
                            ? "Manana!" 
                            : `Faltan ${anniversary.daysUntil} dias`}
                      </p>
                    )}
                    {anniversary.isPast && (
                      <p className="text-xs text-muted-foreground/70 mt-1">
                        Celebrado
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Love message */}
        <div className={`mt-10 p-6 md:p-8 bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl border border-primary/20 transition-all duration-1000 delay-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed">
            {"\""}Cada segundo a tu lado es un tesoro, Danna.
            Gracias por hacer de mi vida una aventura llena de amor.{"\""}
          </p>
          <p className="text-primary font-medium mt-4">- Gilson</p>
        </div>
      </div>
    </section>
  )
}
