import {
  INCLUDED_ITEMS,
  NEGOTIABLE_ITEMS,
  NOT_INCLUDED_ITEMS,
} from '../data/encanto';

export function IncludesSection() {
  return (
    <section className="includes-section" data-node-id="18:162">
      <div className="section-inner includes-inner">
        <div className="section-header" data-node-id="18:163">
          <p className="eyebrow">SEM LETRA MIÚDA</p>
          <h2 className="section-title">O que está, o que combina e o que não está no preço.</h2>
        </div>

        <div className="includes-grid includes-grid--three" data-node-id="18:166">
          <div className="includes-box" data-node-id="18:167">
            <div className="includes-box__head">
              <span className="includes-badge">Incluso</span>
              <h3 className="includes-box__title">Inclui</h3>
            </div>
            <ul className="includes-list">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item} className="includes-list__item">
                  <span className="includes-mark includes-mark--check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="includes-box includes-box--negotiable">
            <div className="includes-box__head">
              <span className="includes-badge includes-badge--warm">Flexível</span>
              <h3 className="includes-box__title">A combinar</h3>
            </div>
            <ul className="includes-list">
              {NEGOTIABLE_ITEMS.map((item) => (
                <li key={item} className="includes-list__item">
                  <span className="includes-mark includes-mark--plus" aria-hidden="true">
                    ✦
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="includes-box" data-node-id="18:174">
            <div className="includes-box__head">
              <span className="includes-badge includes-badge--muted">À parte</span>
              <h3 className="includes-box__title">Não inclui</h3>
            </div>
            <ul className="includes-list">
              {NOT_INCLUDED_ITEMS.map((item) => (
                <li key={item} className="includes-list__item">
                  <span className="includes-mark" aria-hidden="true">
                    —
                  </span>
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
