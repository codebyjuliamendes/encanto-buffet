export type MenuId =
  | 'coffee-break'
  | 'massas'
  | 'feijoada'
  | 'churrasco'
  | 'jantar';

export type EventType = 'Aniversário' | 'Corporativo' | 'Casamento' | 'Outro';

export interface MenuCategory {
  title: string;
  items: string[];
}

export interface MenuPackage {
  id: MenuId;
  tag: string;
  name: string;
  durationHours: number;
  summaryLines: string[];
  mobileSummaryLines: string[];
  minGuests: number;
  sections: MenuCategory[];
}

export interface LocationOption {
  id: string;
  name: string;
  fee: number;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  defaultOpen: boolean;
}

export interface SimulationState {
  menuId: MenuId;
  guests: number;
  date: string; // YYYY-MM-DD
  locationId: string;
  eventType: EventType | null;
}

export const BRAND_CONFIG = {
  name: 'encanto',
  subtitle: 'BUFFET',
  cityRegion: 'São Luís e região',
  instagram: '@encantobuffetslz',
  instagramUrl: 'https://instagram.com/encantobuffetslz',
  whatsappDisplay: '(98) 92008-7781',
  whatsappDigits: '5598920087781',
  quoteValidityDays: 30,
  holdHoursWithoutDeposit: 48,
  heroImageUrl: '',
};

export const MENUS: MenuPackage[] = [
  {
    id: 'coffee-break',
    tag: 'DA TARDE · PREMIUM',
    name: 'Coffee break',
    durationHours: 2,
    summaryLines: [
      'Café, leite, chocolate quente e 2 sucos naturais',
      'Quiche, croissant, pão de queijo e pastinha',
      'Brownie, bolos, tortinha de limão e frutas',
    ],
    mobileSummaryLines: [
      'Café, chocolate quente e 2 sucos naturais',
      'Salgados finos · bolos, brownie e frutas',
    ],
    minGuests: 30,
    sections: [
      {
        title: 'BEBIDAS',
        items: [
          'Café',
          'Leite',
          'Chocolate quente',
          'Água saborizada: limão com hortelã e laranja com morango',
          '2 sucos naturais',
          'Refrigerante',
        ],
      },
      {
        title: 'SALGADOS',
        items: [
          'Mini quiche',
          'Mini croissant',
          'Torta salgada de frango',
          'Sanduíche natural',
          'Pão de queijo',
          'Pão delícia',
          'Pastinha com torrada',
        ],
      },
      {
        title: 'DOCES',
        items: ['Mini brownie', 'Bolo de milho', 'Bolo de cenoura', 'Tortinha de limão'],
      },
      {
        title: 'FRUTAS',
        items: ['Frutas cortadas'],
      },
    ],
  },
  {
    id: 'massas',
    tag: 'ALMOÇO OU JANTAR',
    name: 'Massas',
    durationHours: 4,
    summaryLines: [
      'Penne, espaguete e uma massa recheada',
      'Molhos sugo, branco, bolonhesa e frango',
      'Salada e pão · sobremesa e bebida a combinar',
    ],
    mobileSummaryLines: ['Penne, espaguete e uma massa recheada', '4 molhos · salada · pão'],
    minGuests: 40,
    sections: [
      {
        title: 'MASSAS',
        items: ['Penne', 'Espaguete', 'Uma massa recheada'],
      },
      {
        title: 'MOLHOS',
        items: ['Sugo', 'Branco', 'Bolonhesa', 'Frango'],
      },
      {
        title: 'ACOMPANHA',
        items: ['Salada', 'Pão'],
      },
      {
        title: 'SOBREMESA',
        items: ['A combinar'],
      },
      {
        title: 'BEBIDAS',
        items: ['A combinar'],
      },
    ],
  },
  {
    id: 'feijoada',
    tag: 'COMPLETA, À MESA',
    name: 'Feijoada',
    durationHours: 4,
    summaryLines: [
      'Feijoada completa e arroz branco',
      'Couve, farofa, vinagrete, torresmo e laranja',
      'Sobremesa e bebida a combinar',
    ],
    mobileSummaryLines: ['Feijoada completa e arroz branco', 'Couve, farofa, vinagrete e torresmo'],
    minGuests: 40,
    sections: [
      {
        title: 'À MESA',
        items: [
          'Feijoada completa',
          'Arroz branco',
          'Couve',
          'Farofa',
          'Vinagrete',
          'Torresmo',
          'Laranja',
        ],
      },
      {
        title: 'SOBREMESA',
        items: ['A combinar'],
      },
      {
        title: 'BEBIDAS',
        items: ['A combinar'],
      },
    ],
  },
  {
    id: 'churrasco',
    tag: 'NA BRASA',
    name: 'Churrasco',
    durationHours: 4,
    summaryLines: [
      'Boi, frango, linguiça e suíno',
      'Arroz branco, farofa, vinagrete, mandioca e 2 saladas',
      'Sobremesa e bebida a combinar',
    ],
    mobileSummaryLines: ['Boi, frango, linguiça e suíno', 'Arroz branco, farofa e mandioca'],
    minGuests: 50,
    sections: [
      {
        title: 'CARNES',
        items: ['Boi', 'Frango', 'Linguiça', 'Suíno'],
      },
      {
        title: 'GUARNIÇÕES',
        items: ['Arroz branco', 'Farofa', 'Vinagrete', 'Mandioca', '2 saladas'],
      },
      {
        title: 'SOBREMESA',
        items: ['A combinar'],
      },
      {
        title: 'BEBIDAS',
        items: ['A combinar'],
      },
    ],
  },
  {
    id: 'jantar',
    tag: 'COMPLETO',
    name: 'Jantar',
    durationHours: 4,
    summaryLines: [
      'Entrada (1 opção) · duas proteínas',
      'Arroz branco, 1 guarnição e salada',
      'Sobremesa e bebida a combinar',
    ],
    mobileSummaryLines: ['Entrada · duas proteínas', 'Arroz branco, 1 guarnição e salada'],
    minGuests: 50,
    sections: [
      {
        title: 'ENTRADA',
        items: ['1 opção'],
      },
      {
        title: 'PRINCIPAIS',
        items: ['Duas proteínas'],
      },
      {
        title: 'ACOMPANHA',
        items: ['Arroz branco', '1 guarnição (a definir)', 'Salada'],
      },
      {
        title: 'SOBREMESA',
        items: ['A combinar'],
      },
      {
        title: 'BEBIDAS',
        items: ['A combinar'],
      },
    ],
  },
];

