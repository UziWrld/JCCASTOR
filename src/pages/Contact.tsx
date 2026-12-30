import {
  ArrowRight,
  Clock,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from "@/components/icons/SocialIcons";
import { StoreMiniMap } from "@/components/location/StoreMiniMap";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import {
  buildQuickContactUrl,
  buildWhatsAppUrl,
} from "@/lib/quote/whatsapp";

const QUICK_TOPICS = [
  {
    label: "Cotizar Techos en PVC",
    message:
      "Hola PVC JC CASTOR, quiero asesoría y cotización para cielorraso en PVC.",
  },
  {
    label: "Cotizar Pisos SPC",
    message:
      "Hola PVC JC CASTOR, quiero cotizar Piso SPC clic y zócalos para mi espacio.",
  },
  {
    label: "Cotizar Paredes UV / WPC",
    message:
      "Hola PVC JC CASTOR, me interesan láminas mármol UV y/o lamas WPC para pared.",
  },
  {
    label: "Cotizar servicio de instalación",
    message:
      "Hola PVC JC CASTOR, quiero cotizar el servicio de instalación para mi espacio.",
  },
  {
    label: "Descuento por cantidad / stock",
    message:
      "Hola PVC JC CASTOR, quiero consultar disponibilidad en tienda y descuento según la cantidad de mi pedido.",
  },
];

export function Contact() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const waUrl = buildQuickContactUrl(settings.whatsappNumber);
  const mapsUrl = BUSINESS_DEFAULTS.googleMapsUrl;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(settings.address);
      toast.success("Dirección copiada al portapapeles");
    } catch {
      toast.error("No se pudo copiar automáticamente");
    }
  };

  return (
    <>
      <Seo
        title="Contacto y ubicación"
        description={`Visítanos en ${settings.address}. WhatsApp ${settings.whatsappDisplay}. ${BUSINESS_DEFAULTS.hoursDisplay}.`}
        path="/contacto"
      />
      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 border-b border-stone-300 pb-6">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-brand-ink">
            Atención comercial
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-carbon-950">
            Contacto y ubicación
          </h1>
          <p className="text-base text-stone-600 max-w-2xl">
            Cotizaciones rápidas, confirmación de inventario y asesoría directa en Bucaramanga, Santander.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Datos de tienda */}
          <div className="lg:col-span-6 border border-stone-300 bg-white p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-brand">
                Punto de venta físico
              </p>
              <h2 className="font-display text-2xl font-bold uppercase text-carbon-950 mt-1">
                Datos oficiales
              </h2>
            </div>

            <ul className="divide-y divide-stone-200 text-sm text-carbon-950">
              <li className="flex items-start justify-between gap-3 py-4 first:pt-0">
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin
                    className="h-5 w-5 text-brand-ink shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <strong className="block">Dirección</strong>
                    <span className="text-stone-700">{settings.address}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyAddress()}
                  aria-label="Copiar dirección"
                  className="inline-flex min-h-11 shrink-0 items-center gap-1.5 border border-stone-300 bg-paper-50 px-3 text-xs font-semibold text-carbon-950 hover:border-carbon-950 hover:bg-white cursor-pointer"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar</span>
                </button>
              </li>

              <li className="flex items-start gap-3 py-4">
                <Phone
                  className="h-5 w-5 text-brand-ink shrink-0 mt-3"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block">Teléfono / WhatsApp</strong>
                  <a
                    href={`tel:+${settings.whatsappNumber}`}
                    className="inline-flex min-h-11 items-center text-brand-ink font-semibold hover:underline"
                  >
                    {settings.whatsappDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3 py-4">
                <Clock
                  className="h-5 w-5 text-brand-ink shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <strong className="block">Horario de atención</strong>
                  <span className="text-stone-700">
                    {BUSINESS_DEFAULTS.hoursDisplay}
                  </span>
                </div>
              </li>

              <li className="py-4 space-y-1 text-stone-700">
                <strong className="block text-carbon-950">
                  Condiciones comerciales
                </strong>
                <p>
                  <strong>Medios de pago:</strong> {BUSINESS_DEFAULTS.paymentMethods}{" "}
                  · {BUSINESS_DEFAULTS.taxRegime}.
                </p>
                <p>
                  <strong>Transporte:</strong> {BUSINESS_DEFAULTS.transportPolicy}
                </p>
                <p>
                  <strong>Instalación:</strong> {BUSINESS_DEFAULTS.installationPolicy}
                </p>
              </li>

              <li className="pt-4 space-y-2.5">
                <strong className="block">Redes sociales</strong>
                <div className="flex flex-wrap gap-2">
                  {[
                    {
                      label: "Instagram",
                      handle: "@pvcjccastor",
                      href: settings.instagramUrl,
                      icon: InstagramIcon,
                    },
                    {
                      label: "Facebook",
                      handle: "PVC JC Castor",
                      href: BUSINESS_DEFAULTS.facebookUrl,
                      icon: FacebookIcon,
                    },
                    {
                      label: "TikTok",
                      handle: "@jccastor7",
                      href: BUSINESS_DEFAULTS.tiktokUrl,
                      icon: TikTokIcon,
                    },
                    {
                      label: "LinkedIn",
                      handle: "JC Castor",
                      href: BUSINESS_DEFAULTS.linkedinUrl,
                      icon: LinkedInIcon,
                    },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-stone-300 bg-paper-50 px-3 py-1.5 text-xs font-semibold text-carbon-950 transition-colors hover:border-brand-500 hover:text-brand-ink"
                      >
                        <Icon className="h-4 w-4 text-brand-ink shrink-0" />
                        <span>
                          {social.label}
                          <span className="font-normal text-stone-600 ml-1">
                            · {social.handle}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </li>
            </ul>
          </div>

          {/* WhatsApp directo + accesos rápidos por tema */}
          <div className="dark-surface lg:col-span-6 bg-carbon-950 text-paper-50 border border-graphite-700 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ochre-300">
                  Respuesta directa
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-paper-50 mt-1">
                  Escríbenos por WhatsApp
                </h2>
              </div>
              <p className="text-sm text-stone-300 leading-relaxed">
                Elige un tema rápido o envíanos tus medidas para confirmar disponibilidad en tienda, cotizar descuento según la cantidad o solicitar el servicio de instalación.
              </p>

              <div className="grid gap-2 sm:grid-cols-2 pt-1">
                {QUICK_TOPICS.map((topic) => {
                  const topicUrl = buildWhatsAppUrl(
                    settings.whatsappNumber,
                    topic.message,
                  ).url;
                  return (
                    <a
                      key={topic.label}
                      href={topicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-11 items-center justify-between gap-2 border border-graphite-700 bg-graphite-900 px-3.5 py-2 text-xs font-semibold text-paper-50 transition-colors hover:border-brand-500 hover:text-ochre-300"
                    >
                      <span>{topic.label}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-brand-500"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-2">
              <Button asChild size="lg" className="w-full">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Abrir chat general</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outlineDark" className="w-full">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin
                    className="h-5 w-5 text-brand-500"
                    aria-hidden="true"
                  />
                  <span>Ver en Google Maps</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Minimapa interactivo de ubicación */}
        <section aria-label="Mapa de ubicación de la tienda">
          <StoreMiniMap
            address={settings.address}
            businessName={settings.businessName}
            variant="full"
          />
        </section>
      </div>
    </>
  );
}
