export type ServiceCategory =
  | 'Harmonização'
  | 'Pele & Face'
  | 'Especiais & Enfermagem'

export type FilterCategory = 'Todos' | ServiceCategory

export type ServiceIconName =
  | 'Sparkles'
  | 'Heart'
  | 'Droplets'
  | 'Wand2'
  | 'Flower2'
  | 'ShieldCheck'
  | 'Gem'
  | 'Feather'
  | 'Activity'
  | 'Sun'
  | 'HeartHandshake'
  | 'Syringe'

export interface ServiceItem {
  id: string
  category: ServiceCategory
  title: string
  summary: string
  description: string
  duration: string
  icon: ServiceIconName
}

export const SERVICE_CATEGORIES: FilterCategory[] = [
  'Todos',
  'Harmonização',
  'Pele & Face',
  'Especiais & Enfermagem',
]

export const SERVICES: ServiceItem[] = [
  {
    id: 'botox-terco-superior',
    category: 'Harmonização',
    title: 'Botox (Terço Superior)',
    summary: 'Suavização natural das linhas de expressão com leveza e precisão.',
    description:
      'Aplicação planejada para suavizar rugas na testa, glabela e região dos olhos, preservando sua expressividade natural. Um protocolo seguro e individualizado para um olhar mais descansado e harmonioso.',
    duration: '30 a 45 min',
    icon: 'Sparkles',
  },
  {
    id: 'preenchimento-facial',
    category: 'Harmonização',
    title: 'Preenchimento Facial (Lábios, Olheiras e Bigode Chinês)',
    summary: 'Volume sutil, contorno definido e rejuvenescimento equilibrado.',
    description:
      'Realizado com ácido hialurônico de alta qualidade para hidratar e desenhar lábios, suavizar olheiras profundas e restaurar a sustentação do sulco nasogeniano, sempre respeitando suas proporções naturais.',
    duration: '45 a 60 min',
    icon: 'Heart',
  },
  {
    id: 'limpeza-de-pele',
    category: 'Pele & Face',
    title: 'Limpeza de Pele (Tradicional e Profunda)',
    summary: 'Renovação celular, desobstrução dos poros e viço imediato.',
    description:
      'Protocolo completo com higienização suave, emoliência controlada, extração cuidadosa e ativos calmantes adaptados ao seu tipo de pele, devolvendo maciez, equilíbrio e luminosidade.',
    duration: '60 a 90 min',
    icon: 'Droplets',
  },
  {
    id: 'microagulhamento',
    category: 'Pele & Face',
    title: 'Microagulhamento',
    summary: 'Estímulo natural de colágeno para textura mais firme e uniforme.',
    description:
      'Técnica minimamente invasiva associada a ativos estéreis que estimula a renovação da pele, auxilia na suavização de manchas, poros dilatados e cicatrizes de acne, promovendo viço duradouro.',
    duration: '45 a 60 min',
    icon: 'Wand2',
  },
  {
    id: 'hydra-lips-gloss',
    category: 'Pele & Face',
    title: 'Hydra Lips Gloss',
    summary: 'Hidratação profunda com efeito gloss natural e lábios macios.',
    description:
      'Tratamento revitalizante que regenera lábios ressecados através de esfoliação delicada, ativos hidratantes e ácido hialurônico sem volume excessivo, deixando um toque aveludado e saudável.',
    duration: '30 a 40 min',
    icon: 'Flower2',
  },
  {
    id: 'retirada-sinais-queloides',
    category: 'Pele & Face',
    title: 'Retirada de Sinais e Queloides',
    summary: 'Remoção criteriosa com foco estético e cicatrização orientada.',
    description:
      'Avaliação minuciosa e condução segura para remoção de lesões benignas e manejo de queloides, com acompanhamento próximo do processo cicatricial para resultados discretos e confortáveis.',
    duration: '30 a 50 min',
    icon: 'ShieldCheck',
  },
  {
    id: 'body-piercing-furinho-humanizado',
    category: 'Especiais & Enfermagem',
    title: 'Body Piercing & Furinho Humanizado',
    summary: 'Perfuração segura, acolhedora e estéril para todas as idades.',
    description:
      'Realizado com técnica silenciosa, joias biocompatíveis e rigoroso controle asséptico, oferecendo conforto emocional e orientação completa de cuidados para uma cicatrização tranquila.',
    duration: '30 a 45 min',
    icon: 'Gem',
  },
  {
    id: 'lobuloplastia-sem-corte',
    category: 'Especiais & Enfermagem',
    title: 'Lobuloplastia sem Corte (Fechamento de Lóbulo)',
    summary: 'Reconstrução delicada de lóbulos alargados ou rasgados sem cirurgia.',
    description:
      'Procedimento conservador e seguro que estimula o fechamento gradual de furos alargados pelo uso de brincos pesados, devolvendo a harmonia da orelha sem necessidade de pontos cirúrgicos.',
    duration: '30 a 45 min',
    icon: 'Feather',
  },
  {
    id: 'escleroterapia',
    category: 'Especiais & Enfermagem',
    title: 'Escleroterapia (Secagem de Vasinhos)',
    summary: 'Suavização de microvasos para pernas com aspecto mais uniforme.',
    description:
      'Aplicação precisa de substância esclerosante em vasinhos aparentes, melhorando o conforto estético e a uniformidade da pele das pernas com protocolo individualizado e seguro.',
    duration: '30 a 45 min',
    icon: 'Activity',
  },
  {
    id: 'laserterapia-alivio-dores',
    category: 'Especiais & Enfermagem',
    title: 'Laserterapia para Alívio de Dores',
    summary: 'Fotobiomodulação indolor para alívio de inflamações e recuperação.',
    description:
      'Aplicação terapêutica de laser de baixa intensidade que atua diretamente na modulação da dor, redução de edemas e aceleração da regeneração celular de forma confortável e não invasiva.',
    duration: '20 a 30 min',
    icon: 'Sun',
  },
  {
    id: 'curativos-especializados',
    category: 'Especiais & Enfermagem',
    title: 'Curativos Especializados',
    summary: 'Cuidado técnico de enfermagem para cicatrização segura e eficaz.',
    description:
      'Avaliação criteriosa de feridas agudas, crônicas ou pós-operatórias com escolha de coberturas modernas e acompanhamento humanizado para prevenir infecções e acelerar a recuperação.',
    duration: '30 a 50 min',
    icon: 'HeartHandshake',
  },
  {
    id: 'aplicacao-injetaveis',
    category: 'Especiais & Enfermagem',
    title: 'Aplicação de Injetáveis (Consultório e Domiciliar)',
    summary: 'Administração segura de medicações com mão leve e rigor técnico.',
    description:
      'Aplicação intramuscular, subcutânea ou endovenosa mediante prescrição médica, realizada com técnica asséptica rigorosa no conforto do consultório ou em atendimento domiciliar em Olinda.',
    duration: '15 a 30 min',
    icon: 'Syringe',
  },
]
