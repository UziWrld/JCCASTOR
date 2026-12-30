import { useMatch } from "react-router";
import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";

export function MobileBar() {
  const isProductDetail = useMatch("/producto/:slug");
  const isQuotePage = useMatch("/cotizar");
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const lineCount = useQuoteStore((s) => s.lines.length);
  const setOpen = useQuoteStore((s) => s.setOpen);
  const waUrl = buildQuickContactUrl(settings.whatsappNumber);

  // En detalle de producto y en la página dedicada de cotización evitamos barras duplicadas
  if (isProductDetail || isQuotePage) return null;

  return (
    <div
      className="dark-surface fixed bottom-0 inset-x-0 z-30 md:hidden bg-carbon-950/95 backdrop-blur border-t border-graphite-700 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      role="region"
      aria-label="Acciones rápidas"
    >
      <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-md bg-brand-500 px-3 text-sm font-bold text-carbon-950 hover:bg-brand-600 cursor-pointer"
        >
          <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Cotizar ({lineCount})</span>
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-md border border-graphite-700 bg-graphite-900 px-3 text-sm font-semibold text-paper-50 hover:bg-graphite-700"
        >
          <MessageCircle className="h-4 w-4 text-brand-500 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:+${settings.whatsappNumber}`}
          aria-label={`Llamar a PVC JC CASTOR al ${settings.whatsappDisplay}`}
          className="inline-flex min-h-12 min-w-12 items-center justify-center gap-1.5 rounded-md border border-graphite-700 bg-graphite-900 px-3 text-sm font-semibold text-paper-50 hover:bg-graphite-700"
        >
          <Phone className="h-4 w-4 text-ochre-300 shrink-0" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Llamar</span>
        </a>
      </div>
    </div>
  );
}
