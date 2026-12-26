import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarCheck,
  ChevronDown,
  MapPin,
  Navigation,
} from 'lucide-react'
import { LOCATION_INFO } from '../constants/links'

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

export function LocationSection() {
  const [isMapOpen, setIsMapOpen] = useState(false)

  return (
    <section
      id="localizacao"
      className="relative overflow-hidden border-t border-beige/90 bg-cream py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage:
          'radial-gradient(ellipse 58% 52% at 50% 100%, rgba(230, 213, 206, 0.34) 0%, transparent 74%)',
      }}
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_LUXURY }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full border border-marsala/15 bg-beige/90 px-4 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-marsala sm:text-xs">
            Localização
          </span>

          <h2 className="mt-4 font-serif text-[2rem] font-medium leading-[1.15] tracking-[-0.015em] text-espresso sm:text-[2.6rem] lg:text-[2.85rem]">
            Onde <span className="italic font-normal text-marsala">Estamos</span>
          </h2>
        </motion.div>

        {/* Compact Expandable Mini-Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_LUXURY }}
          className="mx-auto mt-9 max-w-4xl rounded-[28px] border border-marsala/14 bg-beige p-6 shadow-[0_22px_54px_-24px_rgba(54,36,36,0.18)] sm:mt-11 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            {/* Address Info */}
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream text-marsala ring-1 ring-marsala/12">
                <MapPin className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>

              <div>
                <h3 className="font-serif text-[1.35rem] font-medium leading-snug text-espresso sm:text-[1.55rem]">
                  {LOCATION_INFO.title}
                </h3>

                <address className="mt-2 max-w-xl not-italic text-[0.94rem] leading-relaxed text-espresso/82 sm:text-[0.98rem]">
                  <span className="block">{LOCATION_INFO.addressLine1}</span>
                  <span className="block text-espresso/75">
                    {LOCATION_INFO.addressLine2}
                  </span>
                </address>

                <p className="mt-2.5 inline-flex items-start gap-2 text-xs leading-relaxed text-espresso/65 sm:items-center sm:text-[0.82rem]">
                  <CalendarCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-marsala sm:mt-0"
                    aria-hidden="true"
                  />
                  <span>{LOCATION_INFO.attendanceNote}</span>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0 lg:flex-col">
              <motion.button
                type="button"
                aria-expanded={isMapOpen}
                aria-controls="espaco-cabral-map"
                onClick={() => setIsMapOpen((prev) => !prev)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-marsala px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-cream shadow-[0_12px_26px_-10px_rgba(125,80,80,0.48)] transition-colors duration-300 hover:bg-marsala-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala focus-visible:ring-offset-2 focus-visible:ring-offset-beige"
              >
                <span>{isMapOpen ? 'Recolher mapa' : 'Ver no mapa'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isMapOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </motion.button>

              <motion.a
                href={LOCATION_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-marsala/28 bg-cream/85 px-6 py-3.5 text-sm font-medium tracking-[0.02em] text-espresso transition-colors duration-300 hover:border-marsala hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/45"
              >
                <Navigation className="h-4 w-4 text-marsala" aria-hidden="true" />
                <span>Abrir rota no Google Maps</span>
              </motion.a>
            </div>
          </div>

          {/* Expandable Interactive Google Map */}
          <AnimatePresence initial={false}>
            {isMapOpen && (
              <motion.div
                id="espaco-cabral-map"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.42, ease: EASE_LUXURY }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-marsala/12 pt-6">
                  <div className="overflow-hidden rounded-[20px] border border-marsala/15 bg-cream shadow-inner">
                    <iframe
                      title="Mapa do Espaço Cabral — Av. Antônio da Costa Azevedo, 567, Peixinhos, Olinda - PE"
                      src={LOCATION_INFO.mapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="block h-[270px] w-full border-0 sm:h-[340px] lg:h-[380px]"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
