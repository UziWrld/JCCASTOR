import { Seo } from "@/components/seo/Seo";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";

export function Terms() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();

  return (
    <>
      <Seo
        title="Términos y aviso de precios referenciales"
        description="Política de precios referenciales y condiciones de cotización de PVC JC CASTOR."
        path="/terminos"
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-display text-4xl font-bold uppercase text-carbon-950 border-b border-stone-300 pb-4">
          Términos y aviso de precios referenciales
        </h1>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            1. Precios referenciales
          </h2>
          <p>{settings.quoteDisclaimer}</p>
          <p>
            Los valores publicados en este catálogo se expresan en pesos colombianos (COP) sin decimales y tienen carácter informativo. El precio final de venta se confirma directamente por WhatsApp según disponibilidad, lote, acabado, modalidad (al detal o por mayor) y ubicación de entrega.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            2. Sin pagos en línea
          </h2>
          <p>
            Este sitio web no procesa pagos, no solicita datos de tarjetas ni constituye una factura o contrato de compraventa. Toda solicitud finaliza en una conversación comercial a través de nuestra línea oficial de WhatsApp ({settings.whatsappDisplay}).
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            3. Calculadora de material y desperdicio
          </h2>
          <p>
            La calculadora integrada estima el número de unidades o cajas redondeando hacia arriba con base en el área ingresada y el porcentaje de desperdicio elegido (por defecto {settings.defaultWastePercent}%). Las cantidades definitivas deben validarse en obra con tu instalador o maestro.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            4. Imágenes y colores
          </h2>
          <p>
            Las imágenes son ilustrativas. Las tonalidades, vetas y texturas de PVC, WPC, láminas UV y pisos SPC pueden variar ligeramente según el lote de fabricación y la calibración de pantalla.
          </p>
        </section>
      </div>
    </>
  );
}
