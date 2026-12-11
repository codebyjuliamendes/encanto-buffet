import {
  BRAND_CONFIG,
  QuoteBreakdown,
  SimulationState,
  formatBRL,
  formatFullDate,
} from '../data/encanto';

interface PrintableQuoteProps {
  state: SimulationState;
  quote: QuoteBreakdown;
}

export function PrintableQuote({ state, quote }: PrintableQuoteProps) {
  return (
    <aside className="printable-quote" aria-hidden="true">
      <div className="print-header">
        <p className="print-header__word">{BRAND_CONFIG.name}</p>
        <p className="print-header__sub">{BRAND_CONFIG.subtitle}</p>
      </div>

      <div className="print-title-block">
        <h2 className="print-title">{quote.menu.name}</h2>
        <p className="print-tag">
          {quote.menu.tag} · {quote.menu.durationHours} HORAS DE SERVIÇO
        </p>
      </div>

      <div className="print-grid">
        {quote.menu.sections.map((section) => (
          <div key={section.title}>
            <h3 className="print-cat-title">{section.title}</h3>
            <ul className="print-cat-items">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="print-summary">
        <div className="print-summary-row">
          <span>Data do evento</span>
          <strong>{formatFullDate(state.date)}</strong>
        </div>
        <div className="print-summary-row">
          <span>Local</span>
          <strong>{quote.location.name}</strong>
        </div>
        {state.eventType && (
          <div className="print-summary-row">
            <span>Tipo de evento</span>
            <strong>{state.eventType}</strong>
          </div>
        )}
        <div className="print-summary-row">
          <span>
            {quote.menu.name} · {quote.billableGuests} × {formatBRL(quote.menu.pricePerPerson)}
          </span>
          <strong>{formatBRL(quote.menuSubtotal)}</strong>
        </div>
        <div className="print-summary-row">
          <span>Deslocamento · {quote.location.name}</span>
          <strong>
            {quote.displacementFee === 0 ? 'incluso' : formatBRL(quote.displacementFee)}
          </strong>
        </div>
        <div className="print-summary-row">
          <span>Louça, toalha, descartáveis, reposição e desmontagem</span>
          <strong>incluso</strong>
        </div>
        <div className="print-total-row">
          <span>TOTAL ESTIMADO ({formatBRL(quote.perGuest, 2)} / convidado)</span>
          <span className="print-total-value">{formatBRL(quote.total)}</span>
        </div>
      </div>

      <p className="print-terms">
        Sinal de {BRAND_CONFIG.depositPercent}% ({formatBRL(quote.depositAmount)}) garante a data;
        restante até {BRAND_CONFIG.balanceDaysBefore} dias antes do evento. Não inclui bebida
        alcoólica. Orçamento válido por {BRAND_CONFIG.quoteValidityDays} dias.{' '}
        {BRAND_CONFIG.cityRegion} · {BRAND_CONFIG.instagram} · WhatsApp{' '}
        {BRAND_CONFIG.whatsappDisplay}.
      </p>
    </aside>
  );
}
