import { Link } from "react-router";
import { MapPin, MessageCircle, Clock, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";

export function Footer() {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const waUrl = buildQuickContactUrl(settings.whatsappNumber);

  return (
    <footer className="dark-surface bg-carbon-950 text-paper-50 border-t border-graphite-700 pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <img
              src="/brand/jc.png"
              alt={settings.businessName}
              width={593}
              height={390}
              className="h-20 sm:h-24 w-auto"
              loading="lazy"
            />
            <p className="text-sm text-stone-300 max-w-md leading-relaxed">
              {BUSINESS_DEFAULTS.description}
            </p>
            <p className="text-xs text-stone-400 max-w-md border-l-2 border-ochre-500 pl-3">
              {settings.quoteDisclaimer}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-ochre-500">
              Contacto y tienda
            </h2>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_DEFAULTS.hoursDisplay}</span>
              </li>
              <li>
                <a
                  href={`tel:+${settings.whatsappNumber}`}
                  className="inline-flex min-h-11 items-center gap-2 text-paper-50 hover:text-brand-500 transition-colors"
                >
                  <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  <span>Llamar: {settings.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-paper-50 hover:text-brand-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  <span>WhatsApp: {settings.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-paper-50 hover:text-brand-500 transition-colors"
                >
                  <InstagramIcon className="h-4 w-4 text-brand-500" />
                  <span>@pvcjccastor</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-ochre-500">
              Enlaces
            </h2>
            <ul className="space-y-0.5 text-sm text-stone-300">
              <li>
                <Link to="/catalogo" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                  Catálogo completo
                </Link>
              </li>
              <li>
                <Link to="/cotizar" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                  Cotizador WhatsApp
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                  Ubicación y horarios
                </Link>
              </li>
              <li>
                <Link to="/terminos" className="inline-flex min-h-11 items-center hover:text-white transition-colors">
                  Términos y precios referenciales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-graphite-700 pt-6 text-xs text-stone-400">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. Bucaramanga, Santander, Colombia.
          </p>
          <p>Sin pagos en línea · Cotizaciones atendidas por WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
