"use client"

import { useEffect, useState } from "react"
import { Camera, Heart, X, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const photos = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1-FpZFx5KMp9BxZNfEbVBslS6jDrAbsB.jpeg",
    caption: "Tomados de la mano, juntos por siempre",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2-KdPO7wew7QN909DM7slg393OMAW066.jpeg",
    caption: "Nuestro amor brilla con mil colores",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4-VsP8Wm2m5cr72Xwl1hsPbdIOHJ7FF9.jpeg",
    caption: "Momentos de felicidad juntos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5-0IwCE1sPfM2s4D9v06W2fPZZioScyv.jpeg",
    caption: "Tu sonrisa ilumina mi mundo",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/11-ykOr3XMWNxqCzKQmrAOfnCrFt5KOfN.jpeg",
    caption: "Noches mágicas contigo",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/12-NljjfxjVzG3M9I7NPBl69RUyeAYGPx.jpeg",
    caption: "Siempre tomados de la mano",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/17-uWJaw3IRv7O4WecYGrcInrqIxTi2lx.jpeg",
    caption: "Caminando juntos por la vida",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/18-V50KA847sERXdNj23O2oLV6vZJKE9v.jpeg",
    caption: "Admirando la ciudad, soñando juntos",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-nd4zRjHiTb9T5O6QT50iB4c9ifaOxt.jpeg",
    caption: "Las luces de la ciudad a nuestros pies",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20-HmPczjvf1nNCTa9VQrdopDihSX62YN.jpeg",
    caption: "Momentos íntimos y especiales",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/22-yIKCi7YOH8rmAqUQ33j8KV6wrC45An.jpeg",
    caption: "Nuestro corazón es uno solo",
  },
]

export function PhotoGallery() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById("galeria")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const openLightbox = (index: number) => {
    setSelectedPhoto(index)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setSelectedPhoto(null)
    document.body.style.overflow = "auto"
  }

  const navigatePhoto = (direction: "prev" | "next") => {
    if (selectedPhoto === null) return
    if (direction === "prev") {
      setSelectedPhoto(selectedPhoto === 0 ? photos.length - 1 : selectedPhoto - 1)
    } else {
      setSelectedPhoto(selectedPhoto === photos.length - 1 ? 0 : selectedPhoto + 1)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto === null) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") navigatePhoto("prev")
      if (e.key === "ArrowRight") navigatePhoto("next")
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedPhoto])

  return (
    <section id="galeria" className="py-20 md:py-32 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section title */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="text-primary" size={28} />
            <h2 className="font-serif text-3xl md:text-5xl text-primary">
              Nuestros Momentos
            </h2>
            <Heart className="text-primary" size={28} fill="currentColor" />
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cada foto cuenta una historia de amor, cada momento es un recuerdo que atesoramos juntos.
          </p>
        </div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`group relative aspect-square overflow-hidden rounded-2xl cursor-pointer photo-card transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => openLightbox(index)}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-medium line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </div>

              {/* Heart icon */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Heart className="text-white drop-shadow-lg" size={24} fill="currentColor" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto !== null && (
          <div 
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button 
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors z-10"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X size={32} />
            </button>

            {/* Navigation */}
            <button
              className="absolute left-4 text-white hover:text-primary transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); navigatePhoto("prev"); }}
              aria-label="Previous"
            >
              <ChevronLeft size={40} />
            </button>

            <button
              className="absolute right-4 text-white hover:text-primary transition-colors z-10 p-2"
              onClick={(e) => { e.stopPropagation(); navigatePhoto("next"); }}
              aria-label="Next"
            >
              <ChevronRight size={40} />
            </button>

            {/* Image */}
            <div 
              className="relative max-w-4xl max-h-[80vh] w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={photos[selectedPhoto].src}
                alt={photos[selectedPhoto].caption}
                width={1200}
                height={800}
                className="object-contain w-full h-full max-h-[80vh] rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                <p className="text-white text-center text-lg font-medium">
                  {photos[selectedPhoto].caption}
                </p>
              </div>
            </div>

            {/* Photo counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
              {selectedPhoto + 1} / {photos.length}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
