"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { LoveCounter } from "@/components/love-counter"
import { PhotoGallery } from "@/components/photo-gallery"
import { LoveMessages } from "@/components/love-messages"
import { MemoriesSection } from "@/components/memories-section"
import { MusicPlayer } from "@/components/music-player"
import { FooterSection } from "@/components/footer-section"
import { FloatingHearts } from "@/components/floating-hearts"
import { OpeningAnimation } from "@/components/opening-animation"

export default function HomePage() {
  const [showContent, setShowContent] = useState(false)

  return (
    <>
      {/* Beautiful opening animation with blooming flowers */}
      {!showContent && (
        <OpeningAnimation onComplete={() => setShowContent(true)} />
      )}

      {/* Main content - only shows after animation */}
      {showContent && (
        <main className="relative min-h-screen overflow-x-hidden animate-fade-in">
          {/* Floating hearts background */}
          <FloatingHearts />

          {/* Hero section with welcome animation */}
          <HeroSection />

          {/* Love counter - time together */}
          <LoveCounter />

          {/* Photo gallery */}
          <PhotoGallery />

          {/* Love messages / letters */}
          <LoveMessages />

          {/* Special memories timeline */}
          <MemoriesSection />

          {/* Footer with final message */}
          <FooterSection />

          {/* Floating music player */}
          <MusicPlayer />
        </main>
      )}
    </>
  )
}
