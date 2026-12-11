import { INCLUDED_ITEMS, NOT_INCLUDED_ITEMS } from '../data/encanto';

export function IncludesSection() {
  return (
    <section className="includes-section" data-node-id="18:162">
      <div className="section-inner includes-inner">
        <div className="section-header" data-node-id="18:163">
          <p className="eyebrow">SEM LETRA MIÚDA</p>
          <h2 className="section-title">O que está e o que não está no preço.</h2>
        </div>

        <div className="includes-grid" data-node-id="18:166">
          <div className="includes-box" data-node-id="18:167">
            <h3 className="includes-box__title">Inclui</h3>
            <ul className="includes-list">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="includes-list__item">
                  <span aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="includes-box" data-node-id="18:174">
            <h3 className="includes-box__title">Não inclui</h3>
            <ul className="includes-list">
              {NOT_INCLUDED_ITEMS.map((item) => (
                <li key={item} className="includes-list__item">
                  <span aria-hidden="true">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
