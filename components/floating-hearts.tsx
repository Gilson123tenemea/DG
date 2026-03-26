"use client"

import { useEffect, useState } from "react"
import { Heart } from "lucide-react"

interface FloatingHeart {
  id: number
  left: number
  size: number
  duration: number
  delay: number
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<FloatingHeart[]>([])

  useEffect(() => {
    // Generate random hearts
    const generatedHearts: FloatingHeart[] = []
    for (let i = 0; i < 15; i++) {
      generatedHearts.push({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 20,
        duration: 15 + Math.random() * 20,
        delay: Math.random() * 10,
      })
    }
    setHearts(generatedHearts)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute text-primary/10 animate-fall"
          style={{
            left: `${heart.left}%`,
            top: "-50px",
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
          size={heart.size}
          fill="currentColor"
        />
      ))}
    </div>
  )
}