export const LOCATIONS: LocationOption[] = [
  { id: 'sao-luis', name: 'São Luís', fee: 0 },
  { id: 'ribamar', name: 'São José de Ribamar', fee: 150 },
  { id: 'paco-do-lumiar', name: 'Paço do Lumiar', fee: 150 },
  { id: 'bacabeira', name: 'Bacabeira', fee: 350 },
  { id: 'rosario', name: 'Rosário', fee: 350 },
  { id: 'santa-rita', name: 'Santa Rita', fee: 350 },
  { id: 'itapecuru-mirim', name: 'Itapecuru-Mirim', fee: 550 },
];

export const EVENT_TYPES: EventType[] = ['Aniversário', 'Corporativo', 'Casamento', 'Outro'];

export const INITIAL_OCCUPIED_DATES = [
  '2027-03-06',
  '2027-03-07',
  '2027-03-13',
  '2027-03-20',
  '2027-03-27',
  '2027-04-03',
  '2027-04-10',
  '2027-04-17',
  '2027-04-24',
  '2027-05-01',
  '2027-05-08',
  '2027-05-15',
];

export const DEFAULT_SIMULATION: SimulationState = {
  menuId: 'massas',
  guests: 60,
  date: '2027-03-14',
  locationId: 'sao-luis',
  eventType: 'Corporativo',
};

export const HOW_IT_WORKS_STEPS = [
  {
    numero: '01',
    titulo: 'Escolha o cardápio',
    texto: 'Cinco opções com itens detalhados, duração do serviço e mínimo de convidados.',
  },
  {
    numero: '02',
    titulo: 'Personalize os detalhes',
    texto: 'Informe quantidade de pessoas, cidade, data disponível e tipo de evento — ou peça ajuda à IA.',
  },
  {
    numero: '03',
    titulo: 'Chame direto no WhatsApp',
    texto: 'Ao clicar, seu pedido já vai montado com o cardápio escolhido para fecharmos os valores na hora.',
  },
];

export const INCLUDED_ITEMS = [
  'Louça sempre inclusa',
  'Toalhas e mesa de serviço montada',
  'Descartáveis de qualidade',
  'Reposição durante o evento',
  'Equipe de serviço e desmontagem',
  'Deslocamento em São Luís',
];

export const NEGOTIABLE_ITEMS = [
  'Bebidas (o coffee break já inclui bebidas próprias)',
  'Sobremesas (o coffee break já inclui doces próprios)',
  'Hora extra de serviço',
  'Decoração personalizada',
  'Troca de até 2 itens da mesma categoria',
];

