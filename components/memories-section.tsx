"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, MapPin, Gift, Star, ChevronLeft, ChevronRight, Sparkles } from "lucide-react"
import Image from "next/image"

const memories = [
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-nd4zRjHiTb9T5O6QT50iB4c9ifaOxt.jpeg",
    title: "Miradores de Cuenca",
    description: "Esa noche mirando las luces de la ciudad, soñando juntos con nuestro futuro.",
    icon: MapPin,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-VsP8Wm2m5cr72Xwl1hsPbdIOHJ7FF9.jpeg",
    title: "Noches Juntos",
    description: "Esos momentos de alegria que guardamos en nuestros corazones.",
    icon: Heart,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/15-g5OmqcqIhWySDO6BCJA4w1DiU9GdM2.jpeg",
    title: "Sorpresas Especiales",
    description: "Cada detalle que compartimos demuestra lo mucho que nos queremos.",
    icon: Gift,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-wqLOSZOteeoRMiwXZTtaEOZlINE38f.jpeg",
    title: "Nuestro Rincon",
    description: "Ese lugar especial lleno de recuerdos, figuras y momentos compartidos.",
    icon: Star,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/16-P6IDecb5FR7ZSyc7ZrQPw6ArXgZZ6R.jpeg",
    title: "Nuestros Peluches",
    description: "Patito y Panda, testigos de nuestro amor y companeros de aventuras.",
    icon: Heart,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/18-V50KA847sERXdNj23O2oLV6vZJKE9v.jpeg",
    title: "Mirando la Ciudad",
    description: "Juntos admirando las luces, prometiendonos amor eterno.",
    icon: MapPin,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20-HmPczjvf1nNCTa9VQrdopDihSX62YN.jpeg",
    title: "Momentos Intimos",
    description: "En cualquier lugar, juntos siempre estamos mejor.",
    icon: Heart,
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/21-vpcfCSZa0eCsNDGTMmPSInXD8o3Kqf.jpeg",
    title: "Gaming Juntos",
    description: "Noches de videojuegos, risas y competencias amistosas.",
    icon: Star,
  },
]

export function MemoriesSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isPrinting, setIsPrinting] = useState(false)
  const [printProgress, setPrintProgress] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("momentos")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  // Auto-advance slideshow
  useEffect(() => {
    if (!isVisible) return
    
    const interval = setInterval(() => {
      setIsPrinting(true)
      setPrintProgress(0)
      
      // Animate print progress
      const printInterval = setInterval(() => {
        setPrintProgress(prev => {
          if (prev >= 100) {
            clearInterval(printInterval)
            return 100
          }
          return prev + 2
        })
      }, 30)
      
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % memories.length)
        setIsPrinting(false)
        setPrintProgress(0)
      }, 1500)
    }, 5000)

    return () => clearInterval(interval)
  }, [isVisible])

  const goToPrevious = useCallback(() => {
    setIsPrinting(true)
    setPrintProgress(0)
    const printInterval = setInterval(() => {
      setPrintProgress(prev => {
        if (prev >= 100) {
          clearInterval(printInterval)
          return 100
        }
        return prev + 5
      })
    }, 20)
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length)
      setIsPrinting(false)
    }, 500)
  }, [])

  const goToNext = useCallback(() => {
    setIsPrinting(true)
    setPrintProgress(0)
    const printInterval = setInterval(() => {
      setPrintProgress(prev => {
        if (prev >= 100) {
          clearInterval(printInterval)
          return 100
        }
        return prev + 5
      })
    }, 20)
    
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % memories.length)
      setIsPrinting(false)
    }, 500)
  }, [])

  const currentMemory = memories[currentIndex]
  const Icon = currentMemory.icon

  return (
    <section id="momentos" className="py-20 md:py-32 px-4 bg-gradient-to-b from-background via-primary/5 to-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="text-primary" size={28} />
            </motion.div>
            <h2 className="font-heading text-3xl md:text-5xl text-primary">
              Nuestros Momentos
            </h2>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart className="text-primary" size={28} fill="currentColor" />
            </motion.div>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Una coleccion de recuerdos que cuentan la historia de amor de Gilson y Danna.
          </p>
        </motion.div>

        {/* Polaroid-style memory display */}
        <motion.div
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Main polaroid frame */}
          <div className="relative bg-card rounded-lg shadow-2xl p-4 md:p-6 mx-4">
            {/* Printer effect overlay */}
            <AnimatePresence>
              {isPrinting && (
                <motion.div
                  className="absolute inset-0 z-20 bg-card rounded-lg flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="text-center">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <p className="text-muted-foreground">Imprimiendo recuerdo...</p>
                    <div className="w-48 h-2 bg-muted rounded-full mt-3 overflow-hidden">
                      <motion.div 
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${printProgress}%` }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Image container with reveal animation */}
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  animate={{ clipPath: "inset(0 0 0% 0)" }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <Image
                    src={currentMemory.image}
                    alt={currentMemory.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 800px"
                    priority
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating hearts on image */}
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-white/60"
                  style={{ left: `${20 + i * 15}%`, bottom: "10%" }}
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                >
                  <Heart size={16} fill="currentColor" />
                </motion.div>
              ))}
            </div>

            {/* Memory info */}
            <motion.div 
              className="mt-6 text-center"
              key={`info-${currentIndex}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Icon className="text-primary" size={24} />
                <h3 className="font-heading text-2xl md:text-3xl text-primary">
                  {currentMemory.title}
                </h3>
              </div>
              <p className="text-muted-foreground text-lg">
                {currentMemory.description}
              </p>
            </motion.div>

            {/* Navigation arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-2 md:-left-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-card rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors z-30"
              aria-label="Previous memory"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 md:-right-16 top-1/2 -translate-y-1/2 w-12 h-12 bg-card rounded-full shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors z-30"
              aria-label="Next memory"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {memories.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsPrinting(true)
                  setTimeout(() => {
                    setCurrentIndex(index)
                    setIsPrinting(false)
                  }, 300)
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-primary/30 hover:bg-primary/50"
                }`}
                aria-label={`Go to memory ${index + 1}`}
              />
            ))}
          </div>

          {/* Decorative elements */}
          <motion.div
            className="absolute -top-8 -left-8 text-4xl"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <span className="opacity-50">*</span>
          </motion.div>
          <motion.div
            className="absolute -bottom-8 -right-8 text-4xl"
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          >
            <span className="opacity-50">*</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
