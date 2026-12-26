import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  BookOpen,
  ChevronDown,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
} from 'lucide-react'
import { CLINIC_INFO } from '../constants/links'

const EASE_LUXURY = [0.22, 1, 0.36, 1] as const

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: 'Pós-graduada em Estética',
    subtitle: 'Atualização constante em protocolos avançados e seguros',
  },
  {
    icon: HeartHandshake,
    title: 'Atendimento Humanizado',
    subtitle: 'Escuta acolhedora, calma e cuidado individualizado',
  },
  {
    icon: ShieldCheck,
    title: CLINIC_INFO.coren,
    subtitle: 'Enfermeira registrada com rigor técnico e ético',
  },
] as const

const POSTGRADUATIONS = [
  'Pós-graduação em Oncologia',
  'Pós-graduação em Pediatria e Neonatal',
  'Pós-graduação em Bloco Cirúrgico e CME',
] as const

const COMPLEMENTARY_COURSES = [
  'Urgência e Emergência',
  'Enfermagem Obstétrica',
] as const

export function AboutSection() {
  const [isCredentialsOpen, setIsCredentialsOpen] = useState(false)

  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-t border-beige bg-[#F5EFEA] py-16 sm:py-20 lg:py-24"
      style={{
        backgroundImage: [
          'radial-gradient(ellipse 54% 56% at 10% 45%, rgba(250, 247, 244, 0.72) 0%, transparent 74%)',
          'radial-gradient(ellipse 45% 45% at 92% 18%, rgba(230, 213, 206, 0.36) 0%, transparent 72%)',
        ].join(', '),
      }}
    >
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Editorial intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: EASE_LUXURY }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center rounded-full border border-marsala/15 bg-beige/90 px-4 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.14em] text-marsala sm:text-xs">
              Sobre a profissional
            </span>

            <h2 className="mt-4 font-serif text-[2rem] font-medium leading-[1.15] tracking-[-0.015em] text-espresso sm:text-[2.6rem] lg:text-[2.85rem]">
              Enfermeira{' '}
              <span className="italic font-normal text-marsala">
                Talita Cabral
              </span>
            </h2>

            <p className="mt-5 text-[0.98rem] leading-[1.8] text-espresso/78 sm:text-[1.05rem]">
              Enfermeira apaixonada pelo cuidado e pela autoestima. Atuo com
              responsabilidade, técnica e olhar humanizado, oferecendo
              procedimentos que valorizam a beleza natural e promovem saúde.
            </p>

            {/* Discreet Progressive Disclosure Trigger */}
            <div className="mt-7">
              <button
                type="button"
                aria-expanded={isCredentialsOpen}
                aria-controls="talita-credentials-panel"
                onClick={() => setIsCredentialsOpen((prev) => !prev)}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-marsala/25 bg-beige/75 px-5 py-3 text-xs font-medium tracking-[0.03em] text-espresso transition-colors duration-300 hover:border-marsala/45 hover:bg-beige focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/45 sm:text-sm"
              >
                <span>
                  {isCredentialsOpen
                    ? 'Recolher formação e especializações'
                    : 'Ver formação e especializações'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-marsala transition-transform duration-300 ${
                    isCredentialsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isCredentialsOpen && (
                  <motion.div
                    id="talita-credentials-panel"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: EASE_LUXURY }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-[22px] border border-marsala/14 bg-white/80 p-5 shadow-[0_14px_34px_-22px_rgba(54,36,36,0.16)] backdrop-blur-xs sm:p-6">
                      <div>
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-marsala">
                          <Award className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pós-graduações adicionais</span>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {POSTGRADUATIONS.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso/82"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marsala/65"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 border-t border-beige pt-4">
                        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-marsala">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Cursos e aperfeiçoamentos</span>
                        </div>
                        <ul className="mt-3 space-y-2">
                          {COMPLEMENTARY_COURSES.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-espresso/82"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-marsala/65"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right column: 3 quick highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_LUXURY }}
            className="flex flex-col gap-4 lg:col-span-6"
          >
            {HIGHLIGHTS.map((highlight) => {
              const Icon = highlight.icon
              return (
                <div
                  key={highlight.title}
                  className="flex items-start gap-4 rounded-[22px] border border-marsala/12 bg-white/75 p-5 shadow-[0_12px_30px_-22px_rgba(54,36,36,0.16)] backdrop-blur-xs transition-colors duration-300 hover:border-marsala/25 hover:bg-white/95 sm:p-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-beige/95 text-marsala ring-1 ring-marsala/10">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-sans text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] text-espresso sm:text-[1.1rem]">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso/70">
                      {highlight.subtitle}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