export const NOT_INCLUDED_ITEMS = [
  'Bebida alcoólica',
  'Mesas e cadeiras para convidados',
  'Deslocamento fora de São Luís (a combinar)',
];

export const FAQS: FaqEntry[] = [
  {
    id: 'orcamento',
    question: 'Como recebo o orçamento do meu evento?',
    answer:
      'Escolha um cardápio e clique em “Tenho interesse” ou monte seu pedido informando convidados, data e cidade. O botão abre nosso WhatsApp já com a mensagem pronta do que você escolheu.',
    defaultOpen: true,
  },
  {
    id: 'sinal',
    question: 'Como funciona a reserva da data?',
    answer: `Após confirmar a disponibilidade e os valores pelo WhatsApp, enviamos o contrato e as condições de sinal. Sem sinal, a pré-reserva fica segurada por ${BRAND_CONFIG.holdHoursWithoutDeposit}h.`,
    defaultOpen: true,
  },
  {
    id: 'bebidas-arroz',
    question: 'Como funcionam bebidas, sobremesa e acompanhamentos?',
    answer:
      'A louça está sempre inclusa. O coffee break já conta com bebidas, doces e frutas próprios; nos demais cardápios, bebida e sobremesa são a combinar. Em feijoada, churrasco e jantar, o arroz servido é branco.',
    defaultOpen: true,
  },
  {
    id: 'restricoes',
    question: 'Atendem restrições alimentares e trocas de itens?',
    answer:
      'Sim. É possível trocar até 2 itens por outros da mesma categoria e alinhar restrições alimentares diretamente no atendimento pelo WhatsApp.',
    defaultOpen: false,
  },
  {
    id: 'antecedencia',
    question: 'Com quanta antecedência preciso pedir?',
    answer:
      'Recomendamos no mínimo 10 dias para coffee break e 15 dias para massas, feijoada, churrasco e jantar, conforme disponibilidade da agenda.',
    defaultOpen: false,
  },
  {
    id: 'cancelamento',
    question: 'Posso remarcar ou cancelar?',
    answer:
      'Sim. Remarcações com antecedência e regras de cancelamento seguem o contrato combinado antes da confirmação do evento.',
    defaultOpen: false,
  },
];

export function getMenuById(id: MenuId, list: MenuPackage[] = MENUS): MenuPackage {
  return list.find((item) => item.id === id) ?? list[0] ?? MENUS[0];
}

export function getLocationById(id: string, list: LocationOption[] = LOCATIONS): LocationOption {
  return list.find((loc) => loc.id === id) ?? list[0] ?? LOCATIONS[0];
}

export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1);
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatFieldDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const weekday = new Intl.DateTimeFormat('pt-BR', { weekday: 'short' })
    .format(date)
    .replace('.', '')
    .toLowerCase();
  const d = String(date.getDate()).padStart(2, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const y = date.getFullYear();
  return `${weekday}, ${d}/${m}/${y}`;
}

export function formatDayMonth(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const day = date.getDate();
  const month = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(date);
  return `${day} de ${month}`;
}

export function formatFullDate(isoDate: string): string {
  const date = parseLocalDate(isoDate);
  const day = String(date.getDate()).padStart(2, '0');
  const month = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(date);
  return `${day} de ${month} de ${date.getFullYear()}`;
}

export function buildDirectWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMenuWhatsAppUrl(menu: MenuPackage): string {
  const message = `Olá! Tenho interesse no cardápio ${menu.name} (${menu.durationHours}h de serviço, mínimo ${menu.minGuests} pessoas) do Encanto Buffet. Gostaria de consultar valores e disponibilidade.`;
  return buildDirectWhatsAppUrl(message);
}

export function buildOrderWhatsAppUrl(
  state: SimulationState,
  menu: MenuPackage,
  location: LocationOption
): string {
  const eventPart = state.eventType ? ` · Tipo de evento: ${state.eventType}` : '';
  const minPart =
    state.guests < menu.minGuests ? ` (mínimo do cardápio: ${menu.minGuests} pessoas)` : '';
  const message = `Olá! Tenho interesse no cardápio ${menu.name} (${menu.durationHours}h) do Encanto Buffet:\n• Convidados: ${state.guests}${minPart}\n• Data: ${formatFullDate(state.date)}\n• Local: ${location.name}${eventPart}\nGostaria de consultar os valores e confirmar disponibilidade!`;
  return `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
