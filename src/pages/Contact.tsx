import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Button } from "@/components/ui/button";
import { StoreStatusBadge } from "@/components/layout/StoreStatusBadge";
import { Seo } from "@/components/seo/Seo";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";

export function Contact() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const waUrl = buildQuickContactUrl(settings.whatsappNumber);

  return (
    <>
      <Seo
        title="Contacto y ubicación"
        description={`Visítanos en ${settings.address}. WhatsApp ${settings.whatsappDisplay}. ${BUSINESS_DEFAULTS.hoursDisplay}.`}
        path="/contacto"
      />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 border-b border-stone-300 pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
              Atención comercial
            </p>
            <StoreStatusBadge dark={false} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-carbon-950">
            Contacto y ubicación
          </h1>
          <p className="text-base text-stone-600">
            Cotizaciones al detal y por mayor en Bucaramanga, Santander.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-stone-300 bg-white p-6 space-y-5 shadow-card">
            <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
              Datos oficiales
            </h2>
            <ul className="space-y-4 text-sm text-carbon-950">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-brand-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block">Dirección</strong>
                  <span className="text-stone-700">{settings.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block">Teléfono / WhatsApp</strong>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-ink font-semibold hover:underline"
                  >
                    {settings.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-brand-ink shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block">Horario de atención</strong>
                  <span className="text-stone-700">
                    {BUSINESS_DEFAULTS.hoursDisplay}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <InstagramIcon className="h-5 w-5 text-brand-ink shrink-0 mt-0.5" />
                <div>
                  <strong className="block">Instagram</strong>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-ink font-semibold hover:underline"
                  >
                    @pvcjccastor
                  </a>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-lg bg-carbon-950 text-paper-50 p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold uppercase text-paper-50">
                Escríbenos por WhatsApp
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed">
                Cuéntanos qué material necesitas (techo, pared, piso, iluminación o perfilería), las medidas aproximadas o si requieres precio por mayor para obra.
              </p>
            </div>
            <div className="space-y-3">
              <Button asChild size="lg" className="w-full">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Abrir chat de WhatsApp</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outlineDark" className="w-full">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="h-5 w-5 text-brand-500" aria-hidden="true" />
                  <span>Ver en Google Maps</span>
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
