'use client'

import { useState, useEffect, useRef } from 'react'
import { birthdayConfig } from '@/lib/config'
import { Volume2, VolumeX } from 'lucide-react'

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Try to autoplay after user interaction
    const handleUserInteraction = () => {
      if (!hasInteracted) {
        setHasInteracted(true)
        audio.play().then(() => {
          setIsPlaying(true)
        }).catch(() => {
          console.log('Autoplay prevented, waiting for user to click play')
        })
      }
    }

    // Listen for first user interaction
    document.addEventListener('click', handleUserInteraction, { once: true })
    document.addEventListener('keydown', handleUserInteraction, { once: true })

    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
    }
  }, [hasInteracted])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={birthdayConfig.musicUrl}
        loop
        preload="auto"
      />
      
      {/* Music control button */}
      <button
        onClick={togglePlay}
        onDoubleClick={toggleMute}
        className="fixed bottom-6 right-6 z-50 bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full p-3 transition-all duration-300 hover:scale-110"
        title={isMuted ? 'Unmute' : isPlaying ? 'Pause music' : 'Play music'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-primary" />
        ) : (
          <Volume2 className="w-5 h-5 text-primary" />
        )}
      </button>
    </>
  )
}
