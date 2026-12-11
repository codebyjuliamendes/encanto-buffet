export type MenuId =
  | 'coffee-break'
  | 'coquetel'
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
  pricePerPerson: number;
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

export interface QuoteBreakdown {
  menu: MenuPackage;
  location: LocationOption;
  requestedGuests: number;
  billableGuests: number;
  isBelowMinimum: boolean;
  menuSubtotal: number;
  displacementFee: number;
  total: number;
  perGuest: number;
  depositAmount: number;
}

export const BRAND_CONFIG = {
  name: 'encanto',
  subtitle: 'BUFFET',
  cityRegion: 'São Luís e região',
  instagram: '@encantobuffetslz',
  instagramUrl: 'https://instagram.com/encantobuffetslz',
  whatsappDisplay: '(98) 92008-7781',
  whatsappDigits: '5598920087781',
  cnpj: '00.000.000/0001-00',
  depositPercent: 30,
  balanceDaysBefore: 7,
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
    pricePerPerson: 48,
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
    id: 'coquetel',
    tag: 'PARA RECEBER EM PÉ',
    name: 'Coquetel',
    durationHours: 3,
    summaryLines: [
      '4 tipos de salgados quentes',
      '3 tipos de canapés ou folhados',
      'Tábua de frios e patês · bebida e sobremesa a combinar',
    ],
    mobileSummaryLines: ['4 salgados quentes · 3 canapés ou folhados', 'Tábua de frios e patês'],
    pricePerPerson: 50,
    minGuests: 40,
    sections: [
      {
        title: 'SALGADOS',
        items: [
          '4 tipos de salgados quentes',
          '3 tipos de canapés ou folhados',
          'Tábua de frios e patês',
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
    pricePerPerson: 55,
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
    pricePerPerson: 60,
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
    pricePerPerson: 65,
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
    pricePerPerson: 80,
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
  locationId: 'rosario',
  eventType: 'Corporativo',
};

export const HOW_IT_WORKS_STEPS = [
  {
    numero: '01',
    titulo: 'Escolha o cardápio',
    texto: 'Seis opções com itens, duração e preço por pessoa à vista. Nada de “valor sob consulta”.',
  },
  {
    numero: '02',
    titulo: 'Simule e veja a data',
    texto: 'Convidados, local e data — ou peça à IA para montar o orçamento ideal para o seu evento.',
  },
  {
    numero: '03',
    titulo: 'Envie o pedido',
    texto: 'Um formulário só. A data é reservada na hora e você recebe o contrato por e-mail ou WhatsApp.',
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
  'Deslocamento fora de São Luís (calculado no simulador)',
];

export const FAQS: FaqEntry[] = [
  {
    id: 'reserva',
    question: 'Como faço a reserva?',
    answer:
      'Simule, clique em “Reservar” e preencha nome, telefone e endereço. Confirmamos a data em até 24h e enviamos o contrato e o Pix do sinal.',
    defaultOpen: true,
  },
  {
    id: 'sinal',
    question: 'A data só fica garantida com o sinal?',
    answer: `Sim. Sem sinal, a data fica reservada por ${BRAND_CONFIG.holdHoursWithoutDeposit}h. Depois disso, ela volta para a agenda.`,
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
      'Sim. É possível trocar até 2 itens por outros da mesma categoria sem custo adicional e sinalizar restrições alimentares nas observações do pedido.',
    defaultOpen: false,
  },
  {
    id: 'antecedencia',
    question: 'Com quanta antecedência preciso pedir?',
    answer:
      'Recomendamos no mínimo 10 dias para coffee break e coquetel, e 15 dias para almoços, jantares, feijoada e churrasco, conforme disponibilidade da agenda.',
    defaultOpen: false,
  },
  {
    id: 'cancelamento',
    question: 'Posso cancelar ou remarcar?',
    answer:
      'Sim. Remarcações com até 15 dias de antecedência mantêm o sinal integral como crédito. Cancelamentos seguem as regras descritas no contrato enviado antes do pagamento.',
    defaultOpen: false,
  },
];

export function getMenuById(id: MenuId, list: MenuPackage[] = MENUS): MenuPackage {
  return list.find((item) => item.id === id) ?? list[2] ?? MENUS[2];
}

export function getLocationById(id: string, list: LocationOption[] = LOCATIONS): LocationOption {
  return list.find((loc) => loc.id === id) ?? list[0] ?? LOCATIONS[0];
}

export function calculateQuote(
  state: SimulationState,
  menusList: MenuPackage[] = MENUS,
  locationsList: LocationOption[] = LOCATIONS
): QuoteBreakdown {
  const menu = getMenuById(state.menuId, menusList);
  const location = getLocationById(state.locationId, locationsList);
  const requestedGuests = Math.max(1, Math.round(state.guests));
  const billableGuests = Math.max(requestedGuests, menu.minGuests);
  const isBelowMinimum = requestedGuests < menu.minGuests;
  const menuSubtotal = billableGuests * menu.pricePerPerson;
  const displacementFee = location.fee;
  const total = menuSubtotal + displacementFee;
  const perGuest = total / requestedGuests;
  const depositAmount = Math.round(total * (BRAND_CONFIG.depositPercent / 100));

  return {
    menu,
    location,
    requestedGuests,
    billableGuests,
    isBelowMinimum,
    menuSubtotal,
    displacementFee,
    total,
    perGuest,
    depositAmount,
  };
}

export function formatBRL(value: number, decimals = 0): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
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
