import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  gsap,
  GSAP_MEDIA,
  ScrollTrigger,
  useGSAP,
  type GsapConditions,
} from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface LayerStep {
  code: string;
  shortLabel: string;
  tag: string;
  title: string;
  metric: string;
  description: string;
  bullets: string[];
  href: string;
  cta: string;
  imageUrl: string;
  imageAlt: string;
}

const STEPS: LayerStep[] = [
  {
    code: "01",
    shortLabel: "Techo PVC",
    tag: "Cubierta interior",
    title: "Lámina PVC + Perfilería 5,95 m",
    metric: "Láminas PVC 5,95 m · Estructura galvanizada 2,44 m",
    description:
      "Láminas machihembradas de doble pared alveolar sobre estructura metálica galvanizada. Aíslan el calor, eliminan manchas de humedad y no requieren pintura.",
    bullets: [
      "Corte alveolar liviano con cámara térmica interior",
      "Cornisa, unión y perfil F de 5,95 m para menor desperdicio",
    ],
    href: "/categoria/techos-pvc",
    cta: "Ver techos en PVC",
    imageUrl: "/images/cat-techos.jpg",
    imageAlt:
      "Cielorraso arquitectónico en láminas PVC blanco y madera nogal con luminarias LED incrustadas y cornisa perimetral",
  },
  {
    code: "02",
    shortLabel: "LED",
    tag: "Luz integrada",
    title: "Paneles LED 12W · 18W · 24W & Pastel",
    metric: "Redondos y cuadrados · Desde $10.000",
    description:
      "Luminarias ultradelgadas de incrustar con resortes metálicos y driver compacto, pensadas para cámaras de baja altura en techos de PVC.",
    bullets: [
      "Formatos redondo, cuadrado y línea económica Pastel",
      "Instalación directa sobre el panel PVC sin parpadeo",
    ],
    href: "/categoria/iluminacion",
    cta: "Ver iluminación LED",
    imageUrl: "/images/cat-iluminacion.jpg",
    imageAlt:
      "Cielorraso moderno en PVC con paneles LED redondos incrustados e iluminación perimetral indirecta",
  },
  {
    code: "03",
    shortLabel: "Paredes",
    tag: "Muros arquitectónicos",
    title: "WPC Interior/Exterior · UV · Panel PS",
    metric: "WPC 2,90 m · UV 1,22 × 2,44 m · Rollos 60×3 m",
    description:
      "Combina textura acanalada tipo madera con láminas UV marmolizadas impermeables, panel PS liviano y perfilería de remate limpia.",
    bullets: [
      "Fijación oculta con anclajes o Pegante SJ de montaje",
      "Opciones para muros interiores, baños, cocinas y fachadas WPC",
    ],
    href: "/categoria/paredes",
    cta: "Ver revestimientos de pared",
    imageUrl: "/images/cat-paredes.jpg",
    imageAlt:
      "Muro focal moderno combinando listones WPC acanalados color nogal y lámina UV marmolizada brillante",
  },
  {
    code: "04",
    shortLabel: "Piso SPC",
    tag: "Alto tráfico",
    title: "Piso SPC Clic + Guarda Escoba",
    metric: "Caja 2,233 m² (nuevo 2 m²) · 100% impermeable",
    description:
      "Núcleo mineral rígido con sistema clic sin pegantes sobre piso existente nivelado, complementado con guarda escoba y perfil finalizador.",
    bullets: [
      "Resistente a agua, mascotas y tráfico comercial moderado",
      "Instalación limpia sin demolición ni pegantes húmedos",
    ],
    href: "/categoria/pisos",
    cta: "Ver pisos SPC",
    imageUrl: "/images/referencias/pisos/sp-01-instalado.jpg",
    imageAlt:
      "Sala moderna con Piso SPC clic en tono roble miel dorado instalado sin juntas húmedas",
  },
];

