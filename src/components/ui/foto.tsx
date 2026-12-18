import Image from "next/image";

// Foto de la galería achicada al tamaño en que se muestra (next/image).
// Va con `fill`: el contenedor tiene que tener `position: relative` y su
// propio tamaño (aspect-ratio). Ver `images` en next.config.ts.

interface FotoProps {
  src: string;
  alt: string;
  /** Ancho en que se muestra, para que baje la versión justa. */
  sizes: string;
  className?: string;
  /** Solo la foto principal de una página (el LCP). */
  priority?: boolean;
}

export function Foto({ src, alt, sizes, className, priority = false }: FotoProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      priority={priority}
      quality={72}
    />
  );
}
