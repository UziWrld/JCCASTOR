import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import {
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  MessageCircle,
  Printer,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { QuoteLineItem } from "@/components/quote/QuoteLineItem";
import { CustomerForm } from "@/components/quote/CustomerForm";
import { QuoteSummary } from "@/components/quote/QuoteSummary";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { useSiteSettings } from "@/features/catalog/queries";
import {
  selectEstimatedTotal,
  selectHasUnpricedLines,
  selectPricedSubtotal,
  selectUnpricedCount,
} from "@/features/quote/selectors";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { api } from "@/lib/api";
import { checkAntispamClient } from "@/lib/quote/antispam";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  makeFolio,
} from "@/lib/quote/whatsapp";
import { CustomerInfo } from "@/types/domain";

interface QuoteResultState {
  folio: string;
  message: string;
  url: string;
  tooLong: boolean;
  popupBlocked: boolean;
}

export function QuoteFlowContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const {
    lines,
    customer,
    openedAt,
    updateQty,
    updateLineWaste,
    removeLine,
    setCustomer,
    forgetCustomer,
    clear,
  } = useQuoteStore();

  const [result, setResult] = useState<QuoteResultState | null>(null);
  const [mountTime] = useState(() => Date.now());

  const form = useForm<CustomerInfo>({
    resolver: zodResolver(CustomerInfo),
    defaultValues: {
      name: customer.name ?? "",
      city: customer.city ?? "",
      type: customer.type ?? "hogar",
      needsInstallation: customer.needsInstallation ?? false,
      notes: customer.notes ?? "",
      hp: "",
    },
  });

  useEffect(() => {
    const sub = form.watch((values) => {
      setCustomer({
        name: values.name,
        city: values.city,
        type: values.type,
        needsInstallation: values.needsInstallation,
        notes: values.notes,
      });
    });
    return () => sub.unsubscribe();
  }, [form, setCustomer]);

  const estTotal = selectEstimatedTotal(lines);
  const pricedSubtotal = selectPricedSubtotal(lines);
  const unpricedCount = selectUnpricedCount(lines);
  const hasUnpriced = selectHasUnpricedLines(lines);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Mensaje copiado al portapapeles");
    } catch {
      toast.error("No se pudo copiar automáticamente");
    }
  };

  const handleSend = form.handleSubmit((data) => {
    const spam = checkAntispamClient({
      honeypot: data.hp,
      openedAt: openedAt ?? mountTime,
    });
    if (!spam.ok) {
      toast.error(spam.reason);
      return;
    }

    const folio = makeFolio();
    const message = buildWhatsAppMessage({
      folio,
      modality: "detal",
      customer: data,
      lines,
      settings,
    });
    const { url, tooLong } = buildWhatsAppUrl(settings.whatsappNumber, message);

    // Registro opcional en segundo plano (nunca bloquea la apertura de WhatsApp)
    void api
      .logQuote({
        folio,
        modality: "detal",
        customer: data,
        items: lines,
        estTotal,
        turnstileToken: "",
      })
      .catch(() => {
        // Silencioso para no bloquear la conversión
      });

    let popupBlocked = false;
    if (!tooLong) {
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (!win) popupBlocked = true;
    }

    setResult({ folio, message, url, tooLong, popupBlocked });
  });

  const handleForget = () => {
    forgetCustomer();
    form.reset({
      name: "",
      city: "",
      type: "hogar",
      needsInstallation: false,
      notes: "",
      hp: "",
    });
    toast.success("Tus datos fueron eliminados de este dispositivo");
  };

  if (result) {
    return (
      <div className="space-y-5 p-5" aria-live="polite">
        <div className="rounded-lg border border-success/40 bg-success/10 p-4 flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-bold text-carbon-950">
              Cotización lista
            </h3>
            <p className="text-sm text-carbon-950">
              Folio: <strong className="font-mono">{result.folio}</strong>
            </p>
            <p className="text-xs text-stone-700">
              {result.tooLong
                ? "Tu lista es muy extensa para el enlace directo. Copia el mensaje y pégalo en el chat de WhatsApp."
                : result.popupBlocked
                  ? "Tu navegador bloqueó la ventana emergente. Usa el botón de abajo para abrir WhatsApp."
                  : "Se abrió WhatsApp con tu cotización lista para enviar."}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h4
            id="wa-preview-label"
            className="text-xs font-semibold uppercase tracking-wide text-slate-brand"
          >
            Vista previa del mensaje
          </h4>
          <pre
            aria-labelledby="wa-preview-label"
            className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-md border border-stone-300 bg-white p-3 text-xs font-sans text-carbon-950"
          >
            {result.message}
          </pre>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Button asChild size="lg" className="w-full">
            <a
              href={
                result.tooLong
                  ? `https://wa.me/${settings.whatsappNumber}`
                  : result.url
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Abrir WhatsApp</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            onClick={() => void handleCopy(result.message)}
          >
            <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
            <span>Copiar mensaje</span>
          </Button>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="w-full"
          onClick={() => window.print()}
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Imprimir / Guardar PDF</span>
        </Button>

        <div className="flex flex-wrap gap-2 border-t border-stone-200 pt-4">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => setResult(null)}
          >
            Conservar lista
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="flex-1 text-danger hover:bg-danger/10 hover:text-danger"
            onClick={() => {
              clear();
              setResult(null);
            }}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Vaciar lista</span>
          </Button>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 p-8 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center border border-stone-300 bg-paper-50 text-slate-brand">
          <ShoppingBag className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <h3 className="font-display text-2xl font-bold text-carbon-950">
            Tu lista de cotización está vacía
          </h3>
          <p className="text-sm text-stone-600 max-w-xs mx-auto">
            Agrega techos, paredes WPC, láminas UV, pisos SPC o iluminación para enviarnos tu cotización por WhatsApp.
          </p>
        </div>
        <Button asChild size="lg" onClick={onNavigate}>
          <Link to="/catalogo">Explorar catálogo</Link>
        </Button>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {[
            { label: "Techos PVC", to: "/categoria/techos-pvc" },
            { label: "Pisos SPC", to: "/categoria/pisos" },
            { label: "Paredes UV / WPC", to: "/categoria/paredes" },
          ].map((quick) => (
            <Link
              key={quick.to}
              to={quick.to}
              onClick={onNavigate}
              className="inline-flex min-h-11 items-center border border-stone-300 bg-white px-3 text-xs font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-paper-50"
            >
              {quick.label}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div
        data-lenis-prevent
        className="filter-scroll overscroll-contain flex-1 overflow-y-auto px-5 py-4 space-y-6"
      >
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <span className="text-xs font-mono uppercase tracking-wide text-stone-600">
            {lines.length} {lines.length === 1 ? "producto en tu lista" : "productos en tu lista"}
          </span>
          <button
            type="button"
            onClick={clear}
            className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-stone-600 hover:text-danger underline underline-offset-2 cursor-pointer"
          >
            Vaciar lista
          </button>
        </div>

        <ul className="space-y-3" aria-label="Productos en cotización">
          {lines.map((line) => (
            <QuoteLineItem
              key={line.lineId}
              line={line}
              defaultWastePercent={settings.defaultWastePercent}
              onUpdateQty={updateQty}
              onUpdateWaste={updateLineWaste}
              onRemove={removeLine}
            />
          ))}
        </ul>

        <div className="border-t border-stone-200 pt-5">
          <CustomerForm form={form} onForget={handleForget} />
        </div>
      </div>

      <SheetFooter>
        <QuoteSummary
          estimatedTotal={estTotal}
          pricedSubtotal={pricedSubtotal}
          unpricedCount={unpricedCount}
          hasUnpriced={hasUnpriced}
          settings={settings}
          onSubmit={handleSend}
        />
      </SheetFooter>
    </div>
  );
}

export function QuoteDrawer() {
  const isOpen = useQuoteStore((s) => s.isOpen);
  const setOpen = useQuoteStore((s) => s.setOpen);
  const count = useQuoteStore((s) => s.lines.length);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="p-0 flex flex-col">
        <SheetHeader>
          <SheetTitle>Tu cotización ({count})</SheetTitle>
          <SheetDescription>
            Sin pagos en línea. Enviamos tu lista por WhatsApp.
          </SheetDescription>
        </SheetHeader>
        <QuoteFlowContent onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
