import { Link } from "react-router";
import {
  ArrowRight,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardList,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";

const PROCESS_STEPS = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Explora los acabados",
    text: "Navega techos en PVC, pisos SPC clic, láminas tipo mármol UV, lamas WPC, rollos decorativos e iluminación LED con fotos de referencia.",
  },
  {
    num: "02",
    icon: Calculator,
    title: "Calcula tu metraje real",
    text: "Usa nuestra calculadora integrada en cada producto para estimar cajas o piezas con desperdicio sugerido y ver un subtotal referencial.",
  },
  {
    num: "03",
    icon: MessageCircle,
    title: "Confirma por WhatsApp",
    text: "Envíanos tu lista directa a WhatsApp sin pagos en línea: validamos inventario real, aplicamos descuento según cantidad y cotizamos instalación si la necesitas.",
  },
];

export function About() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const waUrl = buildQuickContactUrl(settings.whatsappNumber);

  return (
    <>
      <Seo
        title="Nosotros"
        description={BUSINESS_DEFAULTS.description}
        path="/nosotros"
      />
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado editorial */}
        <div className="space-y-3 border-b border-stone-300 pb-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-ink">
            Quiénes somos
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-carbon-950">
            {settings.businessName}
          </h1>
          <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed">
            {BUSINESS_DEFAULTS.description} Atendemos remodelaciones de hogar, locales comerciales y proyectos de obra en Bucaramanga y Santander con acompañamiento real antes de comprar.
          </p>
        </div>

        {/* Qué ofrecemos + atención directa */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 border border-stone-300 bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center bg-carbon-950 text-brand-500">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-brand">
                  Líneas de especialidad
                </p>
                <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
                  Qué encuentras en tienda
                </h2>
              </div>
            </div>

            <ul className="space-y-3 text-sm sm:text-base text-stone-700">
              {[
                "Cielorrasos machihembrados en PVC (acabados madera, mármol y blanco brillante) con perfilería de 5,95 m y estructura galvanizada",
                "Pisos rígidos SPC sistema clic 100% impermeables (caja de 2,0 m²), zócalos PVC y perfiles de transición coordinados",
                "Revestimientos de pared: láminas tipo mármol UV, murales decorativos, lamas WPC interior y exterior, rollos 60×3 m y paneles PS",
                "Iluminación LED ultradelgada de incrustar (12W, 18W y 24W) pensada para cielorrasos en PVC",
                "Perfilería de remate, cinta dorada decorativa, anclajes, tornillería y Pegante SJ de montaje",
                "Servicio de instalación disponible — cotízalo directamente con nuestro equipo por WhatsApp",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-success-ink shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="dark-surface lg:col-span-5 bg-carbon-950 text-paper-50 border border-graphite-700 p-6 sm:p-8 space-y-5 flex flex-col justify-between">
            <div className="space-y-3.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ochre-300">
                Compra asesorada
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-paper-50 leading-tight">
                Atención directa sin intermediarios
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                En la web ves precios fijos referenciales y por WhatsApp confirmamos inventario real, te damos descuento según tu pedido, te ayudamos a coordinar acarreo si lo necesitas y cotizamos instalación (con prioridad para quienes compran el material con nosotros).
              </p>
              <div className="border-l-2 border-brand-500 pl-3.5 py-1 text-xs text-stone-300 space-y-1">
                <p className="font-semibold text-paper-50 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-brand-500 shrink-0" aria-hidden="true" />
                  <span>{settings.address}</span>
                </p>
                <p>{BUSINESS_DEFAULTS.hoursDisplay}</p>
                <p>
                  Pagos: {BUSINESS_DEFAULTS.paymentMethods} · {BUSINESS_DEFAULTS.taxRegime}
                </p>
                <p>{BUSINESS_DEFAULTS.transportPolicy}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button asChild size="lg" className="flex-1">
                <Link to="/catalogo">
                  <span>Explorar catálogo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outlineDark" className="flex-1">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle
                    className="h-4 w-4 text-brand-500"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Cómo cotizar en 3 pasos */}
        <section aria-labelledby="how-it-works-heading" className="space-y-5">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-brand">
              Proceso claro
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-carbon-950 mt-1"
            >
              Cómo cotizas tu proyecto en 3 pasos
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="border border-stone-300 bg-white p-6 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center bg-paper-50 border border-stone-300 text-carbon-950">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-brand-ink">
                      PASO {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-carbon-950">
                    {step.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
