'use client'

import { birthdayConfig } from '@/lib/config'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

export function BirthdayLetter() {
  const { ref, inView } = useInView({ threshold: 0.3 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (inView) setIsVisible(true)
  }, [inView])

  return (
    <section ref={ref} className="py-20 px-4 bg-background">
      <div className="max-w-2xl mx-auto">
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="w-12 h-px bg-primary/30"></div>
          <span className="text-primary text-xl">♦</span>
          <div className="w-12 h-px bg-primary/30"></div>
        </div>

        {/* Letter card */}
        <div
          className={`backdrop-blur-sm bg-card border border-primary/20 rounded-xl p-10 md:p-16 shadow-xl transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-8 font-bold text-center">
            {birthdayConfig.letterTitle}
          </h2>

          <div className="space-y-4 text-foreground/80 leading-relaxed">
            {birthdayConfig.letterContent.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="text-base md:text-lg font-light">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Decorative footer */}
          <div className="flex justify-center gap-2 mt-10">
            <span className="text-primary/40">✦</span>
            <span className="text-primary/40">✦</span>
            <span className="text-primary/40">✦</span>
          </div>
        </div>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="w-12 h-px bg-primary/30"></div>
          <span className="text-primary text-xl">♦</span>
          <div className="w-12 h-px bg-primary/30"></div>
        </div>
      </div>
    </section>
  )
}
