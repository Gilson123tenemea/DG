"use client"

import { useState, useRef, useEffect } from "react"
import { Music, Play, Pause, Volume2, VolumeX } from "lucide-react"

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [showTooltip, setShowTooltip] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Ocultar tooltip después de 5 segundos
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000)
    return () => clearTimeout(timer)
  }, [])

  // Autoplay después del primer clic (para evitar bloqueo del navegador)
  useEffect(() => {
    const handleFirstClick = () => {
      if (audioRef.current && !isPlaying) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {})
      }
      window.removeEventListener("click", handleFirstClick)
    }

    window.addEventListener("click", handleFirstClick)

    return () => window.removeEventListener("click", handleFirstClick)
  }, [isPlaying])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play().catch(() => {})
      }
      setIsPlaying(!isPlaying)
      setShowTooltip(false)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <>
      {/* Audio */}
      <audio
        ref={audioRef}
        loop
        src="https://raw.githubusercontent.com/Gilson123tenemea/MP3/main/mu.mp3"
        preload="metadata"
      />

      {/* Controles flotantes */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        
        {/* Tooltip */}
        {showTooltip && (
          <div className="bg-card shadow-lg rounded-full px-4 py-2 text-sm text-foreground animate-pulse border border-border">
            <span className="flex items-center gap-2">
              <Music size={16} className="text-primary" />
              Reproducir música
            </span>
          </div>
        )}

        {/* Botones */}
        <div className="flex items-center gap-2 bg-card shadow-xl rounded-full p-2 border border-border">
          
          {/* Play / Pause */}
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
          </button>

          {/* Mute */}
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center hover:scale-110 transition-transform"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>

        {/* Indicador animado */}
        {isPlaying && (
          <div className="absolute -top-1 -right-1 flex gap-0.5">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-primary rounded-full animate-pulse"
                style={{
                  height: `${8 + Math.random() * 8}px`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}