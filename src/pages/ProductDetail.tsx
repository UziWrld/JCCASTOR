import { useRef, useState } from "react";
import { Link, useParams } from "react-router";
import {
  AlertTriangle,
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
import { ModalityToggle } from "@/components/catalog/ModalityToggle";
import { SpecsTable } from "@/components/catalog/SpecsTable";
import { VariantPicker } from "@/components/catalog/VariantPicker";
import { WasteCalculator } from "@/components/quote/WasteCalculator";
import { Seo } from "@/components/seo/Seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { DEFAULT_SITE_SETTINGS } from "@/config/business";
import { env } from "@/config/env";
import { useProductBySlug, useSiteSettings } from "@/features/catalog/queries";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { formatCOP, UNIT_LABELS } from "@/lib/format";
import { gsap, GSAP_MEDIA, useGSAP } from "@/lib/gsap";
import { needsMoreForWholesale, pickUnitPrice } from "@/lib/quote/calc";
import { buildProductInquiryUrl } from "@/lib/quote/whatsapp";
import { buildProductJsonLd } from "@/server/seo/jsonld";

export function ProductDetail() {
  const detailRef = useRef<HTMLDivElement>(null);
  const { slug } = useParams<{ slug: string }>();
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const { data: product, isLoading, isError } = useProductBySlug(slug);

  const modality = useQuoteStore((s) => s.modality);
  const addLine = useQuoteStore((s) => s.addLine);
  const setQuoteOpen = useQuoteStore((s) => s.setOpen);

  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    null,
  );
  const [qty, setQty] = useState(1);
  const [calcMeta, setCalcMeta] = useState<{
    areaM2?: number;
    wastePercent?: number;
  }>({});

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
  const unitPrice = activeVariant
    ? pickUnitPrice(activeVariant, modality, qty)
    : null;
  const wholesaleMinNeeded = activeVariant
    ? needsMoreForWholesale(activeVariant, modality, qty)
    : null;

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
          `${product.name} — cotiza al detal y por mayor por WhatsApp.`
        }
        path={`/producto/${product.slug}`}
        image={product.coverImageUrl ?? undefined}
        type="product"
      />
      <JsonLd data={buildProductJsonLd(env.VITE_SITE_URL, product)} />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10 overflow-x-hidden">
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
          <div className="js-detail-gallery min-w-0 lg:col-span-6">
            <Gallery images={product.images} productName={product.name} />
          </div>

          <div className="min-w-0 lg:col-span-6 space-y-6">
            <div className="js-detail-block space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{product.category.name}</Badge>
                {product.isFeatured && (
                  <Badge variant="default">Destacado</Badge>
                )}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
                {product.name}
              </h1>
              {product.shortDesc && (
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {product.shortDesc}
                </p>
              )}
            </div>

            {/* Precio y modalidad */}
            <div className="js-detail-block rounded-lg border border-stone-300 bg-white p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-stone-500 block">
                    Precio referencial (
                    {modality === "mayor" ? "Por mayor" : "Al detal"})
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
                <ModalityToggle />
              </div>

              {wholesaleMinNeeded != null && (
                <div className="flex items-center gap-2 rounded-md border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-[#7A4E0B]">
                  <AlertTriangle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Mínimo <strong>{wholesaleMinNeeded}</strong>{" "}
                    {activeVariant
                      ? UNIT_LABELS[activeVariant.saleUnit]
                      : "und"}{" "}
                    para precio por mayor. Se muestra precio detal referencial.
                  </span>
                </div>
              )}

              <p className="text-xs text-stone-600">
                {settings.quoteDisclaimer}
              </p>
            </div>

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

            {/* Calculadora de material */}
            {activeVariant?.coverageM2PerUnit != null && (
              <div className="js-detail-block">
                <WasteCalculator
                  coveragePerUnit={activeVariant.coverageM2PerUnit}
                  saleUnit={activeVariant.saleUnit}
                  defaultWastePercent={settings.defaultWastePercent}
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

            {/* Cantidad + CTAs */}
            <div className="js-detail-block space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-carbon-950">
                  Cantidad:
                </span>
                <div className="inline-flex items-center rounded-md border border-stone-300 bg-white p-0.5 focus-within:ring-2 focus-within:ring-brand-500 focus-within:ring-offset-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Disminuir cantidad"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-stone-100 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    id="product-qty"
                    name="qty"
                    type="number"
                    min={1}
                    max={10000}
                    inputMode="numeric"
                    aria-label="Cantidad a cotizar"
                    value={qty}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (Number.isFinite(val) && val >= 1) setQty(val);
                    }}
                    className="h-10 w-16 text-center font-bold tabular-nums focus-visible:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Aumentar cantidad"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-sm hover:bg-stone-100 cursor-pointer"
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
          <section className="js-detail-block rounded-lg border border-stone-300 bg-white p-6 space-y-2">
            <h2 className="font-display text-2xl font-bold uppercase text-carbon-950">
              Descripción del producto
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-4xl">
              {product.longDesc}
            </p>
          </section>
        )}

        {/* Ficha técnica y características */}
        <div className="js-detail-block">
          <SpecsTable specs={product.specs} features={product.features} />
        </div>
      </div>
    </div>
  );
}
