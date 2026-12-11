import { MenuId, MenuPackage, buildMenuWhatsAppUrl } from '../data/encanto';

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
    <section id="cardapios" className="menus-section">
      <div className="section-inner menus-inner">
        <div className="section-header">
          <p className="eyebrow">CARDÁPIOS</p>
          <h2 className="section-title">Escolha o estilo do seu evento.</h2>
          <p className="section-subtitle">
            Louça sempre inclusa, com toalha, descartáveis, reposição e desmontagem. Clique no
            cardápio desejado para enviar sua consulta direto no WhatsApp.
          </p>
        </div>

        <div className="menus-grid">
          {menus.map((menu) => {
            const isSelected = menu.id === selectedMenuId;
            const whatsappHref = buildMenuWhatsAppUrl(menu);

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

                <div className="package-card__lines">
                  {menu.summaryLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="package-card__footer">
                  <div className="package-card__divider" />

                  <p className="package-card__min">
                    Mínimo de {menu.minGuests} pessoas · {menu.durationHours} horas de serviço
                  </p>

                  <div className="package-card__actions">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-full"
                      onClick={() => onSelectMenu(menu.id)}
                    >
                      Tenho interesse · WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn btn-secondary btn-full"
                      onClick={() => onSelectMenu(menu.id)}
                    >
                      Personalizar no pedido
                    </button>
                    <button
                      type="button"
                      className="package-card__detail-link"
                      onClick={() => onOpenMenuDetails(menu.id)}
                    >
                      Ver cardápio completo
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
