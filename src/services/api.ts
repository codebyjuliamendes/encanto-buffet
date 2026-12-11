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
  buildOrderWhatsAppUrl,
  getLocationById,
  getMenuById,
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

export interface AiRecommendationSummary {
  menuId: MenuId;
  menuName: string;
  minGuests: number;
  durationHours: number;
  locationId: string;
  locationName: string;
  requestedGuests: number;
}

export interface AiAssistantResponse {
  reply: string;
  suggestion?: AiSuggestion;
  recommendation?: AiRecommendationSummary;
  whatsappUrl?: string;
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
    const filteredMenus = (data.menus || []).filter(
      (m) => (m.id as string) !== 'coquetel'
    );
    if (filteredMenus.length === 0) {
      throw new Error('Invalid bootstrap payload');
    }
    return {
      menus: filteredMenus,
      locations: data.locations?.length ? data.locations : LOCATIONS,
      blockedDates: data.blockedDates ?? INITIAL_OCCUPIED_DATES,
    };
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
      getMenuById(currentState.menuId);
    const guestsMatch = lower.match(/(\d{2,3})/);
    const guests = guestsMatch ? Number(guestsMatch[1]) : currentState.guests;
    const matchedLoc =
      LOCATIONS.find((l) => lower.includes(l.name.toLowerCase())) ??
      getLocationById(currentState.locationId);

    const nextState: SimulationState = {
      ...currentState,
      menuId: matchedMenu.id,
      guests,
      locationId: matchedLoc.id,
    };

    return {
      reply: `Ótima escolha! O cardápio ${matchedMenu.name} (${matchedMenu.durationHours}h de serviço, mínimo ${matchedMenu.minGuests} pessoas) para ${guests} convidados em ${matchedLoc.name} já inclui louça, toalha, reposição e desmontagem. Clique abaixo para enviar direto no nosso WhatsApp!`,
      suggestion: {
        menuId: matchedMenu.id,
        guests,
        locationId: matchedLoc.id,
      },
      recommendation: {
        menuId: matchedMenu.id,
        menuName: matchedMenu.name,
        minGuests: matchedMenu.minGuests,
        durationHours: matchedMenu.durationHours,
        locationId: matchedLoc.id,
        locationName: matchedLoc.name,
        requestedGuests: guests,
      },
      whatsappUrl: buildOrderWhatsAppUrl(nextState, matchedMenu, matchedLoc),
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
      throw new Error(errBody.error || `Erro ao registrar pedido (HTTP ${res.status})`);
    }
    return (await res.json()) as ReservationResult;
  } catch (err) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      const code = `ENC-${payload.date.replace(/-/g, '').slice(2)}-LOC`;
      const menu = getMenuById(payload.menuId);
      const loc = getLocationById(payload.locationId);
      const text = `Olá! Tenho interesse no cardápio ${menu.name} (${menu.durationHours}h) — Protocolo ${code}: ${payload.guests} convidados em ${loc.name} (${payload.date}).`;
      return {
        protocolCode: code,
        whatsappUrl: `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`,
      };
    }
    throw err;
  }
}
