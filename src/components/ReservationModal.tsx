import { FormEvent, useEffect, useState } from 'react';
import {
  BRAND_CONFIG,
  QuoteBreakdown,
  SimulationState,
  formatBRL,
  formatFullDate,
} from '../data/encanto';
import { createReservation } from '../services/api';

interface ReservationModalProps {
  isOpen: boolean;
  state: SimulationState;
  quote: QuoteBreakdown;
  blockedDates: Set<string>;
  onClose: () => void;
  onPrintPdf: () => void;
  onReservationSuccess: (bookedDate: string) => void;
}

interface ReservationFormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
}

const INITIAL_FORM: ReservationFormData = {
  name: '',
  phone: '',
  email: '',
  address: '',
  notes: '',
};

export function ReservationModal({
  isOpen,
  state,
  quote,
  blockedDates,
  onClose,
  onPrintPdf,
  onReservationSuccess,
}: ReservationModalProps) {
  const [form, setForm] = useState<ReservationFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ReservationFormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    protocolCode: string;
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const occupied = blockedDates.has(state.date);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof ReservationFormData, string>> = {};
    if (!form.name.trim()) nextErrors.name = 'Informe seu nome.';
    if (!form.phone.trim()) nextErrors.phone = 'Informe seu WhatsApp ou telefone.';
    if (!form.address.trim()) nextErrors.address = 'Informe o endereço do evento.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    try {
      const result = await createReservation({
        menuId: state.menuId,
        guests: state.guests,
        date: state.date,
        locationId: state.locationId,
        eventType: state.eventType,
        customerName: form.name.trim(),
        customerPhone: form.phone.trim(),
        customerEmail: form.email.trim() || undefined,
        eventAddress: form.address.trim(),
        notes: form.notes.trim() || undefined,
      });

      setConfirmation({
        protocolCode: result.protocolCode,
        whatsappUrl: result.whatsappUrl,
      });
      onReservationSuccess(state.date);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Erro ao registrar reserva.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setConfirmation(null);
    setSubmitError(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header-band">
          <div>
            <p className="eyebrow eyebrow--light">PEDIDO DE RESERVA</p>
            <h3
              id="reservation-modal-title"
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: '34px',
                color: 'var(--marfim)',
                lineHeight: 1.05,
                marginTop: '4px',
              }}
            >
              {confirmation ? 'Pedido registrado' : 'Confirmar dados do evento'}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Fechar janela"
            onClick={handleClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="reservation-summary-strip">
            <div className="reservation-summary-strip__top">
              <strong>
                {quote.menu.name} · {quote.requestedGuests} convidados
              </strong>
              <span className="reservation-summary-strip__total">{formatBRL(quote.total)}</span>
            </div>
            <span>
              {formatFullDate(state.date)} · {quote.location.name}
              {state.eventType ? ` · ${state.eventType}` : ''}
            </span>
            <span className="sim-helper">
              Sinal de {BRAND_CONFIG.depositPercent}% ({formatBRL(quote.depositAmount)}) para
              garantir a data · orçamento válido por {BRAND_CONFIG.quoteValidityDays} dias.
            </span>
          </div>

          {occupied && !confirmation && (
            <p className="form-error">
              Atenção: a data selecionada consta como ocupada no calendário. Você ainda pode enviar
              para verificar encaixe ou escolher outro dia no simulador.
            </p>
          )}

          {confirmation ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '16px', lineHeight: 1.6 }}>
                Protocolo <strong>{confirmation.protocolCode}</strong> salvo no sistema. Confirmamos
                a disponibilidade da data em até 24h e enviamos o contrato e o Pix do sinal pelo
                contato informado.
              </p>

              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-full"
              >
                Enviar resumo no WhatsApp agora
              </a>

              <button type="button" className="btn btn-secondary btn-full" onClick={onPrintPdf}>
                Baixar orçamento em PDF
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} noValidate>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="res-name">Nome completo *</label>
                  <input
                    id="res-name"
                    type="text"
                    className="form-input"
                    placeholder="Seu nome"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="res-phone">WhatsApp / Telefone *</label>
                  <input
                    id="res-phone"
                    type="tel"
                    className="form-input"
                    placeholder="(98) 92008-7781"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="res-email">E-mail (opcional)</label>
                  <input
                    id="res-email"
                    type="email"
                    className="form-input"
                    placeholder="voce@exemplo.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="res-address">Endereço do evento *</label>
                  <input
                    id="res-address"
                    type="text"
                    className="form-input"
                    placeholder="Rua, bairro, referência"
                    value={form.address}
                    onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="res-notes">Observações, trocas ou restrições (opcional)</label>
                  <textarea
                    id="res-notes"
                    className="form-textarea"
                    placeholder="Ex.: horário de início, bebidas/sobremesa a combinar, ou restrições alimentares."
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  />
                </div>
              </div>

              {submitError && (
                <p className="form-error" style={{ marginTop: '12px' }}>
                  {submitError}
                </p>
              )}

              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
                  {submitting ? 'Registrando pedido...' : 'Enviar pedido de reserva'}
                </button>
                <p className="sim-helper" style={{ textAlign: 'center' }}>
                  Sem cobrança imediata. O sinal só é pago após confirmação da data.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
