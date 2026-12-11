import { HOW_IT_WORKS_STEPS } from '../data/encanto';

export function HowItWorks() {
  return (
    <section className="how-section" data-node-id="17:38">
      <div className="section-inner how-inner">
        <div className="section-header" data-node-id="17:39">
          <p className="eyebrow">COMO FUNCIONA</p>
          <h2 className="section-title">Resolve em três passos, no seu tempo.</h2>
        </div>

        <div className="steps-grid" data-node-id="17:42">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <article key={step.numero} className="step-item">
              <p className="step-item__number">{step.numero}</p>
              <h3 className="step-item__title">{step.titulo}</h3>
              <p className="step-item__text">{step.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
