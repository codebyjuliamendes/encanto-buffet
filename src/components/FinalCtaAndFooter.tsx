import { BRAND_CONFIG } from '../data/encanto';
import { BrandLogo } from './BrandLogo';

interface FinalCtaProps {
  onSimulateClick: () => void;
}

export function FinalCtaAndFooter({ onSimulateClick }: FinalCtaProps) {
  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappDigits}`;

  return (
    <>
      <section className="final-cta-section" data-node-id="18:217">
        <div className="section-inner final-cta-inner">
          <h2 className="final-cta__title">Sua data pode estar livre agora.</h2>
          <p className="final-cta__subtitle">
            Leva 2 minutos. Você só fala com a gente se quiser.
          </p>
          <button type="button" className="btn btn-primary" onClick={onSimulateClick}>
            Simular orçamento
          </button>
        </div>
      </section>

      <footer className="site-footer" data-node-id="18:222">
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
