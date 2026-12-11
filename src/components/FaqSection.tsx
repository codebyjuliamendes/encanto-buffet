import { useState } from 'react';
import { FAQS } from '../data/encanto';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(FAQS.filter((faq) => faq.defaultOpen).map((faq) => faq.id))
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section id="duvidas" className="faq-section" data-node-id="18:181">
      <div className="section-inner faq-inner">
        <div className="faq-header" data-node-id="18:182">
          <p className="eyebrow">DÚVIDAS</p>
          <h2 className="section-title">Antes de você perguntar.</h2>
          <p className="section-subtitle">
            Não achou? Mande no WhatsApp. Resposta em horário comercial.
          </p>
        </div>

        <div className="faq-list" data-node-id="18:186">
          {FAQS.map((faq) => {
            const isOpen = openIds.has(faq.id);
            return (
              <div key={faq.id} className="faq-item">
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(faq.id)}
                >
                  <span className="faq-item__question">{faq.question}</span>
                  <span className="faq-item__symbol" aria-hidden="true">
                    {isOpen ? '–' : '+'}
                  </span>
                </button>
                {isOpen && <p className="faq-item__answer">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
