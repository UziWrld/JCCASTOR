import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
import { Skeleton } from "@/components/ui/skeleton";
import { Gallery } from "@/components/catalog/Gallery";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SpecsTable } from "@/components/catalog/SpecsTable";
import { VariantPicker } from "@/components/catalog/VariantPicker";
import { WasteCalculator } from "@/components/quote/WasteCalculator";
import { Seo } from "@/components/seo/Seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { env } from "@/config/env";
import {
  useProductBySlug,
  useProducts,
  useSiteSettings,
} from "@/features/catalog/queries";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { formatCOP, STOCK_STATUS_LABELS, UNIT_LABELS } from "@/lib/format";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import { buildProductInquiryUrl } from "@/lib/quote/whatsapp";
import { buildProductJsonLd } from "@/server/seo/jsonld";
import type { ProductWithVariants, Variant } from "@/types/domain";
import { cn } from "@/lib/utils";

const COMPLEMENTARY_CATEGORY: Record<string, string> = {
  "techos-pvc": "iluminacion",
  paredes: "accesorios-perfiles",
  pisos: "accesorios-perfiles",
  iluminacion: "techos-pvc",
  "accesorios-perfiles": "paredes",
};

function buildCompactHighlights(
  product: ProductWithVariants,
  variant: Variant | null,
): string[] {
  const pills: string[] = [];

  const formato =
    product.specs["Formato"] ??
    product.specs["Presentación"] ??
    product.specs["Largo referencial"] ??
    product.specs["Largo"] ??
    variant?.format;
  if (formato) pills.push(formato);

  if (variant?.thicknessMm != null) {
    pills.push(`${variant.thicknessMm} mm`);
  }

  if (variant?.coverageM2PerUnit != null) {
    pills.push(
      `Rinde ${variant.coverageM2PerUnit} m² / ${UNIT_LABELS[variant.saleUnit]}`,
    );
  } else if (product.specs["Potencias"]) {
    pills.push(product.specs["Potencias"]);
  }

  return pills.slice(0, 3);
}

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  return <ProductDetailContent key={slug ?? "none"} slug={slug} />;
}

