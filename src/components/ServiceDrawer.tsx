import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Sparkles, X } from 'lucide-react'
import { getProcedureWhatsAppUrl } from '../constants/links'
import type { ServiceItem } from '../data/services'

interface ServiceDrawerProps {
  service: ServiceItem | null
  onClose: () => void
}

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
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

export function ServiceDrawer({ service, onClose }: ServiceDrawerProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : true
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)')
    const handleChange = (event: MediaQueryListEvent) =>
      setIsMobile(event.matches)

    setIsMobile(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!service) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          key="service-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/45 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            key={service.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            initial={
              isMobile
                ? { y: '100%', opacity: 0.9 }
                : { opacity: 0, scale: 0.95, y: 16 }
            }
            animate={
              isMobile
                ? { y: 0, opacity: 1 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            exit={
              isMobile
                ? { y: '100%', opacity: 0.9 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.36, ease: EASE_LUXURY }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90svh] w-full overflow-y-auto rounded-t-[28px] border border-marsala/15 bg-cream px-6 pb-7 pt-3.5 shadow-[0_-18px_50px_-14px_rgba(54,36,36,0.28)] sm:max-w-lg sm:rounded-[28px] sm:p-7 sm:shadow-[0_28px_70px_-18px_rgba(54,36,36,0.32)]"
          >
            {/* Subtle bottom-sheet handle bar on mobile */}
            <div
              aria-hidden="true"
              className="mx-auto mb-5 h-1.5 w-11 rounded-full bg-marsala/20 sm:hidden"
            />

            {/* Top bar: Category pill + Close button */}
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center rounded-full border border-marsala/15 bg-beige/90 px-3.5 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.13em] text-marsala">
                {service.category}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do procedimento"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-marsala/12 bg-beige/75 text-espresso/75 transition-colors duration-200 hover:bg-beige hover:text-espresso focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Procedure title */}
            <h3
              id="service-drawer-title"
              className="mt-5 font-serif text-[1.5rem] font-medium leading-[1.22] tracking-[-0.01em] text-espresso sm:text-[1.7rem]"
            >
              {service.title}
            </h3>

            {/* Warm description */}
            <p className="mt-3.5 text-[0.94rem] leading-[1.72] text-espresso/78 sm:text-[0.97rem]">
              {service.description}
            </p>

            {/* Two info blocks side by side */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-marsala/10 bg-beige/75 p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-marsala/85">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Duração média</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-espresso">
                  {service.duration}
                </p>
              </div>

              <div className="rounded-2xl border border-marsala/10 bg-beige/75 p-3.5 sm:p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-marsala/85">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Investimento</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-espresso">
                  Sob avaliação personalizada
                </p>
              </div>
            </div>

            {/* Primary WhatsApp CTA */}
            <motion.a
              href={getProcedureWhatsAppUrl(service.title)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1.5, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-marsala px-5 py-4 text-center text-sm font-medium tracking-[0.02em] text-cream shadow-[0_14px_30px_-10px_rgba(125,80,80,0.48)] transition-colors duration-300 hover:bg-marsala-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <WhatsAppIcon className="h-[1.15rem] w-[1.15rem] shrink-0" />
              <span>Agendar este procedimento no WhatsApp</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
