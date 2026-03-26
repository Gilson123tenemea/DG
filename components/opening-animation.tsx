"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Particle {
  left: string
  background: string
  duration: number
  delay: number
}

export function OpeningAnimation({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0)
  const [particles, setParticles] = useState<Particle[]>([])

  // ✅ Generar partículas solo en el cliente
  useEffect(() => {
    setParticles(
      [...Array(20)].map((_, i) => ({
        left: `${Math.random() * 100}%`,
        background: `hsl(${340 + Math.random() * 30}, 70%, ${70 + Math.random() * 20}%)`,
        duration: 4 + Math.random() * 3,
        delay: Math.random() * 2,
      }))
    )
  }, [])

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2500),
      setTimeout(() => setStage(4), 3500),
      setTimeout(() => setStage(5), 5000),
      setTimeout(() => onComplete(), 6000),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onComplete])

  return (
    <AnimatePresence>
      {stage < 5 && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Floating petals background */}
          <div className="absolute inset-0 overflow-hidden">
            {/* ✅ Usar particles del estado, no Math.random() en render */}
            {particles.map((p, i) => (
              <motion.div
                key={i}
                className="absolute w-4 h-4 rounded-full"
                style={{
                  left: p.left,
                  background: p.background,
                }}
                initial={{ y: -20, opacity: 0, rotate: 0 }}
                animate={{
                  y: ["0vh", "100vh"],
                  opacity: [0, 1, 1, 0],
                  rotate: [0, 360],
                  x: [0, Math.sin(i) * 50, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          {/* Center content */}
          <div className="relative flex flex-col items-center">
            <motion.div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Outer petals */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`outer-${i}`}
                  className="absolute left-1/2 top-1/2 w-16 h-24 md:w-20 md:h-28 rounded-full bg-gradient-to-t from-rose-400 to-pink-300"
                  style={{ originX: 0.5, originY: 1, rotate: i * 45 }}
                  initial={{ scale: 0, y: 0 }}
                  animate={stage >= 1 ? { scale: [0, 1.2, 1], y: [-48, -60, -56] } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                />
              ))}

              {/* Middle petals */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`middle-${i}`}
                  className="absolute left-1/2 top-1/2 w-12 h-20 md:w-14 md:h-24 rounded-full bg-gradient-to-t from-rose-300 to-pink-200"
                  style={{ originX: 0.5, originY: 1, rotate: i * 45 + 22.5 }}
                  initial={{ scale: 0, y: 0 }}
                  animate={stage >= 2 ? { scale: [0, 1.2, 1], y: [-40, -50, -46] } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                />
              ))}

              {/* Inner petals */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`inner-${i}`}
                  className="absolute left-1/2 top-1/2 w-8 h-14 md:w-10 md:h-16 rounded-full bg-gradient-to-t from-pink-200 to-rose-100"
                  style={{ originX: 0.5, originY: 1, rotate: i * 60 }}
                  initial={{ scale: 0, y: 0 }}
                  animate={stage >= 2 ? { scale: [0, 1.2, 1], y: [-32, -40, -36] } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                />
              ))}

              {/* Center */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-amber-300 to-yellow-400"
                initial={{ scale: 0 }}
                animate={stage >= 2 ? { scale: [0, 1.3, 1] } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
              />

              {/* Sparkles */}
              {stage >= 3 && [...Array(12)].map((_, i) => (
                <motion.div
                  key={`sparkle-${i}`}
                  className="absolute left-1/2 top-1/2 w-2 h-2 bg-yellow-300 rounded-full"
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    x: Math.cos(i * 30 * Math.PI / 180) * 120,
                    y: Math.sin(i * 30 * Math.PI / 180) * 120,
                  }}
                  transition={{ duration: 1, delay: i * 0.1, repeat: Infinity, repeatDelay: 1 }}
                />
              ))}
            </motion.div>

            {/* Text */}
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={stage >= 3 ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <motion.p
                className="text-lg text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={stage >= 3 ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
              >
                Para mi amor
              </motion.p>
              <motion.h1
                className="font-heading text-5xl md:text-7xl text-primary mt-2"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={stage >= 4 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, type: "spring" }}
              >
                Danna
              </motion.h1>
              <motion.p
                className="text-muted-foreground mt-4 text-lg"
                initial={{ opacity: 0 }}
                animate={stage >= 4 ? { opacity: 1 } : {}}
                transition={{ delay: 0.5 }}
              >
                De tu Gilson
              </motion.p>
            </motion.div>

            {/* Hearts */}
            {stage >= 4 && [...Array(8)].map((_, i) => (
              <motion.svg
                key={`heart-${i}`}
                className="absolute text-primary"
                style={{ left: `${20 + i * 10}%` }}
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                initial={{ y: 100, opacity: 0, scale: 0 }}
                animate={{ y: [-50, -200], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
                transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, repeatDelay: 1 }}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </motion.svg>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}