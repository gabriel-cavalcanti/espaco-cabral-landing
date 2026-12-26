import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/AboutSection'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { LocationSection } from './components/LocationSection'
import { ServicesSection } from './components/ServicesSection'
import { SocialProofSection } from './components/SocialProofSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-cream text-espresso">
        <Header />
        <main>
          <Hero />
          <AboutSection />
          <ServicesSection />
          <SocialProofSection />
          <LocationSection />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  )
}
