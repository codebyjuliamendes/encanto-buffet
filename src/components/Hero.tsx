import heroRealImg from '../assets/fotos/sucos.jpg';
import {
  BRAND_CONFIG,
  LocationOption,
  MenuPackage,
  SimulationState,
  buildOrderWhatsAppUrl,
} from '../data/encanto';

interface HeroProps {
  menu: MenuPackage;
  location: LocationOption;
  state: SimulationState;
  onConfigureClick: () => void;
  onMenusClick: () => void;
}

export function Hero({
  menu,
  location,
  state,
  onConfigureClick,
  onMenusClick,
}: HeroProps) {
  const heroPhoto = BRAND_CONFIG.heroImageUrl || heroRealImg;
  const whatsappHref = buildOrderWhatsAppUrl(state, menu, location);

  return (
    <>
      <section id="topo" className="hero-section">
        <div className="section-inner hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--light">
              BUFFET EM SÃO LUÍS · DO COFFEE BREAK AO JANTAR
            </p>

            <h1 className="hero-title">Seu evento à mesa, sem complicação.</h1>

            <p className="hero-lead">
              Escolha o cardápio, informe convidados e data. Em segundos o seu pedido já vai pronto
              para o nosso WhatsApp com tudo organizado.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={onMenusClick}>
                Escolher cardápio
              </button>
              <button type="button" className="btn btn-light" onClick={onConfigureClick}>
                Montar pedido
              </button>
            </div>

            <div className="hero-guarantees">
              <span>— Louça sempre inclusa</span>
              <span>— Retorno rápido no WhatsApp</span>
              <span>— Orçamento válido por {BRAND_CONFIG.quoteValidityDays} dias</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual__frame">
              <img
                src={heroPhoto}
                alt="Suqueiras de cristal com suco natural e água saborizada em evento real do Encanto Buffet"
                className="hero-visual__img"
              />
              <span className="hero-photo-badge">Foto real · Eventos Encanto</span>
              <div className="hero-visual__scrim" aria-hidden="true" />
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="hero-mini-summary"
              aria-label="Enviar pedido selecionado no WhatsApp"
            >
              <span className="hero-mini-summary__eyebrow">SEU PEDIDO ATUAL</span>
              <span className="hero-mini-summary__title">
                {menu.name} · {menu.durationHours}h
              </span>
              <span className="hero-mini-summary__meta">
                {state.guests} convidados · {location.name}
              </span>
              <span className="hero-mini-summary__cta">Tenho interesse · Enviar no WhatsApp →</span>
            </a>
          </div>
        </div>
      </section>

      <div className="trust-ribbon" aria-label="Diferenciais do serviço">
        <div className="section-inner trust-ribbon__inner">
          <span>Louça sempre inclusa</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>5 cardápios sob medida</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>São Luís e região</span>
          <span className="trust-ribbon__dot" aria-hidden="true">
            ·
          </span>
          <span>Atendimento direto no WhatsApp</span>
        </div>
      </div>
    </>
  );
}
