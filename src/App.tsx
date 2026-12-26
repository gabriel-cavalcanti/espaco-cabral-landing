import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ServicesSection } from './components/ServicesSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-cream text-espresso">
        <Header />
        <main>
          <Hero />
          <ServicesSection />
        </main>
      </div>
    </MotionConfig>
  )
}
