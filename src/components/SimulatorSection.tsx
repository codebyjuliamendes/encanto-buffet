import {
  BRAND_CONFIG,
  EVENT_TYPES,
  EventType,
  LocationOption,
  MenuId,
  MenuPackage,
  SimulationState,
  buildOrderWhatsAppUrl,
  formatDayMonth,
} from '../data/encanto';
import { DatePickerField } from './DatePickerField';
import { LocationPickerField } from './LocationPickerField';

interface SimulatorSectionProps {
  menus: MenuPackage[];
  locations: LocationOption[];
  selectedMenu: MenuPackage;
  selectedLocation: LocationOption;
  blockedDates: Set<string>;
  state: SimulationState;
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
  selectedMenu,
  selectedLocation,
  blockedDates,
  state,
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
  const whatsappUrl = buildOrderWhatsAppUrl(state, selectedMenu, selectedLocation);
  const isCoffeeBreak = selectedMenu.id === 'coffee-break';

  const handleGuestInput = (raw: string) => {
    const parsed = parseInt(raw.replace(/\D/g, ''), 10);
    if (Number.isNaN(parsed)) {
      onChangeGuests(1);
      return;
    }
    onChangeGuests(Math.min(1000, Math.max(1, parsed)));
  };

  return (
    <section id="simulador" className="simulator-section">
      <div className="section-inner simulator-inner">
        <div className="simulator-header-row">
          <div className="section-header">
            <p className="eyebrow">MONTE SEU PEDIDO</p>
            <h2 className="section-title">Personalize e envie no WhatsApp.</h2>
            <p className="section-subtitle">
              Selecione o cardápio, convidados, data e cidade. Ao clicar, enviamos seu pedido pronto
              para passarmos os valores na hora.
            </p>
          </div>

          <button type="button" className="ai-inline-trigger" onClick={onOpenAiAssistant}>
            <span aria-hidden="true">✦</span>
            <span>Descreva seu evento para a IA ajudar</span>
          </button>
        </div>

        <div className="simulator-columns">
          <div className="simulator-form">
            {/* 01 Cardápio */}
            <div className="sim-group">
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

            {/* 02 Convidados */}
            <div className="sim-group">
              <label htmlFor="guest-count-input" className="sim-label">
                <span className="sim-label__num">02</span> Convidados
              </label>
              <div className="guest-counter">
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
                  <span className="guest-counter__suffix">convidados</span>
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
                Mínimo do {selectedMenu.name}: {selectedMenu.minGuests} pessoas (
                {selectedMenu.durationHours}h de serviço).
              </p>
            </div>

            {/* 03 Data do evento */}
            <div className="sim-group">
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

            {/* 04 Local */}
            <div className="sim-group">
              <label htmlFor="location-select" className="sim-label">
                <span className="sim-label__num">04</span> Local
              </label>
              <LocationPickerField
                value={state.locationId}
                locations={locations}
                onChange={onChangeLocation}
              />
              <p className="sim-helper">
                {selectedLocation.fee === 0
                  ? 'São Luís tem deslocamento incluso.'
                  : 'Deslocamento fora de São Luís a combinar no atendimento.'}
              </p>
            </div>

            {/* 05 Tipo de evento */}
            <div className="sim-group">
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

            {/* Mobile breakdown card */}
            <div className="mobile-breakdown-card">
              <div className="mobile-breakdown-card__row">
                <span>
                  {selectedMenu.name} ({selectedMenu.durationHours}h)
                </span>
                <strong>{state.guests} convidados</strong>
              </div>
              <div className="mobile-breakdown-card__row">
                <span>Local · {selectedLocation.name}</span>
                <strong>{selectedLocation.fee === 0 ? 'incluso' : 'a combinar'}</strong>
              </div>
              <div className="mobile-breakdown-card__row">
                <span>Louça, toalha, reposição, desmontagem</span>
                <strong>incluso</strong>
              </div>
              <div className="mobile-breakdown-card__row">
                <span>Bebidas e sobremesas</span>
                <strong>{isCoffeeBreak ? 'inclusas' : 'a combinar'}</strong>
              </div>
              <div className="mobile-breakdown-card__actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-full"
                >
                  Tenho interesse · Enviar no WhatsApp
                </a>
                <button type="button" className="btn btn-secondary btn-full" onClick={onReserve}>
                  Pré-reservar data ({formatDayMonth(state.date)})
                </button>
                <button type="button" className="mobile-pdf-link" onClick={onPrintPdf}>
                  Baixar resumo em PDF
                </button>
              </div>
            </div>
          </div>

          {/* Desktop sticky summary card */}
          <aside className="summary-card" aria-label="Resumo do pedido">
            <p className="eyebrow eyebrow--light">SEU PEDIDO</p>
            <h3 className="summary-selected-title">{selectedMenu.name}</h3>

            <div className="summary-line">
              <span className="summary-line__label">Duração do serviço</span>
              <span className="summary-line__value">{selectedMenu.durationHours} horas</span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Convidados</span>
              <span className="summary-line__value">
                {state.guests} pessoas (mín. {selectedMenu.minGuests})
              </span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Data escolhida</span>
              <span className="summary-line__value">{formatDayMonth(state.date)}</span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Local · {selectedLocation.name}</span>
              <span className="summary-line__value">
                {selectedLocation.fee === 0 ? 'incluso' : 'a combinar'}
              </span>
            </div>

            {state.eventType && (
              <div className="summary-line">
                <span className="summary-line__label">Tipo de evento</span>
                <span className="summary-line__value">{state.eventType}</span>
              </div>
            )}

            <div className="summary-divider" />

            <div className="summary-line">
              <span className="summary-line__label">Louça, toalha, reposição e desmontagem</span>
              <span className="summary-line__value">incluso</span>
            </div>

            <div className="summary-line">
              <span className="summary-line__label">Bebidas e sobremesas</span>
              <span className="summary-line__value">
                {isCoffeeBreak ? 'inclusas' : 'a combinar'}
              </span>
            </div>

            <div className="summary-divider" />

            <p className="summary-terms">
              Orçamento sob consulta direto pelo WhatsApp, com retorno rápido e validade de{' '}
              {BRAND_CONFIG.quoteValidityDays} dias.
            </p>

            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-full">
              Tenho interesse · Enviar no WhatsApp
            </a>

            <button type="button" className="btn btn-light btn-full" onClick={onReserve}>
              Pré-reservar {formatDayMonth(state.date)}
            </button>

            <button type="button" className="btn btn-whatsapp btn-full" onClick={onPrintPdf}>
              Baixar resumo em PDF
            </button>

            <p className="summary-whatsapp">WhatsApp {BRAND_CONFIG.whatsappDisplay}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
