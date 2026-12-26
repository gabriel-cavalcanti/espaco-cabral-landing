import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Feather,
  Flower2,
  Gem,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Sun,
  Syringe,
  Wand2,
  type LucideIcon,
} from 'lucide-react'
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type FilterCategory,
  type ServiceIconName,
  type ServiceItem,
} from '../data/services'
import { ServiceDrawer } from './ServiceDrawer'

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

const SERVICE_ICONS: Record<ServiceIconName, LucideIcon> = {
  Sparkles,
  Heart,
  Droplets,
  Wand2,
  Flower2,
  ShieldCheck,
  Gem,
  Feather,
  Activity,
  Sun,
  HeartHandshake,
  Syringe,
}

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Todos')
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  )
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const carouselRef = useRef<HTMLDivElement>(null)

  const filteredServices = useMemo(() => {
    if (activeCategory === 'Todos') return SERVICES
    return SERVICES.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const updateScrollButtons = useCallback(() => {
    const el = carouselRef.current
    if (!el) return
    const tolerance = 6
    setCanScrollLeft(el.scrollLeft > tolerance)
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - tolerance
    )
  }, [])

  // Reset carousel to start whenever the category changes
  useEffect(() => {
    const el = carouselRef.current
    if (!el) return
    el.scrollTo({ left: 0, behavior: 'smooth' })
    const timer = window.setTimeout(updateScrollButtons, 80)
    return () => window.clearTimeout(timer)
  }, [activeCategory, updateScrollButtons])

  // Keep desktop scroll button states synced on resize
  useEffect(() => {
    updateScrollButtons()
    window.addEventListener('resize', updateScrollButtons)
    return () => window.removeEventListener('resize', updateScrollButtons)
  }, [filteredServices.length, updateScrollButtons])

  const handleScroll = (direction: 'prev' | 'next') => {
    const el = carouselRef.current
    if (!el) return
    const scrollAmount = Math.max(el.clientWidth * 0.72, 320)
    el.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="procedimentos"
      className="relative overflow-hidden border-t border-beige/90 bg-cream py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(239, 231, 224, 0.7) 0%, transparent 72%)',
          'radial-gradient(ellipse 46% 48% at 92% 85%, rgba(230, 213, 206, 0.35) 0%, transparent 75%)',
        ].join(', '),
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
            Especialidades
          </span>

          <h2 className="mt-4 font-serif text-[2rem] font-medium leading-[1.15] tracking-[-0.015em] text-espresso sm:text-[2.6rem] lg:text-[2.85rem]">
            Nossos <span className="italic font-normal text-marsala">Procedimentos</span>
          </h2>

          <p className="mt-3 text-[0.94rem] leading-relaxed text-espresso/72 sm:text-base">
            Toque em qualquer card para conhecer os detalhes, a duração média e
            agendar sua avaliação personalizada.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
          className="-mx-5 mt-8 overflow-x-auto px-5 pb-1 no-scrollbar sm:mx-0 sm:mt-10 sm:px-0"
        >
          <div
            role="tablist"
            aria-label="Filtrar procedimentos por categoria"
            className="flex w-max flex-nowrap items-center gap-2 md:mx-auto"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-medium tracking-[0.03em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/45 sm:px-5 sm:text-[0.84rem] ${
                    isActive
                      ? 'text-cream'
                      : 'border border-marsala/14 bg-beige/75 text-espresso/80 hover:border-marsala/30 hover:bg-beige hover:text-espresso'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-service-category"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-marsala shadow-[0_8px_20px_-8px_rgba(125,80,80,0.55)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Subtle desktop controls bar */}
        <div className="mt-7 flex items-center justify-between sm:mt-9">
          <p className="text-xs font-medium tracking-[0.04em] text-espresso/55">
            {filteredServices.length}{' '}
            {filteredServices.length === 1
              ? 'procedimento disponível'
              : 'procedimentos disponíveis'}
          </p>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => handleScroll('prev')}
              disabled={!canScrollLeft}
              aria-label="Ver procedimentos anteriores"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-white/80 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-white/80 disabled:hover:text-espresso"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => handleScroll('next')}
              disabled={!canScrollRight}
              aria-label="Ver próximos procedimentos"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-white/80 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-white/80 disabled:hover:text-espresso"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div
          ref={carouselRef}
          onScroll={updateScrollButtons}
          className="-mx-5 mt-3 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 pt-2 no-scrollbar sm:mx-0 sm:gap-5 sm:scroll-pl-0 sm:px-0"
        >
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon]
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.04, 0.24),
                  ease: EASE_LUXURY,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                className="group flex min-h-[256px] w-[81vw] max-w-[306px] shrink-0 snap-start cursor-pointer flex-col justify-between rounded-[24px] border border-marsala/12 bg-white/75 p-6 text-left shadow-[0_14px_34px_-20px_rgba(54,36,36,0.16)] backdrop-blur-xs transition-colors duration-300 hover:border-marsala/30 hover:bg-white/95 hover:shadow-[0_22px_46px_-20px_rgba(54,36,36,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/50 sm:min-h-[272px] sm:w-[308px] lg:w-[336px]"
              >
                <div>
                  {/* Icon badge + category micro-tag */}
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-beige/95 text-marsala ring-1 ring-marsala/10 transition-colors duration-300 group-hover:bg-marsala group-hover:text-cream">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>

                    <span className="rounded-full bg-beige/75 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-espresso/65">
                      {service.category}
                    </span>
                  </div>

                  {/* Procedure Title */}
                  <h3 className="mt-5 font-serif text-[1.2rem] font-medium leading-[1.28] text-espresso sm:text-[1.28rem]">
                    {service.title}
                  </h3>

                  {/* Short Summary */}
                  <p className="mt-2.5 text-[0.875rem] leading-[1.6] text-espresso/72">
                    {service.summary}
                  </p>
                </div>

                {/* Bottom aligned CTA indicator */}
                <div className="mt-6 flex items-center justify-between border-t border-beige/90 pt-4 text-xs font-semibold tracking-[0.04em] text-marsala">
                  <span>Ver detalhes</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Subtle mobile swipe hint */}
        <p className="mt-1 text-center text-[11px] tracking-[0.06em] text-espresso/45 md:hidden">
          Deslize para o lado para ver mais procedimentos
        </p>
      </div>

      {/* Bottom Sheet (mobile) / Compact Modal (desktop) */}
      <ServiceDrawer
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  )
}
