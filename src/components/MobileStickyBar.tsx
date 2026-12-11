import { QuoteBreakdown, formatBRL } from '../data/encanto';

interface MobileStickyBarProps {
  quote: QuoteBreakdown;
  onReserve: () => void;
  onOpenAiAssistant: () => void;
}

export function MobileStickyBar({
  quote,
  onReserve,
  onOpenAiAssistant,
}: MobileStickyBarProps) {
  return (
    <div className="mobile-sticky-bar" data-node-id="20:214" aria-label="Resumo rápido">
      <div className="mobile-sticky-bar__info">
        <p className="mobile-sticky-bar__eyebrow">TOTAL ESTIMADO</p>
        <p className="mobile-sticky-bar__total">{formatBRL(quote.total)}</p>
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
        <button
          type="button"
          className="btn btn-primary mobile-sticky-reserve-btn"
          onClick={onReserve}
        >
          Reservar
        </button>
      </div>
    </div>
  );
}
