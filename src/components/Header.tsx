import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CLINIC_INFO, WHATSAPP_BASE_URL } from '../constants/links'

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full border-b border-beige/90 bg-cream/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8 sm:py-3.5">
        <a
          href="#top"
          aria-label={`${CLINIC_INFO.name} — Início`}
          className="group flex items-center gap-3 sm:gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 rounded-lg"
        >
          <img
            src="/images/logo-ec.png"
            alt={`Monograma ${CLINIC_INFO.name}`}
            className="h-12 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
          />
          <div className="flex flex-col border-l border-marsala/15 pl-3 sm:pl-3.5">
            <span className="font-serif text-[1.1rem] font-medium tracking-[0.02em] text-espresso leading-tight sm:text-[1.3rem]">
              {CLINIC_INFO.name}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-espresso/55 sm:text-[11px]">
              Estética &amp; Cuidado
            </span>
          </div>
        </a>

        <motion.a
          href={WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-marsala/30 bg-transparent px-4 py-2 text-xs font-medium tracking-[0.04em] text-espresso transition-colors duration-300 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/50 sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <span>Agendar</span>
          <ArrowUpRight className="h-3.5 w-3.5 opacity-80 sm:h-4 sm:w-4" aria-hidden="true" />
        </motion.a>
      </div>
    </motion.header>
  )
}
