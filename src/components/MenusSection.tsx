import { MenuId, MenuPackage, formatBRL } from '../data/encanto';

interface MenusSectionProps {
  menus: MenuPackage[];
  selectedMenuId: MenuId;
  onSelectMenu: (menuId: MenuId) => void;
  onOpenMenuDetails: (menuId: MenuId) => void;
}

export function MenusSection({
  menus,
  selectedMenuId,
  onSelectMenu,
  onOpenMenuDetails,
}: MenusSectionProps) {
  return (
    <section id="cardapios" className="menus-section" data-node-id="17:55">
      <div className="section-inner menus-inner">
        <div className="section-header" data-node-id="17:56">
          <p className="eyebrow">CARDÁPIOS</p>
          <h2 className="section-title">Preço aberto, por pessoa.</h2>
          <p className="section-subtitle">
            Louça sempre inclusa, com toalha, descartáveis, reposição e desmontagem. Deslocamento
            fora de São Luís calculado no simulador.
          </p>
        </div>

        <div className="menus-grid" data-node-id="17:60">
          {menus.map((menu) => {
            const minTotal = menu.pricePerPerson * menu.minGuests;
            const isSelected = menu.id === selectedMenuId;

            return (
              <article
                key={menu.id}
                className={`package-card ${isSelected ? 'is-selected' : ''}`}
              >
                <div className="package-card__top-row">
                  <p className="package-card__tag">{menu.tag}</p>
                  <div className="package-card__pills">
                    <span className="duration-pill">{menu.durationHours}h</span>
                    {isSelected && <span className="selected-pill">Selecionado</span>}
                  </div>
                </div>

                <button
                  type="button"
                  className="package-card__title-btn"
                  onClick={() => onOpenMenuDetails(menu.id)}
                  title={`Ver cardápio completo de ${menu.name}`}
                >
                  {menu.name}
                </button>

                <div className="package-card__lines package-card__lines--desktop">
                  {menu.summaryLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="package-card__lines package-card__lines--mobile">
                  {menu.mobileSummaryLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="package-card__divider" />

                <div className="package-card__price-row">
                  <span className="package-card__price">{formatBRL(menu.pricePerPerson)}</span>
                  <span className="package-card__per-person">por pessoa</span>
                </div>

                <p className="package-card__min package-card__min--desktop">
                  Mínimo {menu.minGuests} pessoas · a partir de {formatBRL(minTotal)}
                </p>
                <p className="package-card__min package-card__min--mobile">
                  Mínimo {menu.minGuests} pessoas · {menu.durationHours}h
                </p>

                <div className="package-card__actions">
                  <button
                    type="button"
                    className={`btn btn-full ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onSelectMenu(menu.id)}
                  >
                    {isSelected ? 'Simular este cardápio' : 'Escolher e simular'}
                  </button>
                  <button
                    type="button"
                    className="package-card__detail-link"
                    onClick={() => onOpenMenuDetails(menu.id)}
                  >
                    Ver cardápio completo
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
