import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
} from 'lucide-react'
import { BEFORE_AFTER_RESULTS, TESTIMONIALS } from '../data/socialProof'

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

function useHorizontalScrollControls() {
  const ref = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const sync = useCallback(() => {
    const el = ref.current
    if (!el) return
    const tolerance = 6
    setCanPrev(el.scrollLeft > tolerance)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - tolerance)
  }, [])

  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [sync])

  const scroll = (direction: 'prev' | 'next') => {
    const el = ref.current
    if (!el) return
    const amount = Math.max(el.clientWidth * 0.72, 340)
    el.scrollBy({
      left: direction === 'next' ? amount : -amount,
      behavior: 'smooth',
    })
  }

  return { ref, canPrev, canNext, sync, scroll }
}

export function SocialProofSection() {
  const resultsCarousel = useHorizontalScrollControls()
  const testimonialsCarousel = useHorizontalScrollControls()

  return (
    <section
      id="resultados"
      className="relative overflow-hidden border-t border-beige bg-[#F5EFEA] py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 56% 48% at 15% 12%, rgba(250, 247, 244, 0.75) 0%, transparent 72%)',
          'radial-gradient(ellipse 50% 48% at 88% 82%, rgba(230, 213, 206, 0.42) 0%, transparent 74%)',
        ].join(', '),
      }}
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* BLOCO A — Galeria de Resultados */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE_LUXURY }}
          className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <span className="inline-flex items-center rounded-full border border-marsala/15 bg-cream/90 px-4 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-marsala sm:text-xs">
              Resultados reais
            </span>

            <h2 className="mt-4 font-serif text-[2rem] font-medium leading-[1.15] tracking-[-0.015em] text-espresso sm:text-[2.6rem] lg:text-[2.85rem]">
              Transformações com{' '}
              <span className="italic font-normal text-marsala">
                naturalidade
              </span>
            </h2>
          </div>

          {/* Desktop carousel arrows */}
          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => resultsCarousel.scroll('prev')}
              disabled={!resultsCarousel.canPrev}
              aria-label="Ver resultados anteriores"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-cream/90 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-cream/90 disabled:hover:text-espresso"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => resultsCarousel.scroll('next')}
              disabled={!resultsCarousel.canNext}
              aria-label="Ver próximos resultados"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-cream/90 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-cream/90 disabled:hover:text-espresso"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Results Horizontal Carousel */}
        <motion.div
          ref={resultsCarousel.ref}
          onScroll={resultsCarousel.sync}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
          className="-mx-5 mt-8 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 pt-1 no-scrollbar sm:mx-0 sm:mt-9 sm:gap-5 sm:scroll-pl-0 sm:px-0"
        >
          {BEFORE_AFTER_RESULTS.map((item) => (
            <article
              key={item.id}
              className="flex w-[80vw] max-w-[306px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-marsala/12 bg-white/85 shadow-[0_14px_34px_-22px_rgba(54,36,36,0.16)] sm:w-[340px] sm:max-w-none lg:w-[360px]"
            >
              {/* Premium Split Placeholder: Antes | Depois */}
              <div className="relative grid aspect-[16/10] grid-cols-2 border-b border-marsala/10">
                {/* Antes Half */}
                <div className="relative flex flex-col items-center justify-center border-r border-marsala/15 bg-beige/95 p-4">
                  <span className="absolute left-3 top-3 rounded-full border border-marsala/12 bg-cream/90 px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-espresso/70">
                    Antes
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cream/80 text-marsala/60 ring-1 ring-marsala/10">
                    <Camera className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>

                {/* Depois Half */}
                <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-cream to-beige/45 p-4">
                  <span className="absolute right-3 top-3 rounded-full border border-marsala/15 bg-marsala/10 px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-marsala">
                    Depois
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-beige/75 text-marsala/75 ring-1 ring-marsala/12">
                    <Sparkles className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>

                {/* Centered Subtle Placeholder Pill */}
                <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center px-3">
                  <span className="rounded-full border border-marsala/12 bg-cream/90 px-3 py-1 text-[10px] font-medium tracking-[0.04em] text-espresso/60 backdrop-blur-xs">
                    Espaço reservado para foto real
                  </span>
                </div>
              </div>

              {/* Card Footer */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-sans text-[1.02rem] font-semibold leading-snug tracking-[-0.01em] text-espresso">
                    {item.procedure}
                  </h3>
                  <p className="mt-1.5 text-[0.84rem] leading-relaxed text-espresso/72">
                    {item.focus}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>

        {/* BLOCO B — Carrossel de Depoimentos */}
        <div className="mt-12 border-t border-marsala/12 pt-12 sm:mt-16 sm:pt-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_LUXURY }}
            className="flex items-end justify-between gap-4"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-marsala">
                Avaliações
              </p>
              <h3 className="mt-2 font-serif text-[1.55rem] font-medium leading-tight tracking-[-0.01em] text-espresso sm:text-[1.9rem]">
                O que dizem nossas{' '}
                <span className="italic font-normal text-marsala">
                  pacientes
                </span>
              </h3>
            </div>

            {/* Desktop testimonial arrows */}
            <div className="hidden items-center gap-2 md:flex">
              <button
                type="button"
                onClick={() => testimonialsCarousel.scroll('prev')}
                disabled={!testimonialsCarousel.canPrev}
                aria-label="Ver depoimentos anteriores"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-cream/90 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-cream/90 disabled:hover:text-espresso"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => testimonialsCarousel.scroll('next')}
                disabled={!testimonialsCarousel.canNext}
                aria-label="Ver próximos depoimentos"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-marsala/20 bg-cream/90 text-espresso transition-all duration-200 hover:border-marsala hover:bg-marsala hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-marsala/20 disabled:hover:bg-cream/90 disabled:hover:text-espresso"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Testimonials Horizontal Carousel */}
          <motion.div
            ref={testimonialsCarousel.ref}
            onScroll={testimonialsCarousel.sync}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_LUXURY }}
            className="-mx-5 mt-6 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-pl-5 px-5 pb-4 pt-1 no-scrollbar sm:mx-0 sm:mt-7 sm:gap-5 sm:scroll-pl-0 sm:px-0"
          >
            {TESTIMONIALS.map((testimonial) => (
              <blockquote
                key={testimonial.id}
                className="flex w-[80vw] max-w-[306px] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-marsala/12 bg-white/85 p-6 shadow-[0_14px_34px_-22px_rgba(54,36,36,0.15)] sm:w-[330px] sm:max-w-none lg:w-[356px]"
              >
                <div>
                  {/* 5 Minimalist Stars in #7D5050 */}
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${testimonial.rating} de 5 estrelas`}
                  >
                    {Array.from({ length: testimonial.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-marsala text-marsala"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="mt-4 text-[0.9rem] leading-[1.7] text-espresso/82">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>

                {/* Patient & Procedure */}
                <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige pt-4">
                  <span className="font-sans text-sm font-semibold text-espresso">
                    {testimonial.patientName}
                  </span>
                  <span className="rounded-full bg-beige/85 px-3 py-1 text-[11px] font-medium text-marsala">
                    {testimonial.procedure}
                  </span>
                </footer>
              </blockquote>
            ))}
          </motion.div>

          {/* Discreet Layout Illustration Disclaimer */}
          <p className="mx-auto mt-5 max-w-xl text-center text-[11px] leading-relaxed text-espresso/55 sm:text-xs">
            Exemplos ilustrativos de layout — serão substituídos pelas fotos e
            avaliações reais das pacientes.
          </p>
        </div>
      </div>
    </section>
  )
}
