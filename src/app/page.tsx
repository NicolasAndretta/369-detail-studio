import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/sections/hero";
import { OrderStatusSection } from "@/sections/order-status";
import { ServicesSection } from "@/sections/services";
import { GallerySection } from "@/sections/gallery";
import { NuestroEspacioSection } from "@/sections/nuestro-espacio";
import { SHOW_NUESTRO_ESPACIO, SHOW_ORDER_STATUS } from "@/config/features";
import { EmpresasBanda } from "@/sections/empresas-banda";
import { ContactSection } from "@/sections/contact";
import { Footer } from "@/components/layout/footer";
import { WhatsAppSticky } from "@/components/ui/whatsapp-sticky";
import { ReelsSection } from "@/sections/reels";
import { getGalleryWorks } from "@/lib/galeria";
import { getVideos } from "@/lib/videos";

// La galería viene de la base (panel /admin); si no está configurada,
// cae a los datos estáticos. Se consulta en cada visita para que los
// cambios del panel se vean al instante (sin copias viejas de
// servidor/CDN/navegador).
export const dynamic = "force-dynamic";

export default async function HomePage() {
  // En paralelo: los trabajos y los reels no dependen entre sí.
  // `getVideos(true)` trae SOLO los marcados para la portada desde /admin.
  const [works, videos] = await Promise.all([getGalleryWorks(), getVideos(true)]);
  const homeWorks = works.filter((w) => w.home);

  return (
    <>
      {/* La primera foto del hero es el LCP: se empieza a bajar antes de que
          el navegador llegue al componente. React la sube al <head>. El que no
          soporta AVIF ignora esta línea y baja el WebP. */}
      <link
        rel="preload"
        as="image"
        href="/images/hero/foto-1-amarok.avif"
        type="image/avif"
        fetchPriority="high"
      />
      <a href="#contenido" className="saltar-al-contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <HeroSection />
        {SHOW_ORDER_STATUS && <OrderStatusSection />}
        <ServicesSection works={works} />
        <GallerySection works={homeWorks} />
        {/* Si no hay ninguno marcado para el inicio, la sección no se dibuja. */}
        <ReelsSection videos={videos} />
        {SHOW_NUESTRO_ESPACIO && <NuestroEspacioSection />}
        <EmpresasBanda />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppSticky />
    </>
  );
}
