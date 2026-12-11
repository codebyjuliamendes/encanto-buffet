import {
  BRAND_CONFIG,
  EVENT_TYPES,
  EventType,
  LocationOption,
  MenuId,
  MenuPackage,
  QuoteBreakdown,
  SimulationState,
  formatBRL,
  formatDayMonth,
} from '../data/encanto';
import { DatePickerField } from './DatePickerField';
import { LocationPickerField } from './LocationPickerField';

interface SimulatorSectionProps {
  menus: MenuPackage[];
  locations: LocationOption[];
  blockedDates: Set<string>;
  state: SimulationState;
  quote: QuoteBreakdown;
  calendarOpenTrigger: number;
  onChangeMenu: (menuId: MenuId) => void;
  onChangeGuests: (guests: number) => void;
  onChangeDate: (date: string) => void;
  onChangeLocation: (locationId: string) => void;
  onToggleEventType: (eventType: EventType) => void;
  onReserve: () => void;
  onPrintPdf: () => void;
  onOpenAiAssistant: () => void;
}

export function SimulatorSection({
  menus,
  locations,
  blockedDates,
  state,
  quote,
  calendarOpenTrigger,
  onChangeMenu,
  onChangeGuests,
  onChangeDate,
  onChangeLocation,
  onToggleEventType,
  onReserve,
  onPrintPdf,
  onOpenAiAssistant,
}: SimulatorSectionProps) {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    `Olá! Simulei no site o cardápio ${quote.menu.name} (${quote.menu.durationHours}h) para ${quote.requestedGuests} convidados em ${quote.location.name} (${formatDayMonth(state.date)}), total estimado ${formatBRL(quote.total)}.`
  )}`;

  const handleGuestInput = (raw: string) => {
    const parsed = parseInt(raw.replace(/\D/g, ''), 10);
    if (Number.isNaN(parsed)) {
      onChangeGuests(1);
      return;
    }
    onChangeGuests(Math.min(1000, Math.max(1, parsed)));
  };

  return (
    <section id="simulador" className="simulator-section" data-node-id="18:80">
      <div className="section-inner simulator-inner">
        <div className="simulator-header-row">
          <div className="section-header" data-node-id="18:81">
            <p className="eyebrow">SIMULADOR</p>
            <h2 className="section-title">Monte e veja o total agora.</h2>
            <p className="section-subtitle">
              Mude qualquer campo e o valor atualiza na hora. Nada é enviado até você clicar em
              reservar.
            </p>
          </div>

          <button type="button" className="ai-inline-trigger" onClick={onOpenAiAssistant}>
            <span aria-hidden="true">✦</span>
            <span>Descreva seu evento para a IA calcular</span>
          </button>
        </div>

        <div className="simulator-columns" data-node-id="18:85">
          <div className="simulator-form" data-node-id="18:86">
            {/* 1. Cardápio */}
            <div className="sim-group" data-node-id="18:101">
              <span className="sim-label">
                <span className="sim-label__num">01</span> Cardápio
              </span>
              <div className="chips-wrap" role="radiogroup" aria-label="Escolha o cardápio">
                {menus.map((menu) => {
                  const selected = state.menuId === menu.id;
                  return (
                    <button
                      key={menu.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`chip ${selected ? 'is-selected' : ''}`}
                      onClick={() => onChangeMenu(menu.id)}
                    >
                      {menu.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Convidados */}
            <div className="sim-group" data-node-id="18:111">
              <label htmlFor="guest-count-input" className="sim-label">
                <span className="sim-label__num">02</span> Convidados
              </label>
              <div className="guest-counter" data-node-id="18:102">
                <button
                  type="button"
                  className="guest-counter__btn"
                  aria-label="Diminuir convidados"
                  onClick={() => onChangeGuests(Math.max(1, state.guests - 5))}
                >
                  −
                </button>
                <div className="guest-counter__value-wrap">
                  <input
                    id="guest-count-input"
                    type="number"
                    min={1}
                    max={1000}
                    value={state.guests}
                    onChange={(e) => handleGuestInput(e.target.value)}
                    className="guest-counter__input"
                    aria-label="Número de convidados"
                  />
                  <span className="guest-counter__suffix">&nbsp;convidados</span>
                </div>
                <button
                  type="button"
                  className="guest-counter__btn"
                  aria-label="Aumentar convidados"
                  onClick={() => onChangeGuests(Math.min(1000, state.guests + 5))}
                >
                  +
                </button>
              </div>
              <p className="sim-helper">
                Mínimo do {quote.menu.name}: {quote.menu.minGuests} pessoas ({quote.menu.durationHours}h
                de serviço). Abaixo disso, cobramos o mínimo
                {quote.isBelowMinimum
                  ? ` (${quote.billableGuests} × ${formatBRL(quote.menu.pricePerPerson)}).`
                  : '.'}
              </p>
            </div>

            {/* 3. Data do evento */}
            <div className="sim-group" data-node-id="18:121">
              <span className="sim-label">
                <span className="sim-label__num">03</span> Data do evento
              </span>
              <DatePickerField
                value={state.date}
                blockedDates={blockedDates}
                onChange={onChangeDate}
                openTrigger={calendarOpenTrigger}
              />
              <p className="sim-helper">
                Datas ocupadas aparecem riscadas no calendário. Sem surpresa depois.
              </p>
            </div>

            {/* 4. Local */}
            <div className="sim-group" data-node-id="18:127">
              <label htmlFor="location-select" className="sim-label">
                <span className="sim-label__num">04</span> Local
              </label>
              <LocationPickerField
                value={state.locationId}
                locations={locations}
                onChange={onChangeLocation}
              />
              <p className="sim-helper">
                {quote.displacementFee === 0
                  ? 'São Luís não paga deslocamento.'
                  : `Deslocamento: ${formatBRL(quote.displacementFee)}. São Luís não paga deslocamento.`}
              </p>
            </div>

            {/* 5. Tipo de evento */}
            <div className="sim-group" data-node-id="18:138">
              <span className="sim-label">
                <span className="sim-label__num">05</span> Tipo de evento (opcional)
              </span>
              <div className="chips-wrap">
                {EVENT_TYPES.map((type) => {
                  const selected = state.eventType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      className={`chip ${selected ? 'is-selected' : ''}`}
                      onClick={() => onToggleEventType(type)}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile breakdown card (20:207) */}
            <div className="mobile-breakdown-card" data-node-id="20:207">
              <div className="mobile-breakdown-card__row">
                <span>
                  {quote.menu.name} · {quote.billableGuests} × {formatBRL(quote.menu.pricePerPerson)}
                </span>
                <strong>{formatBRL(quote.menuSubtotal)}</strong>
              </div>
              <div className="mobile-breakdown-card__row">
                <span>Deslocamento · {quote.location.name}</span>
                <strong>
                  {quote.displacementFee === 0 ? 'incluso' : formatBRL(quote.displacementFee)}
                </strong>
              </div>
              <div className="mobile-breakdown-card__row">
                <span>Louça, toalha, reposição, desmontagem</span>
                <strong>incluso</strong>
              </div>
              <div className="mobile-breakdown-card__actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-full"
                  style={{ padding: '12px 18px', fontSize: '14px' }}
                >
                  Enviar orçamento no WhatsApp
                </a>
                <button type="button" className="mobile-pdf-link" onClick={onPrintPdf}>
                  Baixar orçamento em PDF
                </button>
              </div>
            </div>
          </div>

          {/* Desktop sticky summary card (18:139) */}
          <aside className="summary-card" data-node-id="18:139" aria-label="Resumo do orçamento">
            <p className="eyebrow eyebrow--light">SEU ORÇAMENTO</p>

            <div className="summary-line">
              <span className="summary-line__label">
                {quote.menu.name} ({quote.menu.durationHours}h) · {quote.billableGuests} ×{' '}
                {formatBRL(quote.menu.pricePerPerson)}
              </span>
              <span className="summary-line__value">{formatBRL(quote.menuSubtotal)}</span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Deslocamento · {quote.location.name}</span>
              <span className="summary-line__value">
                {quote.displacementFee === 0 ? 'R$ 0' : formatBRL(quote.displacementFee)}
              </span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Louça, toalha, reposição, desmontagem</span>
              <span className="summary-line__value">incluso</span>
            </div>

            <div className="summary-divider" />

            <div className="summary-total-block">
              <p className="eyebrow eyebrow--light">TOTAL ESTIMADO</p>
              <p className="summary-total-value">{formatBRL(quote.total)}</p>
              <p className="summary-per-guest">
                {formatBRL(quote.perGuest, 2)} por convidado, tudo incluso
              </p>
            </div>

            <div className="summary-divider" />

            <p className="summary-terms">
              Sinal de {BRAND_CONFIG.depositPercent}% ({formatBRL(quote.depositAmount)}) garante a
              data. Restante até {BRAND_CONFIG.balanceDaysBefore} dias antes do evento. Pix ou
              cartão.
            </p>

            <button type="button" className="btn btn-primary btn-full" onClick={onReserve}>
              Reservar {formatDayMonth(state.date)}
            </button>

            <button type="button" className="btn btn-light btn-full" onClick={onPrintPdf}>
              Baixar orçamento em PDF
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-full"
            >
              Enviar orçamento no WhatsApp
            </a>

            <p className="summary-whatsapp">WhatsApp {BRAND_CONFIG.whatsappDisplay}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
