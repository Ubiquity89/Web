import { HeroSection } from '@/components/hero-section'
import { BirthdayLetter } from '@/components/birthday-letter'
import { GiftCarousel } from '@/components/gift-carousel'
import { SpecialMessage } from '@/components/special-message'
import { BirthdayCake } from '@/components/birthday-cake'
import { Footer } from '@/components/footer'
import { BackgroundEffects } from '@/components/background-effects'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <BackgroundEffects />
      <HeroSection />
      {/* <BirthdayLetter /> */}
      <GiftCarousel />
      <SpecialMessage />
      <BirthdayCake />
      <Footer />
    </main>
  )
}
