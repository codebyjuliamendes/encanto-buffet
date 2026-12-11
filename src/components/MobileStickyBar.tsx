import { QuoteBreakdown, formatBRL } from '../data/encanto';

interface MobileStickyBarProps {
  quote: QuoteBreakdown;
  onReserve: () => void;
}

export function MobileStickyBar({ quote, onReserve }: MobileStickyBarProps) {
  return (
    <div className="mobile-sticky-bar" data-node-id="20:214" aria-label="Resumo rápido">
      <div>
        <p className="mobile-sticky-bar__eyebrow">TOTAL ESTIMADO</p>
        <p className="mobile-sticky-bar__total">{formatBRL(quote.total)}</p>
      </div>
      <button type="button" className="btn btn-primary" onClick={onReserve}>
        Reservar
      </button>
    </div>
  );
}
