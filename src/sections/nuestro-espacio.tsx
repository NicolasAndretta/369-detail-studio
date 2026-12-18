// SWITCH de publicación → `SHOW_NUESTRO_ESPACIO` en `@/config/features`.
// Componente quieto (sin animaciones de entrada): se dibuja en el servidor.

const SPACE_IMAGES = [
  {
    src: "/images/gallery/local-1.webp",
    alt: "Estación de pulido con herramientas y boinas en 369 Detail",
    caption: "Estación de pulido",
  },
  {
    src: "/images/gallery/local-2.webp",
    alt: "Barra de atención y productos profesionales en 369 Detail",
    caption: "Barra y productos profesionales",
  },
];

const toAvif = (src: string) => src.replace(/\.webp$/, ".avif");

export function NuestroEspacioSection() {
  return (
    <section id="espacio" className="espacio section-spacing" aria-labelledby="espacio-titulo">
      <div className="espacio__bg" aria-hidden="true" />

      <div className="container">
        <header className="section-header">
          <h2 id="espacio-titulo" className="section-heading">
            Nuestro espacio
          </h2>
          <p className="section-description">
            Un taller real, montado con herramientas y productos profesionales. Acá cada vehículo
            recibe el trabajo que se ve en las fotos.
          </p>
        </header>

        <div className="espacio__grid">
          {SPACE_IMAGES.map((img) => (
            <figure key={img.src} className="espacio__item">
              <picture>
                <source srcSet={toAvif(img.src)} type="image/avif" />
                <source srcSet={img.src} type="image/webp" />
                <img
                  src={img.src}
                  alt={img.alt}
                  className="espacio__img"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <figcaption className="espacio__caption">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
