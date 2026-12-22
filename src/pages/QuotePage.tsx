import { QuoteFlowContent } from "@/components/quote/QuoteDrawer";
import { Seo } from "@/components/seo/Seo";

export function QuotePage() {
  return (
    <>
      <Seo
        title="Cotizador por WhatsApp"
        description="Revisa tu lista de materiales en PVC, calcula cantidades con desperdicio y envía tu cotización por WhatsApp."
        path="/cotizar"
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-1 border-b border-stone-300 pb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
            Sin pagos en línea
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
            Cotizador WhatsApp
          </h1>
          <p className="text-sm text-stone-600">
            Revisa cantidades, añade tus datos y envía la solicitud lista al WhatsApp comercial de PVC JC CASTOR.
          </p>
        </div>

        <div className="rounded-lg border border-stone-300 bg-paper-50 overflow-hidden shadow-card">
          <QuoteFlowContent />
        </div>
      </div>
    </>
  );
}
