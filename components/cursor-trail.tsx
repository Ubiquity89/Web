'use client'

import { useEffect, useRef } from 'react'

export function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700', '#FF6B00']
    let lastX = 0
    let lastY = 0
    let isMoving = false
    let moveTimeout: NodeJS.Timeout

    const createSparkle = (x: number, y: number) => {
      const sparkle = document.createElement('div')
      const size = 4 + Math.random() * 6
      const color = colors[Math.floor(Math.random() * colors.length)]
      
      sparkle.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 999999;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        box-shadow: 0 0 10px ${color};
        transition: all 0.8s ease-out;
        opacity: 1;
      `
      
      document.body.appendChild(sparkle)
      
      requestAnimationFrame(() => {
        sparkle.style.transform = `translate(${(Math.random() - 0.5) * 30}px, ${(Math.random() - 0.5) * 30}px) scale(0)`
        sparkle.style.opacity = '0'
      })
      
      setTimeout(() => sparkle.remove(), 800)
    }

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      
      // Only create sparkles if mouse is moving
      if (!isMoving) {
        isMoving = true
        clearTimeout(moveTimeout)
        moveTimeout = setTimeout(() => {
          isMoving = false
        }, 100)
      }
      
      // Create sparkle every few pixels of movement
      const distance = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2))
      if (distance > 20) {
        createSparkle(x, y)
        lastX = x
        lastY = y
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearTimeout(moveTimeout)
    }
  }, [])

  return <div ref={containerRef} />
}
