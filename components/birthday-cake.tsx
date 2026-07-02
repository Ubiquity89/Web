'use client'
import { useState, useRef, useEffect } from 'react'

export function BirthdayCake() {
  const [isBlown, setIsBlown] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isCutting, setIsCutting] = useState(false)
  const [showCakeGif, setShowCakeGif] = useState(false)
const [cakeAnimationFinished, setCakeAnimationFinished] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cakeRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)

  const handleCakeClick = () => {
    if (isAnimating) return

    setIsAnimating(true)
    setIsBlown(true)

    // Play candle blow sound (optional)
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => { })
    }

    // Trigger animations
    triggerConfetti()
    triggerFireworks()
    triggerScreenShake()

    // Reset after animation
    setTimeout(() => {
      setIsAnimating(false)
    }, 2000)
  }

  const triggerConfetti = () => {
    if (!cakeRef.current) return

    for (let i = 0; i < 50; i++) {
      createConfetti(cakeRef.current)
    }
  }

  const createConfetti = (container: HTMLElement) => {
    const confetti = document.createElement('div')
    const colors = ['#D4AF37', '#8B6F47', '#E6C200', '#F0E68C', '#FFD700']
    const offsetX = Math.random() * 100 - 50
    const offsetY = Math.random() * 100 - 50

    confetti.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 99999;
      width: 12px;
      height: 12px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      box-shadow: 0 0 8px ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${container.getBoundingClientRect().left + container.offsetWidth / 2 + offsetX}px;
      top: ${container.getBoundingClientRect().top + container.offsetHeight / 2 + offsetY}px;
      animation: confetti-fall 3s ease-out forwards;
    `

    document.body.appendChild(confetti)
    setTimeout(() => confetti.remove(), 3000)
  }

  const triggerFireworks = () => {
    if (!cakeRef.current) return

    const rect = cakeRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    for (let i = 0; i < 30; i++) {
      const firework = document.createElement('div')
      const angle = (i / 30) * Math.PI * 2
      const velocity = 5
      const vx = Math.cos(angle) * velocity
      const vy = Math.sin(angle) * velocity

      firework.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        width: 8px;
        height: 8px;
        background: #FFD700;
        border-radius: 50%;
        left: ${centerX}px;
        top: ${centerY}px;
        box-shadow: 0 0 12px #FFD700, 0 0 20px #FF6B00;
      `

      document.body.appendChild(firework)

      let x = centerX
      let y = centerY
      let velocityX = vx
      let velocityY = vy
      let life = 1

      const animate = () => {
        x += velocityX
        y += velocityY
        velocityY += 0.2 // gravity

        firework.style.left = x + 'px'
        firework.style.top = y + 'px'
        firework.style.opacity = String(life)

        life -= 0.02

        if (life > 0) {
          requestAnimationFrame(animate)
        } else {
          firework.remove()
        }
      }

      animate()
    }
  }

  const triggerScreenShake = () => {
    const html = document.documentElement
    const amplitude = 4
    const duration = 500
    const frequency = 10

    const startTime = Date.now()
    const originalX = 0
    const originalY = 0

    const shake = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      if (progress < 1) {
        const angle = Math.random() * Math.PI * 2
        const distance = amplitude * (1 - progress)
        const x = Math.cos(angle) * distance
        const y = Math.sin(angle) * distance

        html.style.transform = `translate(${x}px, ${y}px)`
        requestAnimationFrame(shake)
      } else {
        html.style.transform = 'translate(0, 0)'
      }
    }

    shake()
  }

  const triggerCakeCutting = () => {
    if (!cakeRef.current) return

    const rect = cakeRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // Animated knife cutting across the cake
    const knife = document.createElement('div')
    knife.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9997;
      width: 3px;
      height: 80px;
      background: #C0C0C0;
      box-shadow: 0 0 12px rgba(192, 192, 192, 0.9), inset 0 0 4px rgba(255,255,255,0.5);
      left: ${centerX}px;
      top: ${centerY}px;
      transform-origin: center center;
      border-radius: 50%;
    `

    document.body.appendChild(knife)

    // Animate knife across the cake
    const startTime = Date.now()
    const duration = 1000

    const animateKnife = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      const angle = -45 + progress * 90
      const offsetX = Math.cos((angle * Math.PI) / 180) * 60
      const offsetY = Math.sin((angle * Math.PI) / 180) * 60

      knife.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${angle}deg)`
      knife.style.opacity = String(1 - progress * 0.3)

      if (progress < 1) {
        requestAnimationFrame(animateKnife)
      } else {
        knife.remove()
      }
    }

    animateKnife()

    // Create cake slice particles with smooth animation
    for (let i = 0; i < 25; i++) {
      const slice = document.createElement('div')
      const angle = Math.random() * Math.PI * 2
      const velocity = 2 + Math.random() * 3

      slice.style.cssText = `
        position: fixed;
        pointer-events: none;
        z-index: 9996;
        width: 10px;
        height: 10px;
        background: linear-gradient(135deg, #D4AF37, #E6C200);
        border-radius: 50%;
        left: ${centerX}px;
        top: ${centerY}px;
        box-shadow: 0 2px 8px rgba(212, 175, 55, 0.6);
      `

      document.body.appendChild(slice)

      let x = centerX
      let y = centerY
      let vx = Math.cos(angle) * velocity
      let vy = Math.sin(angle) * velocity
      let life = 1
      const sliceStartTime = Date.now()
      const sliceDuration = 1200

      const animateSlice = () => {
        const sliceElapsed = Date.now() - sliceStartTime
        const sliceProgress = Math.min(sliceElapsed / sliceDuration, 1)

        x += vx
        y += vy
        vy += 0.15 // gravity

        slice.style.left = x + 'px'
        slice.style.top = y + 'px'
        slice.style.opacity = String(1 - sliceProgress)
        slice.style.transform = `scale(${1 - sliceProgress * 0.5})`

        if (sliceProgress < 1) {
          requestAnimationFrame(animateSlice)
        } else {
          slice.remove()
        }
      }

      animateSlice()
    }
  }

  return (
    <section className="py-20 px-4 flex flex-col items-center justify-center min-h-screen relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80 pointer-events-none"></div>
      
      {/* Floating decorative orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/5 w-48 h-48 bg-gradient-to-br from-accent/10 to-primary/5 rounded-full blur-2xl animate-float-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-gradient-to-br from-primary/10 to-accent/5 rounded-full blur-2xl animate-float-medium"></div>
      </div>

      {/* Add animation styles */}
      <style>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Decorative header */}
      <div className="text-center mb-16 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
          <span className="text-accent text-2xl animate-bounce">🎂</span>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>
        </div>
        <h2 className="text-3xl font-medium 
           md:text-5xl drop-shadow-lg drop-shadow-black/70  text-foreground mb-4 bg-gradient-to-br from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
          Make a Wish
        </h2>
        <p className="text-foreground/70 font-light text-lg md:text-xl drop-shadow-lg drop-shadow-black/50">
          Click the candle to blow out the flame!
        </p>
      </div>

      {/* Cake container */}
      
      <div
  ref={cakeRef}
  onClick={!showCakeGif ? handleCakeClick : undefined}
  className="cursor-pointer relative mb-8 transition-transform duration-300 hover:scale-105 flex justify-center backdrop-blur-md bg-card/30 border border-accent/20 rounded-3xl p-8 shadow-2xl"
