import { motion } from 'framer-motion'
import { ArrowRight, Instagram } from 'lucide-react'
import {
  CLINIC_INFO,
  SOCIAL_LINKS,
  WHATSAPP_EVALUATION_URL,
} from '../constants/links'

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

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 56% 64% at 78% 48%, rgba(230, 213, 206, 0.56) 0%, rgba(239, 231, 224, 0.34) 45%, transparent 78%)',
          'radial-gradient(ellipse 52% 52% at 6% 92%, rgba(239, 231, 224, 0.78) 0%, rgba(230, 213, 206, 0.28) 46%, transparent 76%)',
          'radial-gradient(ellipse 46% 42% at 8% 6%, rgba(239, 231, 224, 0.55) 0%, transparent 72%)',
        ].join(', '),
      }}
    >
      {/* Subtle organic editorial ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-1/2 h-[340px] w-[340px] translate-x-1/2 rounded-full bg-[#E6D5CE]/50 blur-3xl lg:right-[6%] lg:top-1/2 lg:h-[540px] lg:w-[480px] lg:translate-x-0 lg:-translate-y-1/2"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[320px] w-[320px] rounded-full bg-[#EFE7E0]/75 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-1/4 h-[260px] w-[260px] rounded-full bg-[#E6D5CE]/35 blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-6xl items-center px-5 py-7 sm:px-8 sm:py-10 lg:py-10">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Arch — top on mobile, right column on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: EASE_LUXURY }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
          >
            <div className="relative">
              {/* Delicate offset arch outline for editorial depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 translate-x-2 translate-y-2 rounded-t-full rounded-b-[24px] border border-marsala/20 sm:-inset-3 sm:translate-x-2.5 sm:translate-y-2.5"
              />

              {/* Primary full-arch portrait frame */}
              <div className="relative aspect-[3/4] w-[230px] overflow-hidden rounded-t-full rounded-b-[20px] border-[5px] border-beige bg-beige shadow-[0_26px_64px_-18px_rgba(54,36,36,0.2)] sm:w-[276px] sm:border-[6px] lg:w-[368px] xl:w-[404px]">
                <img
                  src="/images/talita.jpeg"
                  alt={`${CLINIC_INFO.role} ${CLINIC_INFO.professional} — ${CLINIC_INFO.name}`}
                  className="h-full w-full origin-top-right scale-105 object-cover object-top"
                />
                {/* Subtle warm overlay to harmonize studio backdrop with cream palette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#EFE7E0]/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-[16px] ring-1 ring-inset ring-marsala/10"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Content — below portrait on mobile, left column on desktop */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            {/* Discreet professional tag */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_LUXURY }}
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-marsala/15 bg-beige/90 px-4 py-2 text-[11px] font-medium leading-none tracking-[0.14em] uppercase text-marsala sm:px-5 sm:text-xs"
            >
              <span>{CLINIC_INFO.role}</span>
              <span aria-hidden="true" className="h-3 w-px bg-marsala/35" />
              <span>{CLINIC_INFO.coren}</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE_LUXURY }}
              className="mt-5 max-w-xl font-serif text-[2rem] font-medium leading-[1.13] tracking-[-0.015em] text-espresso sm:mt-6 sm:text-[2.85rem] lg:max-w-2xl lg:text-[3.45rem] xl:text-[3.8rem]"
            >
              Cuidado que <span className="italic font-normal text-marsala">transforma</span>,
              <br className="hidden sm:inline" /> estética que{' '}
              <span className="italic font-normal">acolhe.</span>
            </motion.h1>

            {/* Short Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.26, ease: EASE_LUXURY }}
              className="mt-4 max-w-md text-[0.95rem] leading-[1.7] text-espresso/75 sm:mt-5 sm:max-w-lg sm:text-[1.0625rem]"
            >
              Procedimentos estéticos avançados e cuidados de enfermagem com
              olhar humanizado em Olinda.
            </motion.p>

            {/* Primary CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EASE_LUXURY }}
              className="mt-7 w-full sm:mt-8 sm:w-auto"
            >
              <motion.a
                href={WHATSAPP_EVALUATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-marsala px-6 py-4 text-sm font-medium tracking-[0.02em] text-cream shadow-[0_14px_30px_-10px_rgba(125,80,80,0.48)] transition-colors duration-300 hover:bg-marsala-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:w-auto sm:px-8 sm:py-4 sm:text-[0.95rem]"
              >
                <WhatsAppIcon className="h-[1.15rem] w-[1.15rem] shrink-0" />
                <span>Agendar avaliação no WhatsApp</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.div>

            {/* Discreet Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: EASE_LUXURY }}
              className="mt-7 flex items-center gap-3 sm:mt-8"
            >
              <span className="hidden text-xs tracking-[0.06em] text-espresso/50 sm:inline">
                Acompanhe
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px w-6 bg-marsala/25 sm:inline-block"
              />
              <div className="flex items-center gap-2.5">
                <motion.a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram do Espaço Cabral"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-marsala/15 bg-beige/65 px-3.5 text-xs font-medium text-espresso/80 transition-colors duration-300 hover:border-marsala/35 hover:bg-beige hover:text-marsala focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram</span>
                </motion.a>

                <motion.a
                  href={SOCIAL_LINKS.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok do Espaço Cabral"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-marsala/15 bg-beige/65 px-3.5 text-xs font-medium text-espresso/80 transition-colors duration-300 hover:border-marsala/35 hover:bg-beige hover:text-marsala focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40"
                >
                  <TikTokIcon className="h-4 w-4" />
                  <span>TikTok</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
