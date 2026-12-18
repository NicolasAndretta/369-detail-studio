import type { Metadata } from "next";
import { Pagina, Migas } from "@/components/layout/pagina";
import { CambiarEleccion } from "@/components/analytics/medicion";
import { breadcrumbSchema, jsonLd } from "@/lib/schema";
import { BUSINESS, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacidad",
  description:
    "Qué mide la web de 369 Detail, con qué herramientas y cómo cambiar tu elección. Ley 25.326 de Protección de Datos Personales.",
  alternates: { canonical: absoluteUrl("/privacidad") },
};

const MIGAS = [
  { nombre: "Inicio", path: "/" },
  { nombre: "Privacidad", path: "/privacidad" },
];

export default function PrivacidadPage() {
  return (
    <Pagina>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema(MIGAS)) }}
      />
      <div className="container pagina__cuerpo">
        <Migas pasos={MIGAS} />
        <article className="texto-legal">
          <h1 className="pagina__h1 display">Privacidad</h1>
          <p className="pagina__bajada">
            Esta web no tiene formularios ni cuentas: no te pedimos ningún dato. Lo único que
            puede medir es cómo se usa, y solo si aceptás.
          </p>

          <h2>Qué medimos</h2>
          <p>
            Si aceptás en el aviso, usamos Google Analytics (de Google) y Microsoft Clarity (de
            Microsoft) para saber, de forma anónima:
          </p>
          <ul>
            <li>qué páginas se visitan y desde dónde se llega (Google, Instagram, etc.);</li>
            <li>qué botones se tocan, en especial los de WhatsApp;</li>
            <li>el tipo de dispositivo, el navegador y la ciudad aproximada;</li>
            <li>
              con Clarity, cómo se recorre la página (clics y scroll) para ver dónde se traba la
              gente.
            </li>
          </ul>
          <p>
            No lo usamos para publicidad ni lo vendemos. Sirve para mejorar la web. Estas
            herramientas guardan la información en servidores fuera de la Argentina (Estados
            Unidos) y usan cookies; por eso no se activan hasta que aceptás.
          </p>

          <h2>Tu elección</h2>
          <CambiarEleccion />
          <p>Tu elección se guarda solo en tu navegador.</p>

          <h2>WhatsApp</h2>
          <p>
            Los botones de WhatsApp abren un chat con un mensaje que dice que venís de la web. Lo
            que hablemos por ahí queda entre vos y el taller, y se usa solo para darte precio y
            turno.
          </p>

          <h2>Tus derechos</h2>
          <p>
            Por la Ley 25.326 de Protección de Datos Personales podés pedir acceso, corrección o
            eliminación de tus datos escribiéndonos por WhatsApp al {BUSINESS.phoneDisplay}.
            Responsable: {BUSINESS.name}, {BUSINESS.street}, {BUSINESS.locality}, CABA.
          </p>
          <p className="texto-legal__leyenda">
            El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a
            los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se
            acredite un interés legítimo al efecto conforme lo establecido en el artículo 14,
            inciso 3 de la Ley N° 25.326. La Agencia de Acceso a la Información Pública, en su
            carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las
            denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por
            incumplimiento de las normas vigentes en materia de protección de datos personales.
          </p>
        </article>
      </div>
    </Pagina>
  );
}
