import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  MessageCircle,
  Minus,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Gallery } from "@/components/catalog/Gallery";
import { DesignPicker } from "@/components/catalog/DesignPicker";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SpecsTable } from "@/components/catalog/SpecsTable";
import { VariantPicker } from "@/components/catalog/VariantPicker";
import { WasteCalculator } from "@/components/quote/WasteCalculator";
import { Seo } from "@/components/seo/Seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { env } from "@/config/env";
import {
  useProductBySlug,
  useProducts,
  useSiteSettings,
} from "@/features/catalog/queries";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { splitProductImages } from "@/lib/catalog/designs";
import { formatCOP, UNIT_LABELS } from "@/lib/format";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import { buildProductInquiryUrl } from "@/lib/quote/whatsapp";
import { buildProductJsonLd } from "@/server/seo/jsonld";

const COMPLEMENTARY_CATEGORY: Record<string, string> = {
  "techos-pvc": "techos-pvc",
  paredes: "accesorios-perfiles",
  pisos: "pisos",
  iluminacion: "techos-pvc",
  "accesorios-perfiles": "paredes",
};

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
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [galleryViewMode, setGalleryViewMode] = useState<
    "catalog" | "installed" | undefined
  >(undefined);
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
        x: -18,
        autoAlpha: 0,
        duration: 0.48,
      }).from(
        ".js-detail-block",
        {
          y: 16,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.42,
        },
        0.1,
      );
    },
    { scope: detailRef, dependencies: [product?.id], revertOnUpdate: true },
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-[4/3] w-full rounded-lg" />
        <div className="space-y-4">
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-24 w-full" />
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

  const { catalogDesigns } = splitProductImages(product.images);
  const activeDesign =
    (selectedDesignId
      ? catalogDesigns.find((d) => d.id === selectedDesignId)
      : undefined) ??
    catalogDesigns[0] ??
    null;

  const unitPrice = activeVariant?.priceRetail ?? null;
  const subtotal = unitPrice != null ? unitPrice * qty : null;

  const variantLabel = activeVariant
    ? [
        activeVariant.finish,
        activeDesign
          ? `${activeDesign.label} (${activeDesign.name})`
          : activeVariant.color,
        activeVariant.format,
      ]
        .filter(Boolean)
        .join(" · ") || activeVariant.sku
    : "";

  const inquiryUrl = buildProductInquiryUrl(
    settings.whatsappNumber,
    activeDesign ? `${product.name} — ${activeDesign.label} (${activeDesign.name})` : product.name,
    activeVariant?.sku,
  );

  const complementaryItems = (complementaryQuery.data?.items ?? [])
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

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
      imageUrl: activeDesign?.url ?? product.coverImageUrl,
    });
    toast.success("Agregado a tu cotización");
    setQuoteOpen(true);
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

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-28 sm:px-6 md:py-8 lg:px-8 space-y-10 overflow-x-hidden">
        {/* Breadcrumbs */}
        <nav
          aria-label="Migas de pan"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-stone-600"
        >
          <Link to="/" className="hover:text-brand-ink">
            Inicio
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <Link
            to={`/categoria/${product.category.slug}`}
            className="hover:text-brand-ink"
          >
            {product.category.name}
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="text-carbon-950 font-medium">{product.name}</span>
        </nav>

        {/* Principal */}
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="js-detail-gallery min-w-0 lg:col-span-6 lg:sticky lg:top-20">
            <Gallery
              images={product.images}
              productName={product.name}
              selectedDesign={activeDesign}
              viewMode={galleryViewMode}
              onViewModeChange={setGalleryViewMode}
            />
          </div>

          <div className="min-w-0 lg:col-span-6 space-y-6">
            <div className="js-detail-block space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{product.category.name}</Badge>
                {product.isFeatured && (
                  <Badge variant="default">Destacado</Badge>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-carbon-950 leading-tight">
                {product.name}
              </h1>
              {product.shortDesc && (
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {product.shortDesc}
                </p>
              )}
            </div>

            {/* Precio estándar referencial */}
            <div className="js-detail-block rounded-xl border border-stone-300 bg-white p-4 sm:p-5 space-y-2.5 shadow-card">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 block">
                  Precio referencial
                </span>
                <div className="font-display text-3xl font-bold text-carbon-950 tabular-nums">
                  {unitPrice != null ? (
                    <>
                      {formatCOP(unitPrice)}{" "}
                      <span className="font-sans text-sm font-normal text-stone-600">
                        /{" "}
                        {activeVariant
                          ? UNIT_LABELS[activeVariant.saleUnit]
                          : "und"}
                      </span>
                    </>
                  ) : (
                    <span className="text-brand-ink">Precio a consultar</span>
                  )}
                </div>
              </div>

              <p className="text-xs text-stone-600">
                {settings.quoteDisclaimer}
              </p>
            </div>

            {/* Selector visual de diseños (solo cuando un producto agrupa múltiples referencias) */}
            {catalogDesigns.length > 1 && (
              <div className="js-detail-block">
                <DesignPicker
                  designs={catalogDesigns}
                  selectedId={activeDesign?.id ?? null}
                  onSelect={(design) => {
                    setSelectedDesignId(design.id);
                    setGalleryViewMode("catalog");
                  }}
                />
              </div>
            )}

            {/* Selector de variante */}
            <div className="js-detail-block">
              <VariantPicker
                variants={product.variants}
                selectedId={activeVariant?.id ?? ""}
                onSelect={(v) => {
                  setSelectedVariantId(v.id);
                  setCalcMeta({});
                }}
              />
            </div>

            {/* Calculadora de material (Área m² o Largo × Ancho) */}
            {activeVariant?.coverageM2PerUnit != null && (
              <div className="js-detail-block">
                <WasteCalculator
                  coveragePerUnit={activeVariant.coverageM2PerUnit}
                  saleUnit={activeVariant.saleUnit}
                  defaultWastePercent={settings.defaultWastePercent}
                  unitPrice={unitPrice}
                  onApply={(res) => {
                    setQty(res.units);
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
            )}

            {/* Cantidad + Subtotal en tiempo real + CTAs */}
            <div className="js-detail-block space-y-3.5 rounded-xl border border-stone-300 bg-white p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-carbon-950">
                    Cantidad:
                  </span>
                  <div className="inline-flex items-center rounded-md border border-stone-300 bg-white p-0.5 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-1">
                    <button
                      type="button"
                      onClick={() => {
                        setQtyDraft(null);
                        setCalcMeta({});
                        setQty((q) => Math.max(1, q - 1));
                      }}
                      aria-label="Disminuir cantidad"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-stone-100 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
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
                      className="h-11 w-16 text-center font-bold tabular-nums focus-visible:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setQtyDraft(null);
                        setCalcMeta({});
                        setQty((q) => Math.min(10000, q + 1));
                      }}
                      aria-label="Aumentar cantidad"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-sm hover:bg-stone-100 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  {activeVariant && (
                    <span className="text-sm text-stone-600">
                      {UNIT_LABELS[activeVariant.saleUnit]}
                    </span>
                  )}
                </div>

                {subtotal != null && (
                  <div className="text-right">
                    <span className="block text-[11px] uppercase tracking-wide text-stone-500">
                      Subtotal ref.
                    </span>
                    <span className="font-display text-xl font-bold text-carbon-950 tabular-nums">
                      {formatCOP(subtotal)}
                    </span>
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  type="button"
                  size="lg"
                  disabled={!activeVariant}
                  onClick={handleAddToQuote}
                >
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                  <span>Cotizar este producto</span>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href={inquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle
                      className="h-5 w-5 text-brand-ink"
                      aria-hidden="true"
                    />
                    <span>Preguntar por WhatsApp</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Descripción larga */}
        {product.longDesc && (
          <section className="js-detail-block rounded-xl border border-stone-300 bg-white p-6 space-y-2">
            <h2 className="font-display text-2xl font-bold text-carbon-950">
              Descripción del producto
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-4xl">
              {product.longDesc}
            </p>
          </section>
        )}

        {/* Ficha técnica y características */}
        <div className="js-detail-block">
          <SpecsTable
            specs={product.specs}
            features={product.features}
            activeVariant={activeVariant}
          />
        </div>

        {/* Complementa tu obra (venta cruzada) */}
        {complementaryItems.length > 0 && (
          <section className="js-detail-block space-y-5 border-t border-stone-300 pt-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
                  {complementaryCategory === product.category.slug
                    ? "Más opciones de esta categoría"
                    : "Instalación completa"}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-carbon-950">
                  {complementaryCategory === product.category.slug
                    ? "Otros diseños y complementos"
                    : "Complementa tu obra"}
                </h2>
              </div>
              <Link
                to="/catalogo"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
              >
                <span>Ver todo el catálogo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {complementaryItems.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Barra sticky contextual en móvil para cotizar sin volver arriba */}
      <div
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-carbon-950/95 backdrop-blur border-t border-graphite-700 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        role="region"
        aria-label="Cotizar producto actual"
      >
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1 pr-1">
            <span className="block text-[10px] font-mono uppercase text-stone-400 truncate">
              {qty} {activeVariant ? UNIT_LABELS[activeVariant.saleUnit] : "und"}
            </span>
            <span className="block font-display text-lg font-bold text-paper-50 tabular-nums leading-tight">
              {subtotal != null ? formatCOP(subtotal) : "A consultar"}
            </span>
          </div>

          <a
            href={inquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-md border border-graphite-700 bg-graphite-900 px-3 text-xs font-semibold text-paper-50 hover:bg-graphite-700"
          >
            <MessageCircle className="h-4 w-4 text-brand-500 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            disabled={!activeVariant}
            onClick={handleAddToQuote}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-md bg-brand-500 px-4 text-sm font-bold text-carbon-950 hover:bg-brand-600 disabled:opacity-50 cursor-pointer"
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cotizar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
