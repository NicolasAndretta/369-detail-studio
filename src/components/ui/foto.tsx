// Foto de la galería con AVIF + WebP. Las fotos (las estáticas y las que
// sube el panel) siempre tienen las dos versiones con el mismo nombre.

const aAvif = (src: string) => src.replace(/\.webp$/, ".avif");

interface FotoProps {
  src: string;
  alt: string;
  className?: string;
  /** "lazy" por defecto: solo la foto principal de una página va "eager". */
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
}

export function Foto({ src, alt, className, loading = "lazy", width, height }: FotoProps) {
  const esWebp = /\.webp$/.test(src);
  return (
    <picture>
      {esWebp && <source srcSet={aAvif(src)} type="image/avif" />}
      {esWebp && <source srcSet={src} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        className={className}
        loading={loading}
        decoding="async"
        width={width}
        height={height}
      />
    </picture>
  );
}
