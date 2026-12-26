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
