'use client'

import { birthdayConfig } from '@/lib/config'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import { useSoundEffect } from '@/hooks/use-sound-effect'

export function SpecialMessage() {
  const { ref, inView } = useInView({ threshold: 0.3 })
  const [isVisible, setIsVisible] = useState(false)
  const [isOpened, setIsOpened] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const { playWhoosh, playHover } = useSoundEffect()

  useEffect(() => {
    if (inView) setIsVisible(true)
  }, [inView])

  const handleGiftClick = () => {
    playWhoosh()
    setIsAnimating(true)
    // Trigger confetti burst
    triggerConfettiBurst()
    
    setTimeout(() => {
      setIsOpened(true)
      setIsAnimating(false)
    }, 800)
  }

  const triggerConfettiBurst = () => {
    const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700', '#FF6B00']
    const giftBox = document.getElementById('gift-box')
    const rect = giftBox?.getBoundingClientRect()
    const centerX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const centerY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
    
    for (let i = 0; i < 60; i++) {
      const confetti = document.createElement('div')
      const angle = (i / 60) * Math.PI * 2
      const velocity = 8 + Math.random() * 8
      const size = 8 + Math.random() * 8
      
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
        box-shadow: 0 0 10px ${colors[Math.floor(Math.random() * colors.length)]};
      `
      
      document.body.appendChild(confetti)
      
      let x = centerX
      let y = centerY
      let vx = Math.cos(angle) * velocity
      let vy = Math.sin(angle) * velocity - 10
      let life = 1
      
      const animate = () => {
        x += vx
        y += vy
        vy += 0.4
        life -= 0.015
        
        confetti.style.left = `${x}px`
        confetti.style.top = `${y}px`
        confetti.style.opacity = String(life)
        confetti.style.transform = `rotate(${life * 720}deg)`
        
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
    <section id="special-message-section" ref={ref} className="py-20 px-4 relative">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80 pointer-events-none"></div>
      
      {/* Floating decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-48 h-48 bg-gradient-to-br from-accent/10 to-primary/5 rounded-full blur-2xl animate-float-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-2xl animate-float-medium"></div>
      </div>
      
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          <span className="text-accent text-2xl animate-pulse">🎁</span>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>

        {!isOpened ? (
          /* Gift Box */
          <div className="text-center">
            <p className="text-foreground/70 font-light mb-8 text-2xl font-bold leading-tight tracking-wide">
              Click the envelope to reveal your special message!
            </p>
            <div
              id="gift-box"
              onClick={handleGiftClick}
              onMouseEnter={playHover}
              className={`inline-block cursor-pointer transition-all duration-500 ${isAnimating ? 'scale-110 rotate-12' : 'hover:scale-105 hover:rotate-3'}`}
            >
              <div className="relative">
                {/* Gift box SVG */}
             <svg 
  width="500"
  height="500"
  viewBox="0 0 500 500"
  className="drop-shadow-2xl hover:scale-105 transition-all duration-500 animate-float-slow cursor-pointer"
>
  <defs>
    <linearGradient id="envBody" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FFF7E6" />
      <stop offset="100%" stopColor="#F2D7A1" />
    </linearGradient>

    <linearGradient id="envFlap" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFF9ED" />
      <stop offset="100%" stopColor="#EFCB8C" />
    </linearGradient>

    <linearGradient id="seal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#FF5A5A" />
      <stop offset="100%" stopColor="#B30021" />
    </linearGradient>

    <filter id="shadow">
      <feDropShadow dx="0" dy="8" stdDeviation="8" floodOpacity="0.3"/>
    </filter>
  </defs>


  <g filter="url(#shadow)">


    <rect
      x="60"
      y="120"
      width="380"
      height="260"
      rx="18"
      fill="url(#envBody)"
    />

  
    <path
      d="M60 120 L250 260 L60 380 Z"
      fill="#E8C98D"
    />

  
    <path
      d="M440 120 L250 260 L440 380 Z"
      fill="#E8C98D"
    />

  
    <path
      d="M60 380 L250 250 L440 380 Z"
      fill="#F4DEB2"
    />

  
    <path
      d="M60 120 L250 255 L440 120 Z"
      fill="url(#envFlap)"
    />

  
    <circle
      cx="250"
      cy="245"
      r="34"
      fill="url(#seal)"
      stroke="#8B0018"
      strokeWidth="4"
    />

  
    <path
      d="
      M250 257
      C230 242 220 225 235 214
      C244 208 252 215 250 222
      C248 215 256 208 265 214
      C280 225 270 242 250 257 Z"
      fill="#FFF2F2"
    />

  </g>
</svg>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/30 to-primary/20 rounded-full blur-2xl -z-10 animate-pulse"></div>
              </div>
            </div>
          </div>
        ) : (
          /* Message Card */
          <div
            className={`backdrop-blur-2xl bg-card/40 border border-accent/30 rounded-3xl p-10 md:p-16 shadow-2xl transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
              }`}
          >
            <h2 className="text-4xl md:text-4xl font-serif text-primary mb-8 font-bold text-center bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
              {birthdayConfig.specialMessageTitle}
            </h2>

            <div className="space-y-3 text-foreground/90 leading-relaxed">
              {birthdayConfig.specialMessageContent.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="text-base md:text-2xl font-light">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Decorative footer */}
            <div className="flex justify-center gap-3 mt-10">
              <span className="text-accent/60 text-lg">✦</span>
              <span className="text-accent/80 text-xl">✦</span>
              <span className="text-accent/60 text-lg">✦</span>
            </div>
          </div>
        )}

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          <span className="text-accent text-2xl animate-pulse">🎁</span>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>
      </div>
    </section>
  )
}
