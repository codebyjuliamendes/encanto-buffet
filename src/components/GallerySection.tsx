import { useEffect, useState } from 'react';
import boloChocolateImg from '../assets/fotos/bolo-chocolate.jpg';
import cafeImg from '../assets/fotos/cafe.jpg';
import folhadosImg from '../assets/fotos/folhados.jpg';
import mesaBolosImg from '../assets/fotos/mesa-de-bolos.jpg';
import quitutesImg from '../assets/fotos/quitutes.jpg';
import salgadosImg from '../assets/fotos/salgados.jpg';
import sanduichesIntegraisImg from '../assets/fotos/sanduiches-integrais.jpg';
import sanduichesPimentaImg from '../assets/fotos/sanduiches-pimenta.jpg';
import sucosImg from '../assets/fotos/sucos.jpg';
import tortinhasImg from '../assets/fotos/tortinhas.jpg';
import { buildDirectWhatsAppUrl } from '../data/encanto';

interface RealPhoto {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
}

const REAL_GALLERY_PHOTOS: RealPhoto[] = [
  {
    src: mesaBolosImg,
    alt: 'Mesa real de bolos caseiros do Encanto Buffet em boleiras de cristal',
    tag: 'BOLOS CASEIROS',
    title: 'Mesa de bolos',
    caption: 'Bolos caseiros em boleiras de cristal: chocolate, coco e fubá com goiabada.',
  },
  {
    src: sucosImg,
    alt: 'Suqueiras de cristal com suco natural e água saborizada em evento real',
    tag: 'BEBIDAS NATURAIS',
    title: 'Suqueiras de cristal',
    caption: 'Sucos naturais e água saborizada com cítricos e hortelã.',
  },
  {
    src: boloChocolateImg,
    alt: 'Bolo caseiro de chocolate com cobertura de brigadeiro servido em cristal',
    tag: 'CONFEITARIA',
    title: 'Bolo de chocolate',
    caption: 'Cobertura cremosa de brigadeiro com granulado servida em cristal.',
  },
  {
    src: sanduichesIntegraisImg,
    alt: 'Sanduíches naturais integrais com folhas verdes e palito de bambu em travessa de cristal',
    tag: 'SANDUÍCHES',
    title: 'Sanduíches integrais',
    caption: 'Pão integral com recheio cremoso, folhas frescas e palito de bambu.',
  },
  {
    src: sanduichesPimentaImg,
    alt: 'Mini sanduíches finalizados com pimenta biquinho e palitos de bambu',
    tag: 'CANAPÉS',
    title: 'Sanduíches com biquinho',
    caption: 'Mini sanduíches delicados finalizados com pimenta biquinho.',
  },
  {
    src: tortinhasImg,
    alt: 'Tortinhas salgadas assadas em forminhas individuais em travessa de vidro',
    tag: 'ASSADOS',
    title: 'Tortinhas salgadas',
    caption: 'Tortinhas assadas com recheio temperado em forminhas individuais.',
  },
  {
    src: quitutesImg,
    alt: 'Empadas douradas assadas servidas em travessa de cristal',
    tag: 'QUITUTES',
    title: 'Empadas douradas',
    caption: 'Massa leve assada na hora, servida em travessas de cristal.',
  },
  {
    src: folhadosImg,
    alt: 'Mini folhados dourados e crocantes em tigela de cristal',
    tag: 'FOLHADOS',
    title: 'Mini folhados',
    caption: 'Folhados dourados e crocantes preparados para o serviço.',
  },
  {
    src: salgadosImg,
    alt: 'Pães de queijo dourados servidos em taça de vidro',
    tag: 'QUENTINHOS',
    title: 'Pão de queijo',
    caption: 'Pães de queijo dourados e macios servidos em taça de vidro.',
  },
  {
    src: cafeImg,
    alt: 'Serviço completo de café com garrafas térmicas, açucareiro e leiteira de cristal',
    tag: 'COFFEE BREAK',
    title: 'Serviço de café',
    caption: 'Café fresquinho com leite, açúcar e guardanapos organizados na bandeja.',
  },
];

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const totalPhotos = REAL_GALLERY_PHOTOS.length;
  const activePhoto = activeIndex !== null ? REAL_GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % totalPhotos));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : (prev - 1 + totalPhotos) % totalPhotos));
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, totalPhotos]);

  function handlePrev() {
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + totalPhotos) % totalPhotos));
  }

  function handleNext() {
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % totalPhotos));
  }

  return (
    <>
      <section
        id="galeria"
        className="gallery-section"
        aria-label="Fotos reais dos nossos eventos"
      >
        <div className="section-inner gallery-inner">
          <div className="gallery-head">
            <div className="section-header">
              <p className="eyebrow">FOTOS REAIS · NOSSOS EVENTOS</p>
              <h2 className="section-title">A mesa do Encanto Buffet na prática.</h2>
            </div>
            <p className="section-subtitle">
              Registros reais das nossas montagens em São Luís — louça de cristal, preparo artesanal
              e reposição durante todo o evento. Clique em qualquer foto para ampliar.
            </p>
          </div>

          <div className="gallery-grid">
            {REAL_GALLERY_PHOTOS.map((photo, index) => (
              <figure key={photo.title} className="gallery-card">
                <button
                  type="button"
                  className="gallery-card__trigger"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ampliar foto: ${photo.title}`}
                >
                  <div className="gallery-card__media">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="gallery-card__img"
                    />
                    <span className="gallery-card__zoom" aria-hidden="true">
                      Ampliar
                    </span>
                  </div>
                  <figcaption className="gallery-card__body">
                    <p className="gallery-card__tag">{photo.tag}</p>
                    <h3 className="gallery-card__title">{photo.title}</h3>
                    <p className="gallery-card__caption">{photo.caption}</p>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {activePhoto && activeIndex !== null ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada: ${activePhoto.title}`}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <div className="lightbox-meta">
                <span className="lightbox-tag">
                  {activePhoto.tag} · {activeIndex + 1} / {totalPhotos}
                </span>
                <h3 className="lightbox-title">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                className="lightbox-close"
                aria-label="Fechar foto ampliada"
                onClick={() => setActiveIndex(null)}
              >
                ×
              </button>
            </div>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav lightbox-nav--prev"
                aria-label="Foto anterior"
                onClick={handlePrev}
              >
                ‹
              </button>

              <div className="lightbox-media">
                <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox-img" />
              </div>

              <button
                type="button"
                className="lightbox-nav lightbox-nav--next"
                aria-label="Próxima foto"
                onClick={handleNext}
              >
                ›
              </button>
            </div>

            <div className="lightbox-footer">
              <p className="lightbox-caption">{activePhoto.caption}</p>
              <a
                href={buildDirectWhatsAppUrl(
                  `Olá Encanto Buffet! Vi a foto real de ${activePhoto.title} no site e tenho interesse em montar uma mesa parecida para o meu evento. Podemos conversar?`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary lightbox-wa-btn"
              >
                Quero no meu evento → WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
