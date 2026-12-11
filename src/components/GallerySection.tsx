import galleryCoffeeImg from '../assets/gallery-coffee.jpg';
import galleryJantarImg from '../assets/gallery-jantar.jpg';
import galleryChurrascoImg from '../assets/gallery-churrasco.jpg';

const GALLERY_CARDS = [
  {
    src: galleryCoffeeImg,
    alt: 'Mesa de coffee break com croissants, mini quiches, pão de queijo, brownies e água saborizada',
    tag: '2H DE SERVIÇO',
    title: 'Coffee break & Coquetel',
    caption: 'Bebidas e doces próprios no coffee break, salgados quentes e louça em linho e porcelana.',
  },
  {
    src: galleryJantarImg,
    alt: 'Mesa de jantar com massas artesanais, salada fresca, pão e detalhes em latão e oliva',
    tag: '4H DE SERVIÇO',
    title: 'Massas & Jantar',
    caption: 'Serviço completo com reposição contínua, equipe atenciosa e apresentação editorial.',
  },
  {
    src: galleryChurrascoImg,
    alt: 'Mesa de feijoada e churrasco com carnes fatiadas, feijoada completa, arroz branco, farofa e vinagrete',
    tag: '4H DE SERVIÇO',
    title: 'Feijoada & Churrasco',
    caption: 'Cortes na brasa ou feijoada completa servidos com arroz branco, farofa e vinagrete.',
  },
];

export function GallerySection() {
  return (
    <section className="gallery-section" aria-label="Apresentação à mesa">
      <div className="section-inner gallery-inner">
        <div className="gallery-head">
          <div className="section-header">
            <p className="eyebrow">À MESA</p>
            <h2 className="section-title">Apresentação pensada para o seu evento.</h2>
          </div>
          <p className="section-subtitle">
            Mesa montada com toalha de linho, louça completa sempre inclusa e reposição durante todo
            o serviço.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_CARDS.map((card) => (
            <figure key={card.title} className="gallery-card">
              <div className="gallery-card__media">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="lazy"
                  className="gallery-card__img"
                />
              </div>
              <figcaption className="gallery-card__body">
                <p className="gallery-card__tag">{card.tag}</p>
                <h3 className="gallery-card__title">{card.title}</h3>
                <p className="gallery-card__caption">{card.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
