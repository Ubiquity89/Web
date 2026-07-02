'use client'

import { useEffect, useState } from 'react'
import { birthdayConfig } from '@/lib/config'
import { useSoundEffect } from '@/hooks/use-sound-effect'

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState('')
  const [scrollY, setScrollY] = useState(0)
  const fullText = `Happy Birthday, ${birthdayConfig.birthdayName}!`
  const { playWhoosh, playHover } = useSoundEffect()

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
        // Trigger confetti when typing completes
        triggerConfetti()
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const triggerConfetti = () => {
    const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700', '#FF6B00', '#FFD700']
    
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div')
        const startX = Math.random() * window.innerWidth
        const startY = -20
        const endY = window.innerHeight + 20
        const rotation = Math.random() * 720 - 360
        const duration = 2 + Math.random() * 2
        const size = 8 + Math.random() * 8
        
        confetti.style.cssText = `
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          width: ${size}px;
          height: ${size}px;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
          left: ${startX}px;
          top: ${startY}px;
          box-shadow: 0 0 8px ${colors[Math.floor(Math.random() * colors.length)]};
          transition: all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        `
        
        document.body.appendChild(confetti)
        
        requestAnimationFrame(() => {
          confetti.style.top = `${endY}px`
          confetti.style.transform = `translateX(${Math.random() * 200 - 100}px) rotate(${rotation}deg)`
          confetti.style.opacity = '0'
        })
        
        setTimeout(() => confetti.remove(), duration * 1000)
      }, i * 50)
    }
  }

  const handleScroll = () => {
    playWhoosh()
    const reasonsSection = document.getElementById('reasons-section')
    if (reasonsSection) {
      reasonsSection.scrollIntoView({ behavior: 'smooth' })
      // Trigger burst confetti on button click
      triggerBurstConfetti()
    }
  }

  const triggerBurstConfetti = () => {
    const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700', '#FF6B00']
    const button = event?.target as HTMLElement
    const rect = button?.getBoundingClientRect()
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    
    for (let i = 0; i < 40; i++) {
      const confetti = document.createElement('div')
      const angle = (i / 40) * Math.PI * 2
      const velocity = 5 + Math.random() * 5
      const size = 6 + Math.random() * 6
      
      confetti.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${centerX}px;
        top: ${centerY}px;
        box-shadow: 0 0 6px ${colors[Math.floor(Math.random() * colors.length)]};
      `
      
      document.body.appendChild(confetti)
      
      let x = centerX
      let y = centerY
      let vx = Math.cos(angle) * velocity
      let vy = Math.sin(angle) * velocity - 5
      let life = 1
      
      const animate = () => {
        x += vx
        y += vy
        vy += 0.3
        life -= 0.02
        
        confetti.style.left = `${x}px`
        confetti.style.top = `${y}px`
        confetti.style.opacity = String(life)
        confetti.style.transform = `rotate(${life * 360}deg)`
        
        if (life > 0) {
          requestAnimationFrame(animate)
        } else {
          confetti.remove()
        }
      }
      
      animate()
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>
      
      {/* Floating decorative orbs with animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-accent/20 to-primary/10 rounded-full blur-3xl animate-float-slow" style={{ transform: `translateY(${scrollY * 0.3}px)` }}></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-gradient-to-br from-primary/15 to-accent/10 rounded-full blur-3xl animate-float-medium" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-gradient-to-br from-accent/10 to-primary/5 rounded-full blur-2xl animate-float-fast" style={{ transform: `translateY(${scrollY * 0.2}px)` }}></div>
        <div className="absolute bottom-1/4 right-1/3 w-56 h-56 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-2xl animate-float-slow" style={{ transform: `translateY(${scrollY * 0.4}px)` }}></div>
        
        {/* Sparkle particles */}
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-accent/60 rounded-full animate-twinkle"></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-primary/60 rounded-full animate-twinkle-delayed"></div>
        <div className="absolute bottom-1/3 left-1/5 w-2 h-2 bg-accent/50 rounded-full animate-twinkle"></div>
        <div className="absolute top-2/3 right-1/5 w-1.5 h-1.5 bg-primary/50 rounded-full animate-twinkle-delayed"></div>
        
        {/* Floating balloons */}
        <div className="absolute left-[10%] bottom-0 text-6xl animate-balloon opacity-60">🎈</div>
        <div className="absolute left-[25%] bottom-0 text-5xl animate-balloon-delayed-1 opacity-50">🎈</div>
        <div className="absolute left-[70%] bottom-0 text-7xl animate-balloon-delayed-2 opacity-60">🎈</div>
        <div className="absolute left-[85%] bottom-0 text-5xl animate-balloon-delayed-3 opacity-50">🎈</div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Glassmorphism card */}
        <div className="backdrop-blur-xl bg-card/30 border border-border/20 rounded-3xl p-12 md:p-16 shadow-2xl">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
            <span className="text-4xl animate-bounce">🎂</span>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-foreground font-bold mb-6 leading-tight text-balance bg-gradient-to-br from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
            {displayedText}
            {displayedText !== fullText && <span className="animate-pulse text-accent">|</span>}
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 font-light mb-10 text-pretty leading-relaxed">
            {birthdayConfig.birthdayMessage}
          </p>

          {/* Call to action button */}
          <button
            onClick={handleScroll}
            onMouseEnter={playHover}
            className="group relative px-10 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full font-serif text-lg font-bold hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-primary/50 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Open Your Surprise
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
