import logoOrnamentSvg from '../assets/logo-ornament.svg';
import { BRAND_CONFIG } from '../data/encanto';

interface BrandLogoProps {
  variant?: 'nav' | 'footer' | 'modal';
}

export function BrandLogo({ variant = 'nav' }: BrandLogoProps) {
  return (
    <span className={`brand-lockup brand-lockup--${variant}`}>
      <span className="brand-badge" aria-hidden="true">
        <img
          src={logoOrnamentSvg}
          alt=""
          width={1080}
          height={1080}
          className="brand-badge__ring"
        />
        <span className="brand-badge__monogram">e</span>
      </span>
      <span className="brand-logo">
        <span className="brand-logo__word">{BRAND_CONFIG.name}</span>
        <span className="brand-logo__sub">{BRAND_CONFIG.subtitle}</span>
      </span>
    </span>
  );
}