export function AnatomyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstImageRender = useRef(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Animación suave de entrada al hacer scroll (sin secuestro de scroll)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { reduceMotion: isReduced } =
            (context.conditions as GsapConditions | undefined) ?? {};

          if (isReduced) {
            gsap.set([".anatomy-reveal", ".anatomy-step-card"], {
              clearProps: "all",
              autoAlpha: 1,
            });
            return;
          }

          gsap.from(".anatomy-reveal", {
            y: 22,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
              fastScrollEnd: true,
            },
          });

          ScrollTrigger.refresh();
        },
        sectionRef,
      );
    },
    { scope: sectionRef },
  );

  // Transición limpia de imagen al cambiar de capa
  useGSAP(
    () => {
      if (firstImageRender.current) {
        firstImageRender.current = false;
        return;
      }
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.fromTo(
        ".js-anatomy-photo",
        { scale: 1.045, autoAlpha: 0.4 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 0.42,
          ease: "power2.out",
          overwrite: "auto",
        },
      );
    },
    { scope: sectionRef, dependencies: [activeIndex] },
  );

  const activeStep = STEPS[activeIndex] ?? STEPS[0]!;

  return (
    <section
      id="anatomia-obra"
      ref={sectionRef}
      className="dark-surface bg-carbon-950 text-paper-50 border-y border-graphite-700"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
        <div className="anatomy-reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ochre-500">
              Sistema constructivo en seco
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-paper-50 mt-1">
              Anatomía de una remodelación en PVC
            </h2>
          </div>
          <p className="text-sm text-stone-300 max-w-md leading-relaxed">
            Cuatro capas compatibles entre sí que reducen tiempos de obra,
            evitan escombros y resisten el clima húmedo. Selecciona cada capa
            para ver el acabado instalado.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: Fotografía arquitectónica real de la capa seleccionada */}
          <div className="anatomy-reveal min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-graphite-700 bg-graphite-900 shadow-2xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-graphite-900">
                <img
                  key={activeStep.code}
                  src={activeStep.imageUrl}
                  alt={activeStep.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="js-anatomy-photo h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-carbon-950/85 via-carbon-950/35 to-transparent"
                />

                {/* Etiqueta de capa discreta arriba a la izquierda */}
                <div className="pointer-events-none absolute left-3 top-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-3 py-1 font-mono text-[11px] font-bold text-carbon-950 shadow-sm">
                    CAPA {activeStep.code} · {activeStep.shortLabel.toUpperCase()}
                  </span>
                </div>

                {/* Pie sobre degradado oscuro con especificación real */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <p className="font-mono text-xs text-paper-50 drop-shadow-sm">
                    {activeStep.metric}
                  </p>
                </div>
              </div>

              {/* Pie técnico de la capa activa */}
              <div className="flex items-center justify-between gap-3 border-t border-graphite-700 bg-carbon-950/95 px-4 py-2 text-xs">
                <span className="font-mono text-stone-300">
                  ACABADO:{" "}
                  <strong className="text-paper-50">{activeStep.tag}</strong>
                </span>
                <Link
                  to={activeStep.href}
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-ochre-500 hover:text-brand-500"
                >
                  <span>Explorar</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Selector compacto de 4 capas SOLO en móvil/tablet debajo de la foto */}
            <div
              className="mt-3 grid grid-cols-4 gap-1.5 lg:hidden"
              role="group"
              aria-label="Seleccionar capa constructiva"
            >
              {STEPS.map((step, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={step.code}
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "flex min-h-12 flex-col items-center justify-center rounded-lg border px-1.5 py-2 text-center transition-colors cursor-pointer",
                      isCurrent
                        ? "border-brand-500 bg-brand-500 text-carbon-950"
                        : "border-graphite-700 bg-graphite-900 text-stone-300 hover:border-stone-500",
                    )}
                  >
                    <span className="font-mono text-[10px] font-bold leading-none opacity-85">
                      {step.code}
                    </span>
                    <span className="mt-1 text-[11px] font-bold leading-tight">
                      {step.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Móvil/Tablet: muestra SOLO la tarjeta activa debajo de la foto */}
          <div className="min-w-0 lg:hidden">
            <article className="rounded-xl border border-brand-500/80 bg-graphite-900 p-5 shadow-lg space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-7 items-center rounded bg-brand-500 px-2.5 font-mono text-xs font-bold text-carbon-950">
                  CAPA {activeStep.code}
                </span>
                <span className="text-[11px] font-mono text-stone-400">
                  {activeStep.metric}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-paper-50 leading-tight">
                {activeStep.title}
              </h3>

              <p className="text-sm text-stone-300 leading-relaxed">
                {activeStep.description}
              </p>

              <ul className="space-y-1.5 pt-1">
                {activeStep.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 text-xs text-stone-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-ochre-500 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-graphite-700">
                <Link
                  to={activeStep.href}
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ochre-500 hover:text-brand-500"
                >
                  <span>{activeStep.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Desktop: las 4 tarjetas técnicas clicables en rejilla 2×2 (HTML5 válido sin <button> anidando headings) */}
          <div className="anatomy-reveal hidden lg:grid lg:col-span-7 gap-3.5 sm:grid-cols-2">
            {STEPS.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={step.code}
                  className={cn(
                    "anatomy-step-card relative flex flex-col justify-between rounded-xl border p-5 transition-all duration-200",
                    isCurrent
                      ? "border-brand-500 bg-graphite-900 shadow-lg ring-1 ring-brand-500/40"
                      : "border-graphite-700 bg-graphite-900/55 hover:border-stone-500",
                  )}
                >
                  <div className="space-y-2.5 text-left w-full">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex h-7 items-center rounded px-2 font-mono text-xs font-bold",
                          isCurrent
                            ? "bg-brand-500 text-carbon-950"
                            : "bg-carbon-950 text-ochre-500 border border-graphite-700",
                        )}
                      >
                        CAPA {step.code}
                      </span>
                      <span className="text-[11px] font-mono text-stone-400">
                        {step.metric}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-paper-50 leading-snug">
                      <button
                        type="button"
                        aria-pressed={isCurrent}
                        onClick={() => setActiveIndex(idx)}
                        className="text-left cursor-pointer after:absolute after:inset-0 after:z-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 rounded-sm"
                      >
                        {step.title}
                      </button>
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                      {step.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {step.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs text-stone-200"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-ochre-500 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 pt-4 mt-4 border-t border-graphite-700">
                    <Link
                      to={step.href}
                      className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ochre-500 hover:text-brand-500"
                    >
                      <span>{step.cta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
