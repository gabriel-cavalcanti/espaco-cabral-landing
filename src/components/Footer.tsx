import { Instagram, Phone } from 'lucide-react'
import {
  CLINIC_INFO,
  CONTACT_INFO,
  SOCIAL_LINKS,
  WHATSAPP_BASE_URL,
} from '../constants/links'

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

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-marsala/12 bg-beige text-espresso">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pb-24 sm:pt-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <a
            href="#top"
            aria-label={`${CLINIC_INFO.name} — Voltar ao topo`}
            className="group flex items-center gap-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 rounded-lg"
          >
            <img
              src="/images/logo-ec.png"
              alt={`Monograma ${CLINIC_INFO.name}`}
              className="h-12 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
            />
            <div className="flex flex-col border-l border-marsala/15 pl-3.5">
              <span className="font-serif text-[1.25rem] font-medium tracking-[0.02em] text-espresso leading-tight sm:text-[1.4rem]">
                {CLINIC_INFO.name}
              </span>
              <span className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-espresso/60">
                Estética &amp; Cuidado
                <span aria-hidden="true" className="mx-2 text-marsala/45">
                  |
                </span>
                {CLINIC_INFO.city}
              </span>
            </div>
          </a>

          {/* Contact & Social Links */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-marsala/15 bg-cream/75 px-4 py-2.5 text-xs font-medium text-espresso/85 transition-colors duration-300 hover:border-marsala/40 hover:bg-cream hover:text-marsala focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 sm:text-[0.82rem]"
            >
              <Instagram className="h-4 w-4 text-marsala" aria-hidden="true" />
              <span>{CONTACT_INFO.instagramHandle}</span>
            </a>

            <a
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-marsala/15 bg-cream/75 px-4 py-2.5 text-xs font-medium text-espresso/85 transition-colors duration-300 hover:border-marsala/40 hover:bg-cream hover:text-marsala focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 sm:text-[0.82rem]"
            >
              <TikTokIcon className="h-4 w-4 text-marsala" />
              <span>{CONTACT_INFO.tiktokHandle}</span>
            </a>

            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-marsala/15 bg-cream/75 px-4 py-2.5 text-xs font-medium text-espresso/85 transition-colors duration-300 hover:border-marsala/40 hover:bg-cream hover:text-marsala focus:outline-none focus-visible:ring-2 focus-visible:ring-marsala/40 sm:text-[0.82rem]"
            >
              <Phone className="h-3.5 w-3.5 text-marsala" aria-hidden="true" />
              <span>{CONTACT_INFO.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        {/* Bottom Legal & COREN Line */}
        <div className="mt-9 flex flex-col items-start justify-between gap-2 border-t border-marsala/12 pt-6 text-xs text-espresso/60 sm:flex-row sm:items-center">
          <p>
            {CLINIC_INFO.role} {CLINIC_INFO.professional}
            <span aria-hidden="true" className="mx-2 text-marsala/45">
              |
            </span>
            {CLINIC_INFO.coren}
          </p>
          <p>
            © {currentYear} {CLINIC_INFO.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
