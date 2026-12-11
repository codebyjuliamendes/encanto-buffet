import { useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onNavigateToSimulator: (openCalendar?: boolean) => void;
}

export function Navbar({ onNavigateToSimulator }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleNavClick = (sectionId: string, openCalendar = false) => {
    setDrawerOpen(false);
    if (sectionId === 'simulador' && openCalendar) {
      onNavigateToSimulator(true);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="site-header" data-node-id="17:4">
        <div className="section-inner nav-inner">
          <a href="#topo" data-node-id="17:13" aria-label="Encanto Buffet">
            <BrandLogo variant="nav" />
          </a>

          <div className="nav-right">
            <nav className="nav-links" aria-label="Navegação principal">
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('cardapios')}
              >
                Cardápios
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('simulador')}
              >
                Simular
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('simulador', true)}
              >
                Datas
              </button>
              <button
                type="button"
                className="nav-link"
                onClick={() => handleNavClick('duvidas')}
              >
                Dúvidas
              </button>
            </nav>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => handleNavClick('simulador')}
            >
              Fazer orçamento
            </button>
          </div>

          <button
            type="button"
            className="hamburger-btn"
            aria-label={drawerOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}>
          <div className="mobile-drawer__links">
            <button
              type="button"
              className="mobile-drawer__link"
              onClick={() => handleNavClick('cardapios')}
            >
              Cardápios
            </button>
            <button
              type="button"
              className="mobile-drawer__link"
              onClick={() => handleNavClick('simulador')}
            >
              Simular
            </button>
            <button
              type="button"
              className="mobile-drawer__link"
              onClick={() => handleNavClick('simulador', true)}
            >
              Datas
            </button>
            <button
              type="button"
              className="mobile-drawer__link"
              onClick={() => handleNavClick('duvidas')}
            >
              Dúvidas
            </button>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => handleNavClick('simulador')}
          >
            Fazer orçamento
          </button>
        </div>
      </header>

      <div className="nav-divider-wrap" aria-hidden="true">
        <div className="section-inner">
          <div className="nav-divider" />
        </div>
      </div>
    </>
  );
}
