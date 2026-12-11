import {
  BRAND_CONFIG,
  EventType,
  INITIAL_OCCUPIED_DATES,
  LOCATIONS,
  LocationOption,
  MENUS,
  MenuId,
  MenuPackage,
  SimulationState,
  calculateQuote,
  formatBRL,
} from '../data/encanto';

export interface BootstrapResponse {
  menus: MenuPackage[];
  locations: LocationOption[];
  blockedDates: string[];
}

export interface AiSuggestion {
  menuId?: MenuId;
  guests?: number;
  locationId?: string;
  date?: string;
  eventType?: EventType | null;
}

export interface AiComputedQuote {
  menuId: MenuId;
  menuName: string;
  pricePerPerson: number;
  minGuests: number;
  durationHours: number;
  locationId: string;
  locationName: string;
  requestedGuests: number;
  billableGuests: number;
  isBelowMinimum: boolean;
  menuSubtotal: number;
  displacementFee: number;
  total: number;
  perGuest: number;
  depositAmount: number;
}

export interface AiAssistantResponse {
  reply: string;
  suggestion?: AiSuggestion;
  computedQuote?: AiComputedQuote;
  model?: string;
}

export interface ReservationPayload {
  menuId: MenuId;
  guests: number;
  date: string;
  locationId: string;
  eventType: EventType | null;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  eventAddress: string;
  notes?: string;
}

export interface ReservationResult {
  protocolCode: string;
  whatsappUrl: string;
}

export async function fetchBootstrapData(): Promise<BootstrapResponse> {
  try {
    const res = await fetch('/api/bootstrap', { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as BootstrapResponse;
    if (!Array.isArray(data.menus) || data.menus.length === 0) {
      throw new Error('Invalid bootstrap payload');
    }
    return data;
  } catch {
    return {
      menus: MENUS,
      locations: LOCATIONS,
      blockedDates: INITIAL_OCCUPIED_DATES,
    };
  }
}

export async function askAiAssistant(
  message: string,
  currentState: SimulationState,
  history: Array<{ role: 'user' | 'assistant'; content: string }>,
  sessionId: string
): Promise<AiAssistantResponse> {
  try {
    const res = await fetch('/api/ai/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, currentState, history, sessionId }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as AiAssistantResponse;
  } catch {
    const lower = message.toLowerCase();
    const matchedMenu =
      MENUS.find((m) => lower.includes(m.name.toLowerCase())) ??
      MENUS.find((m) => m.id === currentState.menuId) ??
      MENUS[2];
    const guestsMatch = lower.match(/(\d{2,3})/);
    const guests = guestsMatch ? Number(guestsMatch[1]) : currentState.guests;
    const matchedLoc =
      LOCATIONS.find((l) => lower.includes(l.name.toLowerCase())) ??
      LOCATIONS.find((l) => l.id === currentState.locationId) ??
      LOCATIONS[0];
    const nextState: SimulationState = {
      ...currentState,
      menuId: matchedMenu.id,
      guests,
      locationId: matchedLoc.id,
    };
    const q = calculateQuote(nextState);
    return {
      reply: `Estimativa offline para ${q.requestedGuests} convidados em ${q.menu.name} (${q.location.name}): ${formatBRL(q.total)} com louça sempre inclusa.`,
      suggestion: { menuId: q.menu.id, guests: q.requestedGuests, locationId: q.location.id },
      computedQuote: {
        menuId: q.menu.id,
        menuName: q.menu.name,
        pricePerPerson: q.menu.pricePerPerson,
        minGuests: q.menu.minGuests,
        durationHours: q.menu.durationHours,
        locationId: q.location.id,
        locationName: q.location.name,
        requestedGuests: q.requestedGuests,
        billableGuests: q.billableGuests,
        isBelowMinimum: q.isBelowMinimum,
        menuSubtotal: q.menuSubtotal,
        displacementFee: q.displacementFee,
        total: q.total,
        perGuest: q.perGuest,
        depositAmount: q.depositAmount,
      },
      model: 'local-fallback',
    };
  }
}

export async function createReservation(payload: ReservationPayload): Promise<ReservationResult> {
  try {
    const res = await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const errBody = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(errBody.error || `Erro ao enviar pedido (HTTP ${res.status})`);
    }
    const data = (await res.json()) as ReservationResult;
    return data;
  } catch (err) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      const code = `ENC-${payload.date.replace(/-/g, '').slice(2)}-LOC`;
      const q = calculateQuote({
        menuId: payload.menuId,
        guests: payload.guests,
        date: payload.date,
        locationId: payload.locationId,
        eventType: payload.eventType,
      });
      const text = `Olá! Pedido ${code}: ${q.menu.name} para ${q.requestedGuests} convidados em ${q.location.name} (${payload.date}), total ${formatBRL(q.total)}.`;
      return {
        protocolCode: code,
        whatsappUrl: `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`,
      };
    }
    throw err;
  }
}
