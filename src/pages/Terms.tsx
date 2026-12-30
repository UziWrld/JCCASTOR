import { Seo } from "@/components/seo/Seo";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";

export function Terms() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();

  return (
    <>
      <Seo
        title="Términos y condiciones comerciales"
        description="Política de precios fijos, descuentos por volumen por WhatsApp, medios de pago, transporte e instalación de PVC JC CASTOR."
        path="/terminos"
      />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-display text-4xl font-bold uppercase text-carbon-950 border-b border-stone-300 pb-4">
          Términos y condiciones comerciales
        </h1>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            1. Precios fijos y descuentos por WhatsApp
          </h2>
          <p>{settings.quoteDisclaimer}</p>
          <p>
            Los valores publicados en este catálogo se expresan en pesos colombianos (COP) como precios fijos referenciales. Para descuentos por cantidad o cotizaciones de proyecto, escríbenos directamente por WhatsApp ({settings.whatsappDisplay}).
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            2. Medios de pago y régimen tributario
          </h2>
          <p>
            Este sitio web no procesa pagos en línea ni solicita datos de tarjetas. Toda solicitud finaliza en una conversación comercial a través de nuestra línea oficial de WhatsApp ({settings.whatsappDisplay}).
          </p>
          <p>
            Al confirmar tu pedido aceptamos <strong>{BUSINESS_DEFAULTS.paymentMethods.toLowerCase()}</strong>. {settings.businessName} es <strong>{BUSINESS_DEFAULTS.taxRegime.toLowerCase()}</strong>.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            3. Transporte y acarreos
          </h2>
          <p>
            {BUSINESS_DEFAULTS.transportPolicy} Puedes retirar tu pedido en {settings.address} dentro de nuestro horario comercial ({BUSINESS_DEFAULTS.hoursDisplay}), o solicitarnos apoyo para cotizar un acarreo con conductor.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            4. Servicio de instalación
          </h2>
          <p>
            {BUSINESS_DEFAULTS.installationPolicy} El valor y la disponibilidad de instalación se acuerdan por separado según el área, tipo de material y condiciones del lugar.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            5. Calculadora de material y desperdicio
          </h2>
          <p>
            La calculadora integrada estima el número de unidades o cajas redondeando hacia arriba con base en el área ingresada y el porcentaje de desperdicio elegido (por defecto {settings.defaultWastePercent}%). Las cantidades definitivas deben validarse en obra antes de la compra.
          </p>
        </section>

        <section className="space-y-2 text-sm sm:text-base text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-carbon-950">
            6. Imágenes y colores
          </h2>
          <p>
            Las imágenes son ilustrativas. Las tonalidades, vetas y texturas de PVC, WPC, láminas UV y pisos SPC pueden variar ligeramente según el lote de fabricación y la calibración de pantalla.
          </p>
        </section>
      </div>
    </>
  );
}
