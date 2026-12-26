export const CLINIC_INFO = {
  name: 'Espaço Cabral',
  professional: 'Talita Cabral',
  role: 'Enfermeira Esteta',
  coren: 'COREN 829391',
  city: 'Olinda',
} as const

export const WHATSAPP_BASE_URL = 'https://wa.me/5581996911949'

const WHATSAPP_PREFILLED_MESSAGE =
  'Olá! Gostaria de agendar uma avaliação no Espaço Cabral com a Enfermeira Esteta Talita Cabral.'

export const WHATSAPP_EVALUATION_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  WHATSAPP_PREFILLED_MESSAGE
)}`

export function getProcedureWhatsAppUrl(procedureTitle: string): string {
  const message = `Olá Talita! Vim pelo site e gostaria de saber mais sobre ${procedureTitle}.`
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`
}

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/espaco.cabral',
  tiktok: 'https://tiktok.com/@espacocabrall',
} as const

export const CONTACT_INFO = {
  whatsappDisplay: '(81) 99691-1949',
  instagramHandle: '@espaco.cabral',
  tiktokHandle: '@espacocabrall',
} as const

export const LOCATION_INFO = {
  title: 'Espaço Cabral — Olinda',
  addressLine1: 'Av. Antônio da Costa Azevedo, 567, Galeria Central, Sala 09',
  addressLine2: 'Peixinhos, Olinda - PE',
  attendanceNote:
    'Atendimento em consultório e domiciliar (mediante agendamento)',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Avenida%20Antonio%20da%20Costa%20Azevedo%20567%20Olinda%20PE&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    'Avenida Antônio da Costa Azevedo, 567, Peixinhos, Olinda - PE'
  )}`,
} as const
