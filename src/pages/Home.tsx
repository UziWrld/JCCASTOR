import { useRef } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  Building2,
  Clock,
  Hammer,
  Home as HomeIcon,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { ModalityToggle } from "@/components/catalog/ModalityToggle";
import { HeroShowroom } from "@/components/home/HeroShowroom";
import { MaterialMarquee } from "@/components/home/MaterialMarquee";
import { AnatomyShowcase } from "@/components/home/AnatomyShowcase";
import { Seo } from "@/components/seo/Seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { env } from "@/config/env";
import {
  useCategories,
  useProducts,
  useSiteSettings,
} from "@/features/catalog/queries";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import {
  gsap,
  GSAP_MEDIA,
  ScrollTrigger,
  useGSAP,
  type GsapConditions,
} from "@/lib/gsap";
import { buildQuickContactUrl } from "@/lib/quote/whatsapp";
import { buildStoreJsonLd } from "@/server/seo/jsonld";

export function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const modality = useQuoteStore((s) => s.modality);
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const { data: categories = [] } = useCategories();
  const featured = useProducts({
    page: 1,
    pageSize: 8,
    modality,
    sort: "relevance",
  });

  const waUrl = buildQuickContactUrl(settings.whatsappNumber);
  const featuredProducts = (featured.data?.items ?? []).filter(
    (p) => p.isFeatured,
  );
  const displayProducts =
    featuredProducts.length > 0
      ? featuredProducts
      : (featured.data?.items ?? []).slice(0, 4);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { reduceMotion } =
            (context.conditions as GsapConditions | undefined) ?? {};

          if (reduceMotion) {
            gsap.set([".js-cat-card", ".js-value-card", ".js-visit-panel"], {
              clearProps: "all",
              autoAlpha: 1,
            });
            return;
          }

          if (categories.length > 0) {
            gsap.set(".js-cat-card", { autoAlpha: 0, y: 34, scale: 0.96 });
            ScrollTrigger.batch(".js-cat-card", {
              interval: 0.08,
              batchMax: 5,
              start: "top 90%",
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.62,
                  stagger: 0.08,
                  ease: "power3.out",
                  overwrite: true,
                });
              },
            });
          }

          gsap.set(".js-value-card", { autoAlpha: 0, y: 36, scale: 0.97 });
          ScrollTrigger.batch(".js-value-card", {
            interval: 0.08,
            batchMax: 3,
            start: "top 90%",
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.65,
                stagger: 0.12,
                ease: "power3.out",
                overwrite: true,
              });
            },
          });

          gsap.from(".js-visit-panel", {
            y: 24,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.12,
            scrollTrigger: {
              trigger: ".js-visit-section",
              start: "top 84%",
              once: true,
            },
          });

          ScrollTrigger.refresh();
        },
        pageRef,
      );
    },
    { scope: pageRef, dependencies: [categories.length] },
  );

  const handleScrollToAnatomy = contextSafe(() => {
    const prefersReduce = window.matchMedia(GSAP_MEDIA.reduceMotion).matches;
    if (prefersReduce) {
      document.getElementById("anatomia-obra")?.scrollIntoView();
      return;
    }
    gsap.to(window, {
      duration: 0.85,
      scrollTo: { y: "#anatomia-obra", offsetY: 64 },
      ease: "power3.inOut",
    });
  });

  return (
    <div ref={pageRef}>
      <Seo
        title="PVC JC CASTOR — Materiales de remodelación en PVC | Bucaramanga"
        description={BUSINESS_DEFAULTS.description}
        path="/"
      />
      <JsonLd data={buildStoreJsonLd(env.VITE_SITE_URL, settings)} />

      {/* HERO SHOWROOM INTERACTIVO (GSAP SplitText + DrawSVG + quickTo) */}
      <HeroShowroom
        whatsappUrl={waUrl}
        quoteDisclaimer={settings.quoteDisclaimer}
        onExploreAnatomy={handleScrollToAnatomy}
      />

      {/* Cinta continua fluida con líneas y cobertura */}
      <MaterialMarquee />

      {/* Categorías */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-ink">
              Líneas de producto
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
              Explora por categoría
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

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categoria/${cat.slug}`}
              className="js-cat-card group overflow-hidden rounded-lg border border-stone-300 bg-white shadow-card transition-colors hover:border-brand-500"
              style={{ willChange: "transform, opacity" }}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-graphite-900">
                <img
                  src={cat.imageUrl ?? "/images/cat-techos.svg"}
                  alt={cat.name}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-carbon-950 group-hover:text-brand-ink leading-tight">
                  {cat.name}
                </h3>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-stone-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-ink"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SHOWROOM SCROLLTRIGGER: Anatomía de obra en PVC */}
      <AnatomyShowcase />

      {/* Productos destacados */}
      <section className="bg-stone-100/70 border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-brand">
                Referencias más cotizadas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
                Productos destacados
              </h2>
            </div>
            <ModalityToggle />
          </div>

          <ProductGrid
            products={displayProducts}
            modality={modality}
            isLoading={featured.isLoading}
            isError={featured.isError}
            onRetry={() => void featured.refetch()}
          />

          <p className="mt-5 text-xs text-stone-600 text-center">
            Precios referenciales; se confirman al cotizar por WhatsApp.
          </p>
        </div>
      </section>

      {/* Propuesta de valor: Detal / Mayor */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: HomeIcon,
              title: "Hogares y remodelaciones",
              text: "Compra desde una unidad. Usa nuestra calculadora de m² y desperdicio para no pedir de menos ni de más.",
            },
            {
              icon: Hammer,
              title: "Maestros de obra",
              text: "Materiales livianos, machihembrados y de rápida instalación con toda la perfilería y luminarias en un solo lugar.",
            },
            {
              icon: Building2,
              title: "Constructoras y por mayor",
              text: "Precios especiales por volumen. Arma tu lista con SKU y cantidades y recibe respuesta ágil en WhatsApp.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="js-value-card rounded-lg border border-stone-300 bg-white p-6 space-y-3 shadow-card"
                style={{ willChange: "transform, opacity" }}
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-carbon-950 text-brand-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-carbon-950">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ubicación y horario */}
      <section className="js-visit-section bg-slate-brand text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2 items-center">
          <div className="js-visit-panel space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-ochre-500">
              Punto de venta en Santander
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase">
              Visítanos en Bucaramanga
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-white/90">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-5 w-5 text-brand-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="h-5 w-5 text-brand-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{BUSINESS_DEFAULTS.hoursDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-ochre-500"
                >
                  @pvcjccastor en Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="js-visit-panel rounded-lg border border-white/20 bg-carbon-950 p-6 space-y-4">
            <h3 className="font-display text-2xl font-bold uppercase text-paper-50">
              ¿Ya tienes las medidas de tu obra?
            </h3>
            <p className="text-sm text-stone-300">
              Escríbenos directamente a nuestro WhatsApp comercial{" "}
              <strong className="text-paper-50">
                {settings.whatsappDisplay}
              </strong>{" "}
              o arma tu lista desde el catálogo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="flex-1">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outlineDark"
                className="flex-1"
              >
                <Link to="/contacto">Cómo llegar</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
