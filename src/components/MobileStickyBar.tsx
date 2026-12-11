import {
  LocationOption,
  MenuPackage,
  SimulationState,
  buildOrderWhatsAppUrl,
} from '../data/encanto';

interface MobileStickyBarProps {
  menu: MenuPackage;
  location: LocationOption;
  state: SimulationState;
  onOpenAiAssistant: () => void;
}

export function MobileStickyBar({
  menu,
  location,
  state,
  onOpenAiAssistant,
}: MobileStickyBarProps) {
  const whatsappUrl = buildOrderWhatsAppUrl(state, menu, location);

  return (
    <div className="mobile-sticky-bar" aria-label="Atalho do pedido">
      <div className="mobile-sticky-bar__info">
        <p className="mobile-sticky-bar__eyebrow">SEU PEDIDO</p>
        <p className="mobile-sticky-bar__summary">
          {menu.name} · {state.guests} pax
        </p>
      </div>

      <div className="mobile-sticky-bar__actions">
        <button
          type="button"
          className="mobile-sticky-ai-btn"
          aria-label="Abrir assistente com IA"
          onClick={onOpenAiAssistant}
        >
          <span aria-hidden="true">✦</span> IA
        </button>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary mobile-sticky-reserve-btn"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