function ProductDetailContent({ slug }: { slug: string | undefined }) {
  const detailRef = useRef<HTMLDivElement>(null);
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const { data: product, isLoading, isError } = useProductBySlug(slug);

  const addLine = useQuoteStore((s) => s.addLine);
  const setQuoteOpen = useQuoteStore((s) => s.setOpen);

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );
  const [qty, setQty] = useState(1);
  const [qtyDraft, setQtyDraft] = useState<string | null>(null);
  const [calcMeta, setCalcMeta] = useState<{
    areaM2?: number;
    wastePercent?: number;
  }>({});

  const complementaryCategory = product
    ? COMPLEMENTARY_CATEGORY[product.category.slug]
    : undefined;
  const complementaryQuery = useProducts({
    categorySlug: complementaryCategory,
    page: 1,
    pageSize: 5,
    sort: "relevance",
  });

  useGSAP(
    () => {
      if (!product || !detailRef.current) return;
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
      tl.from(".js-detail-gallery", {
        y: 14,
        autoAlpha: 0,
        duration: 0.42,
      }).from(
        ".js-detail-block",
        {
          y: 14,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.38,
        },
        0.08,
      );
    },
    { scope: detailRef, dependencies: [product?.id], revertOnUpdate: true },
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
        <Skeleton className="aspect-[4/3] w-full lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <Skeleton className="h-10 w-4/5" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-carbon-950">
          Producto no encontrado
        </h1>
        <p className="text-stone-600">
          Es posible que esta referencia ya no esté disponible en el catálogo.
        </p>
        <Button asChild>
          <Link to="/catalogo">Volver al catálogo</Link>
        </Button>
      </div>
    );
  }

  const activeVariant =
    (selectedVariantId
      ? product.variants.find((v) => v.id === selectedVariantId)
      : undefined) ??
    product.variants[0] ??
    null;

  const unitPrice = activeVariant?.priceRetail ?? null;
  const pricePerM2 =
    unitPrice != null &&
    activeVariant?.coverageM2PerUnit != null &&
    activeVariant.coverageM2PerUnit > 0 &&
    Math.abs(activeVariant.coverageM2PerUnit - 1) > 0.01
      ? Math.round(unitPrice / activeVariant.coverageM2PerUnit)
      : null;
  const subtotal = unitPrice != null ? unitPrice * qty : null;
  const compactHighlights = buildCompactHighlights(product, activeVariant);

  const variantLabel = activeVariant
    ? [activeVariant.finish, activeVariant.color, activeVariant.format]
        .filter(Boolean)
        .join(" · ") || activeVariant.sku
    : "";

  const inquiryUrl = buildProductInquiryUrl(
    settings.whatsappNumber,
    product.name,
    activeVariant?.sku,
  );

  const complementaryItems = (complementaryQuery.data?.items ?? [])
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  const stockDotClass =
    activeVariant?.stockStatus === "out_of_stock"
      ? "bg-danger"
      : activeVariant?.stockStatus === "low" ||
          activeVariant?.stockStatus === "on_request"
        ? "bg-warning-ink"
        : "bg-success-ink";

  const stockTextClass =
    activeVariant?.stockStatus === "out_of_stock"
      ? "text-danger"
      : activeVariant?.stockStatus === "low" ||
          activeVariant?.stockStatus === "on_request"
        ? "text-warning-ink"
        : "text-success-ink";

  const handleAddToQuote = () => {
    if (!activeVariant) return;
    addLine({
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantId: activeVariant.id,
      sku: activeVariant.sku,
      variantLabel,
      qty,
      saleUnit: activeVariant.saleUnit,
      areaM2: calcMeta.areaM2,
      wastePercent: calcMeta.wastePercent,
      unitPrice,
      priceRetail: activeVariant.priceRetail,
      priceWholesale: activeVariant.priceWholesale,
      wholesaleMinQty: activeVariant.wholesaleMinQty,
      coverageM2PerUnit: activeVariant.coverageM2PerUnit,
      imageUrl: product.coverImageUrl,
    });
    toast.success(`Agregado: ${product.name} (×${qty})`, {
      action: {
        label: "Ver lista",
        onClick: () => setQuoteOpen(true),
      },
    });
  };

  return (
    <div ref={detailRef}>
      <Seo
        title={product.seoTitle ?? product.name}
        description={
          product.seoDescription ??
          product.shortDesc ??
          `${product.name} — cotiza disponibilidad y cantidades por WhatsApp.`
        }
        path={`/producto/${product.slug}`}
        image={product.coverImageUrl ?? undefined}
        type="product"
      />
      <JsonLd data={buildProductJsonLd(env.VITE_SITE_URL, product)} />

      <div className="mx-auto max-w-[1360px] px-4 pt-6 pb-28 sm:px-6 md:py-8 lg:px-8 overflow-x-hidden">
        {/* Breadcrumbs */}
        <nav
          aria-label="Ruta de navegación"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-stone-600"
        >
          <Link to="/" className="hover:text-carbon-950 transition-colors">
            Inicio
          </Link>
          <span className="text-stone-400" aria-hidden="true">
            /
          </span>
          <Link
            to={`/categoria/${product.category.slug}`}
            className="hover:text-carbon-950 transition-colors"
          >
            {product.category.name}
          </Link>
          <span className="text-stone-400" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-carbon-950">{product.name}</span>
        </nav>

        {/* Layout Editorial 60/40:
            Móvil: Galería -> Título/Precio/Calculadora/CTAs -> Características y medidas
            Escritorio: Izquierda (7 cols) Galería + Características; Derecha (5 cols) Panel sticky */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-10 items-start">
          {/* Galería unificada */}
          <div className="js-detail-gallery min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Gallery images={product.images} productName={product.name} />
          </div>

          {/* Panel técnico y cotización (en móvil aparece justo debajo de la galería; en escritorio sticky a la derecha) */}
          <aside
            aria-label="Resumen técnico y cotización"
            className="js-detail-block min-w-0 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-24 border border-stone-300 bg-white p-5 sm:p-8 flex flex-col gap-6"
          >
            {/* Categoría, estado y SKU */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                <span className="text-carbon-950">{product.category.name}</span>
                {activeVariant && (
                  <>
                    <span className="text-stone-300" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 font-semibold",
                        stockTextClass,
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block h-2 w-2 rounded-full",
                          stockDotClass,
                        )}
                        aria-hidden="true"
                      />
                      {STOCK_STATUS_LABELS[activeVariant.stockStatus]}
                    </span>
                  </>
                )}
              </div>

              {activeVariant && (
                <span className="font-mono text-xs text-stone-500">
                  Ref. {activeVariant.sku}
                </span>
              )}
            </div>

            {/* Título, resumen compacto y precio */}
            <div className="border-b border-stone-300 pb-5 space-y-3">
              <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-carbon-950">
                {product.name}
              </h1>

              {compactHighlights.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {compactHighlights.map((pill) => (
                    <span
                      key={pill}
                      className="border border-stone-300 bg-paper-50 px-2.5 py-1 font-mono text-[11px] font-medium text-stone-700"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              )}

              <div className="pt-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  {unitPrice != null ? (
                    <>
                      <NumberOdometer
                        value={formatCOP(unitPrice)}
                        className="font-mono text-3xl sm:text-4xl font-bold text-carbon-950"
                      />
                      <span className="font-mono text-sm text-stone-600">
                        /{" "}
                        {activeVariant
                          ? UNIT_LABELS[activeVariant.saleUnit]
                          : "und"}
                      </span>
                      {pricePerM2 != null && (
                        <span className="rounded bg-stone-100 px-2 py-0.5 font-mono text-xs font-semibold text-brand-ink tabular-nums">
                          ≈ {formatCOP(pricePerM2)} / m²
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="font-display text-2xl font-bold text-brand-ink">
                      Precio a consultar
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Selector de variante (solo cuando el producto tiene múltiples opciones/SKUs) */}
            {product.variants.length > 1 && (
              <div className="border-b border-stone-300 pb-5">
                <VariantPicker
                  variants={product.variants}
                  selectedId={activeVariant?.id ?? ""}
                  onSelect={(v) => {
                    setSelectedVariantId(v.id);
                    setCalcMeta({});
                  }}
                />
              </div>
            )}

            {/* Cantidad + Subtotal referencial (directo sin scroll extra) */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="mb-1.5 block text-xs font-medium text-stone-600">
                  Cantidad a pedir
                </span>
                <div className="inline-flex items-center border border-stone-300 bg-white focus-within:ring-2 focus-within:ring-brand-500">
                  <button
                    type="button"
                    onClick={() => {
                      setQtyDraft(null);
                      setCalcMeta({});
                      setQty((q) => Math.max(1, q - 1));
                    }}
                    aria-label="Disminuir cantidad"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center text-carbon-950 transition-colors hover:bg-stone-100 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    id="product-qty"
                    name="qty"
                    type="text"
                    inputMode="numeric"
                    aria-label="Cantidad a cotizar"
                    value={qtyDraft ?? String(qty)}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^\d]/g, "");
                      setQtyDraft(raw);
                      setCalcMeta({});
                      const val = Number(raw);
                      if (Number.isInteger(val) && val >= 1 && val <= 10000) {
                        setQty(val);
                      }
                    }}
                    onBlur={() => {
                      const parsed = Number(qtyDraft ?? qty);
                      const clamped =
                        Number.isFinite(parsed) && parsed >= 1
                          ? Math.min(10000, Math.floor(parsed))
                          : 1;
                      setQty(clamped);
                      setQtyDraft(null);
                    }}
                    className="h-11 w-14 bg-transparent text-center font-mono text-sm font-bold text-carbon-950 tabular-nums focus-visible:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setQtyDraft(null);
                      setCalcMeta({});
                      setQty((q) => Math.min(10000, q + 1));
                    }}
                    aria-label="Aumentar cantidad"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center text-carbon-950 transition-colors hover:bg-stone-100 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  {activeVariant && (
                    <span className="border-l border-stone-300 px-2.5 font-mono text-xs text-stone-600">
                      {UNIT_LABELS[activeVariant.saleUnit]}
                    </span>
                  )}
                </div>
              </div>

              {subtotal != null && (
                <div className="text-right">
                  <span className="mb-1 block text-xs text-stone-600">
                    Subtotal referencial
                  </span>
                  <NumberOdometer
                    value={formatCOP(subtotal)}
                    className="font-mono text-2xl font-bold text-carbon-950"
                  />
                </div>
              )}
            </div>

            {/* CTAs apilados de ancho completo (WCAG AA: #0A0A0B sobre #E86A17) */}
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                disabled={!activeVariant}
                onClick={handleAddToQuote}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-brand-500 px-6 py-3 font-display text-base font-bold text-carbon-950 transition-colors hover:bg-brand-600 disabled:opacity-50 cursor-pointer"
              >
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
                <span>Agregar a cotización</span>
              </button>
              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-carbon-950 transition-colors hover:border-carbon-950 hover:bg-stone-100"
              >
                <MessageCircle
                  className="h-5 w-5 text-success-ink"
                  aria-hidden="true"
                />
                <span>Pedir descuento o instalación por WhatsApp</span>
              </a>
              <p className="text-[11px] text-stone-600 leading-snug text-center pt-0.5">
                Retiro en tienda o acarreo coordinado · {BUSINESS_DEFAULTS.paymentMethods} · {BUSINESS_DEFAULTS.taxRegime}
              </p>
            </div>

            {/* Calculadora opcional colapsable bajo demanda */}
            {activeVariant?.coverageM2PerUnit != null && (
              <div className="filter-accordion border-t border-stone-300 pt-4">
                <details className="group border border-stone-300 bg-paper-50">
                  <summary className="flex min-h-12 cursor-pointer select-none items-center justify-between gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-carbon-950 transition-colors hover:bg-white">
                    <span className="inline-flex items-center gap-2">
                      <Calculator
                        className="h-4 w-4 shrink-0 text-brand-ink"
                        aria-hidden="true"
                      />
                      <span>¿No sabes cuánto pedir? Calcula por m²</span>
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-stone-600 transition-transform duration-150 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-stone-300">
                    <WasteCalculator
                      className="border-0"
                      coveragePerUnit={activeVariant.coverageM2PerUnit}
                      saleUnit={activeVariant.saleUnit}
                      defaultWastePercent={settings.defaultWastePercent}
                      unitPrice={unitPrice}
                      onApply={(res) => {
                        setQty(res.units);
                        setQtyDraft(null);
                        setCalcMeta({
                          areaM2: res.areaM2,
                          wastePercent: res.wastePercent,
                        });
                        toast.success(
                          `Cantidad ajustada a ${res.units} ${UNIT_LABELS[activeVariant.saleUnit]}`,
                        );
                      }}
                    />
                  </div>
                </details>
              </div>
            )}
          </aside>

          {/* Detalles del material (en móvil va debajo del precio y cotizador; en escritorio bajo la galería) */}
          <div className="js-detail-block min-w-0 lg:col-span-7 lg:col-start-1 lg:row-start-2">
            <SpecsTable
              specs={product.specs}
              features={product.features}
              longDesc={product.longDesc}
              activeVariant={activeVariant}
            />
          </div>
        </div>

        {/* Sección inferior: Otros diseños y complementos */}
        {complementaryItems.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="js-detail-block mt-14 border-t border-stone-300 pt-10 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-ink">
                  Combina con tu proyecto
                </p>
                <h2
                  id="related-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-carbon-950"
                >
                  Otros diseños y complementos
                </h2>
              </div>
              <Link
                to={`/categoria/${product.category.slug}`}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
              >
                <span>Ver más en {product.category.name}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {complementaryItems.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Barra sticky contextual en móvil */}
      <div
        className="dark-surface fixed bottom-0 inset-x-0 z-30 md:hidden bg-carbon-950/95 backdrop-blur border-t border-graphite-700 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        role="region"
        aria-label="Cotizar producto actual"
      >
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 pr-1">
            <span className="block text-[10px] font-mono uppercase text-stone-400 truncate">
              {qty} {activeVariant ? UNIT_LABELS[activeVariant.saleUnit] : "und"}
            </span>
            <span className="block font-mono text-base font-bold text-paper-50 tabular-nums truncate">
              {subtotal != null ? (
                <NumberOdometer value={formatCOP(subtotal)} />
              ) : unitPrice != null ? (
                <NumberOdometer value={formatCOP(unitPrice)} />
              ) : (
                "A consultar"
              )}
            </span>
          </div>
          <Button
            type="button"
            size="default"
            disabled={!activeVariant}
            onClick={handleAddToQuote}
            className="shrink-0"
          >
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            <span>Cotizar</span>
          </Button>
          <Button
            asChild
            size="default"
            variant="outlineDark"
            className="shrink-0 px-3"
          >
            <a href={inquiryUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle
                className="h-4 w-4 text-brand-500"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold">WhatsApp</span>
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
