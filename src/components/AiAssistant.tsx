import { FormEvent, useMemo, useRef, useState } from 'react';
import { BRAND_CONFIG, SimulationState, formatBRL } from '../data/encanto';
import {
  AiComputedQuote,
  AiSuggestion,
  askAiAssistant,
} from '../services/api';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestion?: AiSuggestion;
  computedQuote?: AiComputedQuote;
}

interface AiAssistantProps {
  isOpen: boolean;
  currentState: SimulationState;
  onOpenChange: (open: boolean) => void;
  onApplySuggestion: (suggestion: AiSuggestion) => void;
}

const QUICK_PROMPTS = [
  'Qual melhor opção para 50 pessoas em São Luís?',
  'Quanto fica feijoada para 35 pessoas em São Luís?',
  'Quais sábados estão livres em março de 2027?',
];

export function AiAssistant({
  isOpen,
  currentState,
  onOpenChange,
  onApplySuggestion,
}: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Olá! Sou a assistente do Encanto Buffet. Me diga o tipo de evento, quantidade de pessoas, cidade e data — eu calculo tudo e preencho o simulador para você.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const sessionId = useMemo(
    () =>
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `sess-${Date.now()}`,
    []
  );
  const endRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await askAiAssistant(
        trimmed,
        currentState,
        nextHistory.slice(-4).map((m) => ({ role: m.role, content: m.content })),
        sessionId
      );

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: response.reply,
          suggestion: response.suggestion,
          computedQuote: response.computedQuote,
        },
      ]);
      window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <>
      <button
        type="button"
        className="ai-fab"
        aria-label="Abrir assistente de orçamento com IA"
        aria-expanded={isOpen}
        onClick={() => onOpenChange(!isOpen)}
      >
        <span className="ai-fab__spark" aria-hidden="true">
          ✦
        </span>
        <span>IA · Calcular evento</span>
      </button>

      {isOpen && (
        <aside className="ai-drawer" role="dialog" aria-label="Assistente Encanto Buffet">
          <div className="ai-drawer__head">
            <div>
              <p className="eyebrow eyebrow--light">WORKERS AI · CÁLCULO INTELIGENTE</p>
              <h3 className="ai-drawer__title">Assistente Encanto</h3>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              aria-label="Fechar assistente"
              onClick={() => onOpenChange(false)}
            >
              ×
            </button>
          </div>

          <div className="ai-drawer__prompts">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="ai-prompt-chip"
                onClick={() => void sendMessage(prompt)}
                disabled={loading}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="ai-drawer__messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`ai-msg ai-msg--${msg.role}`}>
                <p>{msg.content}</p>
                {msg.computedQuote && msg.suggestion && (
                  <div className="ai-quote-card">
                    <div className="ai-quote-card__top">
                      <span>
                        {msg.computedQuote.menuName} · {msg.computedQuote.requestedGuests} pessoas
                      </span>
                      <strong>{formatBRL(msg.computedQuote.total)}</strong>
                    </div>
                    <p className="ai-quote-card__meta">
                      {msg.computedQuote.locationName} · {msg.computedQuote.durationHours}h · sinal{' '}
                      {formatBRL(msg.computedQuote.depositAmount)}
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-full ai-quote-card__btn"
                      onClick={() => {
                        onApplySuggestion(msg.suggestion!);
                        onOpenChange(false);
                      }}
                    >
                      Aplicar no simulador
                    </button>
                    <a
                      href={`https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(
                        `Olá! Calculei com a IA do site:\n• Cardápio: ${msg.computedQuote.menuName} (${msg.computedQuote.durationHours}h)\n• Convidados: ${msg.computedQuote.requestedGuests}\n• Local: ${msg.computedQuote.locationName}\n• Total estimado: ${formatBRL(msg.computedQuote.total)} (sinal 30%: ${formatBRL(msg.computedQuote.depositAmount)})`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-full ai-quote-card__btn"
                    >
                      Chamar no WhatsApp com esse cálculo
                    </a>
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="ai-msg ai-msg--assistant ai-msg--loading">
                Calculando opções e consultando agenda...
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form className="ai-drawer__form" onSubmit={handleSubmit}>
            <input
              type="text"
              className="ai-drawer__input"
              placeholder="Ex.: Jantar para 80 pessoas em São Luís..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />
            <button type="submit" className="btn btn-primary ai-drawer__send" disabled={loading}>
              Enviar
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
