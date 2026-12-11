import heroMesaImg from '../assets/hero-mesa.jpg';
import { BRAND_CONFIG, QuoteBreakdown, formatBRL } from '../data/encanto';

interface HeroProps {
  quote: QuoteBreakdown;
  onSimulateClick: () => void;
  onMenusClick: () => void;
}

export function Hero({ quote, onSimulateClick, onMenusClick }: HeroProps) {
  const heroPhoto = BRAND_CONFIG.heroImageUrl || heroMesaImg;

  return (
    <>
      <section id="topo" className="hero-section" data-node-id="17:18">
        <div className="section-inner hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--light hero-eyebrow-desktop" data-node-id="17:20">
              BUFFET EM SÃO LUÍS · DO COFFEE BREAK AO JANTAR
            </p>
            <p className="eyebrow eyebrow--light hero-eyebrow-mobile" data-node-id="20:122">
              BUFFET EM SÃO LUÍS
            </p>

            <h1 className="hero-title" data-node-id="17:21">
              Seu buffet com o preço na tela.{' '}
              <span
                className="hero-lead--desktop"
                style={{
                  display: 'inline',
                  color: 'inherit',
                  fontSize: 'inherit',
                  lineHeight: 'inherit',
                }}
              >
                Sem esperar resposta.
              </span>
            </h1>

            <p className="hero-lead hero-lead--desktop" data-node-id="17:22">
              Escolha o cardápio, informe convidados e data. O valor sai na hora e você envia o
              pedido quando quiser — sem ligação, sem “chama no direct”.
            </p>
            <p className="hero-lead hero-lead--mobile" data-node-id="20:124">
              Escolha o cardápio, informe convidados e data. O valor sai na hora.
            </p>

            <div className="hero-actions" data-node-id="17:23">
              <button type="button" className="btn btn-primary" onClick={onSimulateClick}>
                Simular orçamento
              </button>
              <button type="button" className="btn btn-light" onClick={onMenusClick}>
                Ver cardápios
              </button>
            </div>

            <div className="hero-guarantees hero-guarantees--desktop" data-node-id="17:28">
              <span>— Louça sempre inclusa</span>
              <span>— Data confirmada em até 24h</span>
              <span>— Orçamento válido por {BRAND_CONFIG.quoteValidityDays} dias</span>
            </div>
            <p className="hero-guarantees--mobile" data-node-id="20:129">
              — Louça inclusa · confirmação em até 24h
            </p>
          </div>

          <div className="hero-visual" data-node-id="17:32">
            <div className="hero-visual__frame">
              <img
                src={heroPhoto}
                alt="Mesa posta do Encanto Buffet com louças e toalha de linho"
                className="hero-visual__img"
              />
              <div className="hero-visual__scrim" aria-hidden="true" />
            </div>

            <button
              type="button"
              className="hero-mini-summary"
              data-node-id="17:34"
              onClick={onSimulateClick}
              aria-label="Ir para o simulador de orçamento"
            >
              <span className="hero-mini-summary__eyebrow">ESTIMATIVA EM TEMPO REAL</span>
              <span className="hero-mini-summary__price">{formatBRL(quote.total)}</span>
              <span className="hero-mini-summary__meta">
                {quote.menu.name} · {quote.requestedGuests} convidados · {quote.location.name}
              </span>
              <span className="hero-mini-summary__cta">Ajustar no simulador →</span>
            </button>
          </div>
        </div>
      </section>

      <div className="trust-ribbon" aria-label="Diferenciais do serviço">
        <div className="section-inner trust-ribbon__inner">
          <span>Louça sempre inclusa</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>6 cardápios com preço aberto</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>Atendimento em São Luís e região</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>Cálculo instantâneo com IA</span>
        </div>
      </div>
    </>
  );
}
