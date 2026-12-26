export interface ResultShowcaseItem {
  id: string
  procedure: string
  category: string
  focus: string
}

export interface TestimonialItem {
  id: string
  patientName: string
  procedure: string
  quote: string
  rating: number
}

export const BEFORE_AFTER_RESULTS: ResultShowcaseItem[] = [
  {
    id: 'resultado-botox',
    procedure: 'Botox (Terço Superior)',
    category: 'Harmonização',
    focus: 'Suavização natural preservando a expressão',
  },
  {
    id: 'resultado-labios',
    procedure: 'Preenchimento Labial',
    category: 'Harmonização',
    focus: 'Contorno delicado, hidratação e volume equilibrado',
  },
  {
    id: 'resultado-limpeza',
    procedure: 'Limpeza de Pele Profunda',
    category: 'Pele & Face',
    focus: 'Poros desobstruídos, textura macia e viço imediato',
  },
  {
    id: 'resultado-microagulhamento',
    procedure: 'Microagulhamento',
    category: 'Pele & Face',
    focus: 'Estímulo de colágeno e uniformização progressiva da pele',
  },
]

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'depoimento-mariana',
    patientName: 'Mariana S.',
    procedure: 'Botox (Terço Superior)',
    quote:
      'A Talita tem uma mão super leve e um cuidado que deixa a gente tranquila desde a avaliação. O resultado ficou exatamente como eu queria: natural e descansado.',
    rating: 5,
  },
  {
    id: 'depoimento-camila',
    patientName: 'Camila R.',
    procedure: 'Preenchimento Labial',
    quote:
      'Eu tinha receio de ficar artificial, mas ela explicou cada detalhe com muita calma. Meus lábios ficaram hidratados, delicados e proporcionais ao meu rosto.',
    rating: 5,
  },
  {
    id: 'depoimento-fernanda',
    patientName: 'Fernanda L.',
    procedure: 'Limpeza de Pele Profunda',
    quote:
      'Ambiente acolhedor, atendimento sem pressa e muito capricho em cada etapa. Saí com a pele renovada, luminosa e com todas as orientações de cuidado.',
    rating: 5,
  },
  {
    id: 'depoimento-juliana',
    patientName: 'Juliana M.',
    procedure: 'Furinho Humanizado',
    quote:
      'Levei minha filha para fazer o furinho humanizado e foi a melhor escolha. Muita delicadeza, paciência e técnica impecável — uma experiência leve e segura.',
    rating: 5,
  },
]
