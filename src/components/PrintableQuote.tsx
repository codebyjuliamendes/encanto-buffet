import {
  BRAND_CONFIG,
  LocationOption,
  MenuPackage,
  SimulationState,
  formatFullDate,
} from '../data/encanto';

interface PrintableQuoteProps {
  state: SimulationState;
  menu: MenuPackage;
  location: LocationOption;
}

export function PrintableQuote({ state, menu, location }: PrintableQuoteProps) {
  return (
    <aside className="printable-quote" aria-hidden="true">
      <div className="print-header">
        <p className="print-header__word">{BRAND_CONFIG.name}</p>
        <p className="print-header__sub">{BRAND_CONFIG.subtitle}</p>
      </div>

      <div className="print-title-block">
        <h2 className="print-title">{menu.name}</h2>
        <p className="print-tag">
          {menu.tag} · {menu.durationHours} HORAS DE SERVIÇO
        </p>
      </div>

      <div className="print-grid">
        {menu.sections.map((section) => (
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
          <span>Convidados</span>
          <strong>
            {state.guests} pessoas (mínimo do cardápio: {menu.minGuests})
          </strong>
        </div>
        <div className="print-summary-row">
          <span>Local</span>
          <strong>
            {location.name} ({location.fee === 0 ? 'deslocamento incluso' : 'deslocamento a combinar'})
          </strong>
        </div>
        {state.eventType && (
          <div className="print-summary-row">
            <span>Tipo de evento</span>
            <strong>{state.eventType}</strong>
          </div>
        )}
        <div className="print-summary-row">
          <span>Louça, toalha, descartáveis, reposição e desmontagem</span>
          <strong>incluso</strong>
        </div>
        <div className="print-summary-row">
          <span>Bebidas e sobremesas</span>
          <strong>{menu.id === 'coffee-break' ? 'inclusas no pacote' : 'a combinar'}</strong>
        </div>
      </div>

      <p className="print-terms">
        Orçamento sob consulta pelo WhatsApp {BRAND_CONFIG.whatsappDisplay}. Não inclui bebida
        alcoólica. Válido por {BRAND_CONFIG.quoteValidityDays} dias após envio.{' '}
        {BRAND_CONFIG.cityRegion} · {BRAND_CONFIG.instagram}.
      </p>
    </aside>
  );
}
