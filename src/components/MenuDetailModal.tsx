import { useEffect } from 'react';
import { MenuPackage, formatBRL } from '../data/encanto';
import { BrandLogo } from './BrandLogo';

interface MenuDetailModalProps {
  menu: MenuPackage | null;
  onClose: () => void;
  onSelectAndSimulate: (menu: MenuPackage) => void;
}

export function MenuDetailModal({ menu, onClose, onSelectAndSimulate }: MenuDetailModalProps) {
  useEffect(() => {
    if (!menu) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [menu, onClose]);

  if (!menu) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="menu-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header-band">
          <BrandLogo variant="modal" />
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Fechar cardápio"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="menu-sheet-head">
            <h3 id="menu-modal-title" className="menu-sheet-title">
              {menu.name}
            </h3>
            <p className="eyebrow">
              {menu.tag} · {menu.durationHours} HORAS DE SERVIÇO
            </p>
            <div className="menu-sheet-rule" />
          </div>

          <div className="menu-sheet-grid">
            {menu.sections.map((section) => (
              <div key={section.title}>
                <h4 className="menu-sheet-cat__title">{section.title}</h4>
                <ul className="menu-sheet-cat__list">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="menu-sheet-footer">
            <div>
              <p className="package-card__price-row">
                <span className="package-card__price">{formatBRL(menu.pricePerPerson)}</span>
                <span className="package-card__per-person">por pessoa</span>
              </p>
              <p className="sim-helper">
                Mínimo de {menu.minGuests} pessoas · Louça sempre inclusa, toalha, descartáveis,
                reposição e desmontagem. Orçamento válido por 30 dias.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSelectAndSimulate(menu)}
            >
              Escolher e simular
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
