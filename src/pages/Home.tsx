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
  Phone,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TikTokIcon,
} from "@/components/icons/SocialIcons";
import { StoreMiniMap } from "@/components/location/StoreMiniMap";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { HeroShowroom } from "@/components/home/HeroShowroom";
import { MaterialMarquee } from "@/components/home/MaterialMarquee";
import { AnatomyShowcase } from "@/components/home/AnatomyShowcase";
import { HomeFaq } from "@/components/home/HomeFaq";
import { Seo } from "@/components/seo/Seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BUSINESS_DEFAULTS, DEFAULT_SITE_SETTINGS } from "@/config/business";
import { env } from "@/config/env";
import {
  useCategories,
  useProducts,
  useSiteSettings,
} from "@/features/catalog/queries";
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
  const { data: settings = DEFAULT_SITE_SETTINGS } = useSiteSettings();
  const { data: categories = [] } = useCategories();
  const featured = useProducts({
    page: 1,
    pageSize: 8,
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

          gsap.fromTo(
            ".js-visit-panel",
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: ".js-visit-section",
                start: "top 92%",
                once: true,
                fastScrollEnd: true,
              },
            },
          );

          ScrollTrigger.refresh();
        },
        pageRef,
      );
    },
    { scope: pageRef, dependencies: [categories.length], revertOnUpdate: true },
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-carbon-950">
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
          {categories.map((cat, idx) => {
            const isOddLastOnMobile =
              categories.length % 2 === 1 && idx === categories.length - 1;
            return (
              <Link
                key={cat.id}
                to={`/categoria/${cat.slug}`}
                className={
                  isOddLastOnMobile
                    ? "js-cat-card group overflow-hidden border border-stone-300 bg-white transition-colors hover:border-carbon-950 col-span-2 md:col-span-1"
                    : "js-cat-card group overflow-hidden border border-stone-300 bg-white transition-colors hover:border-carbon-950"
                }
              >
                <div
                  className={
                    isOddLastOnMobile
                      ? "aspect-[16/7] md:aspect-[4/3] w-full overflow-hidden border-b border-stone-300 bg-graphite-900"
                      : "aspect-[4/3] w-full overflow-hidden border-b border-stone-300 bg-graphite-900"
                  }
                >
                  <img
                    src={cat.imageUrl ?? "/images/cat-techos.jpg"}
                    alt={cat.name}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-carbon-950 group-hover:text-brand-ink leading-tight">
                    {cat.name}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-stone-500 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-ink"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SHOWROOM SCROLLTRIGGER: Anatomía de obra en PVC */}
      <AnatomyShowcase />

      {/* Productos destacados */}
      <section className="deferred-section bg-stone-100/70 border-b border-stone-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-brand">
                Los favoritos para remodelar
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-carbon-950">
                Productos destacados
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand-ink hover:underline"
            >
              <span>Explorar todo el catálogo</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ProductGrid
            products={displayProducts}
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
        <h2 className="sr-only">Beneficios según tu tipo de proyecto</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: HomeIcon,
              title: "Hogares y remodelaciones",
              text: "Compra desde una unidad con precios claros. Si necesitas servicio de instalación, lo cotizas directamente con nosotros por WhatsApp.",
            },
            {
              icon: Hammer,
              title: "Maestros de obra",
              text: "Materiales livianos, machihembrados y de rápida instalación con toda la perfilería y luminarias listas para retirar en un solo lugar.",
            },
            {
              icon: Building2,
              title: "Obras y proyectos",
              text: "Arma listas completas con medidas y cantidades; por WhatsApp confirmamos disponibilidad real y aplicamos descuento según la cantidad.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="js-value-card border border-stone-300 bg-white p-6 space-y-3"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center bg-carbon-950 text-brand-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-carbon-950">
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

      {/* Preguntas frecuentes */}
      <HomeFaq />

      {/* Ubicación y horario (contraste WCAG AA sobre slate-brand) */}
      <section className="dark-surface js-visit-section bg-slate-brand text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div className="js-visit-panel space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-ochre-300">
                Punto de venta en Santander
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold">
                Visítanos en Bucaramanga
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-white/95">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="h-5 w-5 text-ochre-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <a
                    href={BUSINESS_DEFAULTS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-ochre-300"
                  >
                    {settings.address}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock
                    className="h-5 w-5 text-ochre-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_DEFAULTS.hoursDisplay}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-5 w-5 text-ochre-300 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:+${settings.whatsappNumber}`}
                    className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-ochre-300"
                  >
                    Llamar: {settings.whatsappDisplay}
                  </a>
                </li>
                <li className="pt-1">
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        label: "Instagram",
                        href: settings.instagramUrl,
                        icon: InstagramIcon,
                      },
                      {
                        label: "Facebook",
                        href: BUSINESS_DEFAULTS.facebookUrl,
                        icon: FacebookIcon,
                      },
                      {
                        label: "TikTok",
                        href: BUSINESS_DEFAULTS.tiktokUrl,
                        icon: TikTokIcon,
                      },
                      {
                        label: "LinkedIn",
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
                          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-carbon-950/40 px-3 text-xs font-semibold text-white transition-colors hover:border-ochre-300 hover:bg-carbon-950/70 hover:text-ochre-300"
                        >
                          <Icon className="h-4 w-4 text-ochre-300 shrink-0" />
                          <span>{social.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </li>
              </ul>
            </div>

            <div className="js-visit-panel border border-white/20 bg-carbon-950 p-6 sm:p-7 space-y-4">
              <h3 className="font-display text-2xl font-bold text-paper-50">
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
                  <a
                    href={BUSINESS_DEFAULTS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin
                      className="h-5 w-5 text-brand-500"
                      aria-hidden="true"
                    />
                    <span>Cómo llegar</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="js-visit-panel">
            <StoreMiniMap
              address={settings.address}
              businessName={settings.businessName}
              variant="compact"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
