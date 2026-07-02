'use client'

import { useEffect, useRef } from 'react'

export function BackgroundEffects() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const createConfettiParticle = () => {
      if (!containerRef.current) return

      const confetti = document.createElement('div')
      const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700', '#FF6B00']
      const size = 10 + Math.random() * 6
      const startX = Math.random() * window.innerWidth
      const startY = -20
      const duration = 8 + Math.random() * 4
      const rotation = Math.random() * 720 - 360

      confetti.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 0;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        left: ${startX}px;
        top: ${startY}px;
        opacity: 0.7;
        box-shadow: 0 0 4px ${colors[Math.floor(Math.random() * colors.length)]};
        transition: all ${duration}s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      `

      document.body.appendChild(confetti)

      requestAnimationFrame(() => {
        confetti.style.top = `${window.innerHeight + 20}px`
        confetti.style.transform = `translateX(${Math.random() * 100 - 50}px) rotate(${rotation}deg)`
        confetti.style.opacity = '0'
      })

      setTimeout(() => confetti.remove(), duration * 1000)
    }

    const createFireworkParticle = () => {
      if (!containerRef.current) return

      const firework = document.createElement('div')
      const colors = ['#FFD700', '#FF6B00', '#FF4500', '#FFA500', '#FFD700', '#8B6F47', '#D4AF37', '#eb4b00']
      const size = 30 + Math.random() * 5
      const startX = Math.random() * window.innerWidth
      const startY = Math.random() * window.innerHeight
      const duration = 2 + Math.random() * 2

      firework.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 0;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        left: ${startX}px;
        top: ${startY}px;
        opacity: 1;
        box-shadow: 0 0 6px ${colors[Math.floor(Math.random() * colors.length)]};
        animation: firework-fade ${duration}s ease-out forwards;
      `

      document.body.appendChild(firework)

      setTimeout(() => firework.remove(), duration * 1000)
    }

    // Add keyframe animation for fireworks
    const style = document.createElement('style')
    style.textContent = `
      @keyframes firework-fade {
        0% {
          transform: scale(1);
          opacity: 0.9;
        }
        100% {
          transform: scale(0);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)

    // Create confetti particles periodically
    const confettiInterval = setInterval(createConfettiParticle, 100)
    
    // Create firework particles periodically
    const fireworkInterval = setInterval(createFireworkParticle, 200)

    return () => {
      clearInterval(confettiInterval)
      clearInterval(fireworkInterval)
      style.remove()
    }
  }, [])

  return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0" />
}
