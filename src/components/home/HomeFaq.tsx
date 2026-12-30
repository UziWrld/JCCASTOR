import { ChevronDown } from "lucide-react";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";

export function HomeFaq() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();

  const items = [
    {
      q: "¿Cuál es la diferencia entre Lámina UV, Lama WPC, Panel PS y Piso SPC?",
      a: "Las Láminas UV (1,22 × 2,44 m) son paneles lisos de alto brillo tipo mármol o espejo, ideales para baños, cocinas y muros limpios. Las Lamas WPC (16 × 2,90 m) son paneles acanalados de madera-polímero que aportan textura y calidez en muros de TV o salas. El Panel PS (14,5 × 2,90 m) es poliestireno ultraliviano con detalles decorativos. Y el Piso SPC (caja de 2,0 m²) es piso rígido mineral con sistema clic 100% impermeable que se instala sin pegante.",
    },
    {
      q: "¿Cómo funcionan los precios y los descuentos por cantidad?",
      a: `En la página publicamos precios fijos para que calcules tu presupuesto al instante. Si vas a llevar varias unidades o remodelar varios espacios, escríbenos directo por WhatsApp (${settings.whatsappDisplay}) y te cotizamos tu descuento.`,
    },
    {
      q: "¿Qué medios de pago aceptan y manejan IVA?",
      a: `No procesamos pagos en línea ni pedimos datos de tarjeta en el sitio web. Al confirmar tu pedido aceptamos ${BUSINESS_DEFAULTS.paymentMethods.toLowerCase()}. PVC JC CASTOR es ${BUSINESS_DEFAULTS.taxRegime.toLowerCase()}.`,
    },
    {
      q: "¿Ofrecen servicio de instalación y cómo funciona el transporte?",
      a: `Sí ofrecemos servicio de instalación (dando prioridad a quienes compran el material con nosotros): para consultar cobertura y cotizar la instalación, háblanos directamente por WhatsApp (${settings.whatsappDisplay}). En transporte, puedes retirar en nuestro punto de venta o te ayudamos a coordinar un acarreo — te pasamos la tarifa que nos indique el conductor y tú asumes el pago del transporte.`,
    },
    {
      q: "¿Qué porcentaje de desperdicio debo elegir en la calculadora?",
      a: "Para espacios rectangulares simples recomendamos 5% (recto); para habitaciones estándar con esquinas o vanos usa 10% (estándar); y para muros o pisos con diagonales, columnas o múltiples cortes usa 15%. Nuestra calculadora redondea automáticamente hacia arriba para evitar faltantes en obra.",
    },
    {
      q: "¿Los techos PVC, láminas UV y pisos SPC resisten humedad?",
      a: "Sí. Los cielorrasos en PVC, las láminas marmolizadas UV, los zócalos PVC y los pisos SPC son 100% resistentes a la humedad, lavables y libres de comején. Para fachadas, balcones o zonas expuestas a sol y lluvia directa contamos con nuestra línea WPC Exterior.",
    },
    {
      q: "¿Dónde está ubicado el punto de venta y en qué horario atienden?",
      a: `Te atendemos en ${settings.address}. Horario comercial: ${BUSINESS_DEFAULTS.hoursDisplay}. También puedes escribirnos o llamarnos directamente al ${settings.whatsappDisplay}.`,
    },
  ];

  return (
    <section
      aria-labelledby="faq-heading"
      className="deferred-section mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-4 space-y-2.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand-ink">
            Guía rápida de compra
          </p>
          <h2
            id="faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-carbon-950 leading-tight"
          >
            Preguntas frecuentes
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Resolvemos las dudas más comunes sobre materiales, pagos, transporte, servicio de instalación y descuentos por volumen en Bucaramanga.
          </p>
        </div>

        <div className="filter-accordion lg:col-span-8 border border-stone-300 bg-white divide-y divide-stone-300">
          {items.map((item, idx) => (
            <details
              key={item.q}
              name="jc-faq"
              open={idx === 0}
              className="group"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-base sm:text-lg font-bold text-carbon-950 transition-colors hover:bg-paper-50 [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-slate-brand transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-stone-700">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