>
  {!showCakeGif ? (

    
       <svg
          width="200"
          height="240"
          viewBox="0 0 200 240"
          className="drop-shadow-2xl"
        >
          {/* Cake base */}
          <rect x="30" y="120" width="140" height="80" fill="#D4AF37" rx="4" />

          {/* Cake layers - decorative */}
          <rect x="35" y="110" width="130" height="15" fill="#E6C200" rx="2" />
          <rect x="40" y="100" width="120" height="12" fill="#FFD700" rx="2" />

          {/* Cake frosting details */}
          <circle cx="50" cy="150" r="4" fill="#8B6F47" />
          <circle cx="100" cy="145" r="4" fill="#8B6F47" />
          <circle cx="150" cy="150" r="4" fill="#8B6F47" />

          {/* Candle */}
          <rect
            x="95"
            y={isBlown ? '30' : '50'}
            width="10"
            height={isBlown ? '30' : '50'}
            fill="#FFA500"
            rx="2"
            className={`transition-all duration-500 ${isBlown ? 'opacity-30' : 'opacity-100'
              }`}
          />

          {/* Flame */}
          {!isBlown && (
            <g className="animate-pulse">
              {/* Outer flame glow */}
              <ellipse cx="100" cy="35" rx="8" ry="15" fill="#FFD700" opacity="0.6" />
              {/* Main flame */}
              <path
                d="M 100 50 Q 95 35 100 20 Q 105 35 100 50"
                fill="#FF6B00"
              />
              {/* Inner flame */}
              <path
                d="M 100 45 Q 97 35 100 25 Q 103 35 100 45"
                fill="#FFD700"
              />
            </g>
          )}

          {/* Candle decoration */}
          <rect x="92" y="90" width="16" height="25" fill="#8B4513" rx="2" />
        </svg>

  

  ) : (

    <img
      src="/cake-cut.gif"
      alt="Cake Cutting"
      className="w-[800px] rounded-xl"
    />

  )}
</div>

      {/* Instructions */}
      <div className="text-center mt-12">
        {cakeAnimationFinished ? (

<div className="space-y-4">

<h2 className="text-5xl font-bold text-white drop-shadow-lg drop-shadow-red-700 drop-shadow-2xl drop-shadow-red-800">

🎉 Happy Birthday Bhounduu 🎉

</h2>

<p className="text-gray-100 text-lg text-white drop-shadow-lg drop-shadow-5xl ">

Hope all your wishes come true ❤️

</p>

</div>

) : isBlown ? (
          <div className="space-y-4">
            <p className="text-2xl font-serif font-bold text-primary">
              🎉 Your wish has been made! 🎉
            </p>
            <button
              onClick={() => {
                setShowCakeGif(true)
                triggerCakeCutting()

                setTimeout(() => {
                  setCakeAnimationFinished(true)
                }, 500)
              }}
              className="mt-6 px-8 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              Cut the Cake 🔪
            </button>
            <button
              onClick={() => {
                setIsBlown(false)
                setIsAnimating(false)
              }}
              className="mt-3 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              Try Again
            </button>
          </div>
        ) : (
          <p className="text-foreground/60 italic">
            Click the cake to blow out the candle and make a wish!
          </p>
        )}
      </div>

      {/* Hidden audio element */}
      <audio ref={audioRef} src="/birthday-chime.mp3" preload="auto" />
    </section>
  )
}