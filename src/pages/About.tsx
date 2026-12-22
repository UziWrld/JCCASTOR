import { Link } from "react-router";
import { ArrowRight, Building2, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";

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
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-stone-300 pb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
            Quiénes somos
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-carbon-950">
            {settings.businessName}
          </h1>
          <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed">
            {BUSINESS_DEFAULTS.description} Atendemos proyectos residenciales, remodelaciones comerciales y suministro para maestros de obra y constructoras en Bucaramanga y Santander.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-stone-300 bg-white p-6 space-y-4 shadow-card">
            <Building2 className="h-8 w-8 text-slate-brand" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
              Qué ofrecemos
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-700">
              {[
                "Techos y cielorrasos machihembrados en PVC (blanco y acabados madera)",
                "Paredes decorativas: paneles acanalados WPC y láminas tipo mármol UV",
                "Pisos SPC rígidos y vinílicos impermeables con sistema clic",
                "Iluminación LED de incrustar para cielorrasos",
                "Cornisas, uniones H, ángulos, perfilería de aluminio y accesorios",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg bg-carbon-950 text-paper-50 p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold uppercase text-ochre-500">
                Atención directa sin intermediarios
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                No usamos pasarela de pago ni checkout automático: cada obra tiene medidas, desperdicios y logística particulares. Por eso revisamos tu cotización directamente por WhatsApp para confirmarte precios vigentes, disponibilidad real y opciones de despacho.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button asChild className="flex-1">
                <Link to="/catalogo">
                  <span>Ver catálogo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outlineDark" className="flex-1">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
