import { MotionConfig } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-cream text-espresso">
        <Header />
        <main>
          <Hero />
        </main>
      </div>
    </MotionConfig>
  )
}
