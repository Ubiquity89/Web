'use client'

import { birthdayConfig } from '@/lib/config'
import { useRef, useState } from 'react'
import { useSoundEffect } from '@/hooks/use-sound-effect'

export function ReasonsSection() {
  const scrollContainer = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const { playWhoosh, playHover } = useSoundEffect()

  const checkScroll = () => {
    if (scrollContainer.current) {
      setCanScrollLeft(scrollContainer.current.scrollLeft > 0)
      setCanScrollRight(
        scrollContainer.current.scrollLeft <
          scrollContainer.current.scrollWidth - scrollContainer.current.clientWidth - 10
      )
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    playWhoosh()
    if (scrollContainer.current) {
      const scrollAmount = 300
      scrollContainer.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
      setTimeout(checkScroll, 300)
    }
  }

  const handleOpenMoreSurprises = () => {
    playWhoosh()
    const messageSection = document.getElementById('special-message-section')
    if (messageSection) {
      messageSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="reasons-section" className="py-20 px-4 relative">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            <span className="text-accent text-2xl animate-pulse">💫</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 bg-gradient-to-br from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
            Little Reasons You're Pretty Amazing
          </h2>
          <p className="text-foreground/70 max-w-md mx-auto font-light">
            Just a few things that make you... well, you. 🤍
          </p>
        </div>

        {/* Carousel container */}
        <div className="relative">
          {/* Left scroll button */}
          <button
            onClick={() => scroll('left')}
            onMouseEnter={playHover}
            disabled={!canScrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-2xl disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 -translate-x-4 md:-translate-x-6 hover:scale-110"
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Reasons cards scroll container */}
          <div
            ref={scrollContainer}
            onScroll={checkScroll}
            className="flex gap-6 overflow-x-auto scroll-smooth pb-4 px-2"
            style={{ scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch' }}
          >
            {birthdayConfig.reasons.map((reason) => (
              <div
                key={reason.id}
                className="flex-shrink-0 w-80 group cursor-pointer"
              >
                <div className="backdrop-blur-md bg-card/40 border border-accent/20 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center text-center hover:-translate-y-2 hover:border-accent/40">
                  <div className="text-6xl mb-6 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6">
                    {reason.emoji}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground mb-3">
                    {reason.title}
                  </h3>
                  <p className="text-foreground/70 text-lg italic leading-relaxed flex-grow font-light">
                    {reason.description}
                  </p>
                 
                </div>
              </div>
            ))}
          </div>

          {/* Right scroll button */}
          <button
            onClick={() => scroll('right')}
            onMouseEnter={playHover}
            disabled={!canScrollRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-accent to-primary text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-2xl disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300 translate-x-4 md:translate-x-6 hover:scale-110"
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Open More Surprises button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={handleOpenMoreSurprises}
            onMouseEnter={playHover}
            className="group px-10 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-serif text-lg font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-primary/50 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Open More Surprises
              <svg className="w-5 h-5 transition-transform group-hover:translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  )
}

export { ReasonsSection as GiftCarousel }
