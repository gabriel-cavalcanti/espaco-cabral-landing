import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { WHATSAPP_EVALUATION_URL } from '../constants/links'

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5m0 0h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1Z" />
    </svg>
  )
}

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const checkVisibility = () => {
      const hero = document.getElementById('top')
      if (hero) {
        setIsVisible(hero.getBoundingClientRect().bottom <= 120)
      } else {
        setIsVisible(window.scrollY > 520)
      }
    }

    checkVisibility()
    window.addEventListener('scroll', checkVisibility, { passive: true })
    window.addEventListener('resize', checkVisibility)
    return () => {
      window.removeEventListener('scroll', checkVisibility)
      window.removeEventListener('resize', checkVisibility)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.a
          href={WHATSAPP_EVALUATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar avaliação pelo WhatsApp"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.92 }}
          transition={{ duration: 0.32, ease: EASE_LUXURY }}
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-marsala text-cream shadow-[0_14px_30px_-8px_rgba(125,80,80,0.58)] ring-1 ring-cream/35 transition-colors duration-300 hover:bg-marsala-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}
