import { BRAND_CONFIG } from '../data/encanto';
import { BrandLogo } from './BrandLogo';

interface FinalCtaProps {
  onConfigureClick: () => void;
}

export function FinalCtaAndFooter({ onConfigureClick }: FinalCtaProps) {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappDigits}?text=${encodeURIComponent(
    'Olá! Vi o site do Encanto Buffet e gostaria de consultar datas e valores para o meu evento.'
  )}`;

  return (
    <>
      <section className="final-cta-section">
        <div className="section-inner final-cta-inner">
          <div className="final-cta__ornament" aria-hidden="true">
            <span />
            <em>✦</em>
            <span />
          </div>
          <h2 className="final-cta__title">Sua data pode estar livre agora.</h2>
          <p className="final-cta__subtitle">
            Leva 2 minutos para montar seu pedido e receber o retorno direto no nosso WhatsApp.
          </p>
          <div className="final-cta__actions">
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              Chamar no WhatsApp
            </a>
            <button type="button" className="btn btn-light" onClick={onConfigureClick}>
              Montar meu pedido
            </button>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-inner footer-inner">
          <a href="#topo" aria-label="Voltar ao topo">
            <BrandLogo variant="footer" />
          </a>

          <p className="footer-meta">
            {BRAND_CONFIG.cityRegion} ·{' '}
            <a href={BRAND_CONFIG.instagramUrl} target="_blank" rel="noreferrer">
              {BRAND_CONFIG.instagram}
            </a>{' '}
            ·{' '}
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp {BRAND_CONFIG.whatsappDisplay}
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
