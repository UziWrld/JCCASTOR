import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  LockOpen,
  MessageCircle,
  Snowflake,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SHOWROOM_PRESETS,
  type LedKelvin,
  type ShowroomPresetId,
  type ShowroomZoneId,
} from "@/lib/three/presets";
import {
  gsap,
  GSAP_MEDIA,
  SplitText,
  useGSAP,
  type GsapConditions,
} from "@/lib/gsap";
import { hasWebGLSupport } from "@/lib/three/webgl";
import { cn } from "@/lib/utils";

const HeroShowroom3D = lazy(
  () => import("@/components/home/HeroShowroom3D"),
);

interface ZoneSpec {
  id: ShowroomZoneId;
  label: string;
  spec: string;
  href: string;
}

const ZONES: ZoneSpec[] = [
  {
    id: "all",
    label: "Vista integral",
    spec: "Sistema completo en seco · Cero escombros",
    href: "/catalogo",
  },
  {
    id: "techos",
    label: "Techos PVC",
    spec: "Láminas PVC 5,95 m + Cornisa, Unión y Perfil F",
    href: "/categoria/techos-pvc",
  },
  {
    id: "paredes",
    label: "WPC & UV",
    spec: "WPC interior/exterior 2,90 m · UV 1,22 × 2,44 m",
    href: "/categoria/paredes",
  },
  {
    id: "led",
    label: "LED",
    spec: "Paneles 12W, 18W, 24W (redondos, cuadrados y Pastel)",
    href: "/categoria/iluminacion",
  },
  {
    id: "pisos",
    label: "Pisos SPC",
    spec: "Caja 2,0 m² + Guarda Escoba y Finalizador",
    href: "/categoria/pisos",
  },
];

const PRESET_LIST = Object.values(SHOWROOM_PRESETS);

interface HeroShowroomProps {
  whatsappUrl: string;
  quoteDisclaimer: string;
  onExploreAnatomy?: () => void;
}

function ShowroomFallbackImage() {
  return (
    <div className="relative h-full w-full bg-[#0C0E12]">
      <img
        src="/images/cat-paredes.jpg"
        alt="Ambiente arquitectónico remodelado con paredes WPC acanaladas, lámina Mármol UV e iluminación LED"
        width={960}
        height={720}
        fetchPriority="high"
        className="h-full w-full object-cover opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-carbon-950/70 via-transparent to-carbon-950/30" />
    </div>
  );
}

export function HeroShowroom({
  whatsappUrl,
  quoteDisclaimer,
  onExploreAnatomy,
}: HeroShowroomProps) {
  const heroRef = useRef<HTMLElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<HTMLSpanElement>(null);
  const stylesStripRef = useRef<HTMLDivElement>(null);
  const [activeZone, setActiveZone] = useState<ShowroomZoneId>("all");
  const [presetId, setPresetId] = useState<ShowroomPresetId>("nogal");
  const [ledKelvin, setLedKelvin] = useState<LedKelvin>("3000K");
  const [canRender3D] = useState(() => hasWebGLSupport());
  const [is3DLocked, setIs3DLocked] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(pointer: coarse)").matches
      : false,
  );
  const [stylesScrollState, setStylesScrollState] = useState({
    left: false,
    right: true,
  });
  const [reduceMotion, setReduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia(GSAP_MEDIA.reduceMotion).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(GSAP_MEDIA.reduceMotion);
    const onChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Permite desplazar la tira de estilos en escritorio con rueda del ratón y actualiza las flechas ‹ ›
  useEffect(() => {
    const el = stylesStripRef.current;
    if (!el) return;

    const syncScrollState = () => {
      const maxLeft = el.scrollWidth - el.clientWidth;
      setStylesScrollState({
        left: el.scrollLeft > 4,
        right: maxLeft > 4 && el.scrollLeft < maxLeft - 4,
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxLeft = el.scrollWidth - el.clientWidth;
      if (maxLeft <= 2) return;
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = el.scrollLeft >= maxLeft - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
      syncScrollState();
    };

    syncScrollState();
    el.addEventListener("scroll", syncScrollState, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncScrollState)
        : null;
    ro?.observe(el);

    return () => {
      el.removeEventListener("scroll", syncScrollState);
      el.removeEventListener("wheel", onWheel);
      ro?.disconnect();
    };
  }, []);

  const scrollStylesBy = (direction: -1 | 1) => {
    const el = stylesStripRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * 220,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { reduceMotion: isReduced } =
            (context.conditions as GsapConditions | undefined) ?? {};

          if (isReduced) {
            gsap.set(
              [
                ".hero-badge",
                ".hero-copy",
                ".hero-cta",
                ".hero-metric",
                ".hero-stage-card",
              ],
              { clearProps: "all", autoAlpha: 1 },
            );
            return;
          }

          gsap.to(".hero-grid-bg", {
            x: 48,
            y: 48,
            duration: 20,
            ease: "none",
            repeat: -1,
          });

          const split = SplitText.create(".hero-headline", {
            type: "lines,words",
            mask: "lines",
            aria: "auto",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.words, {
                yPercent: 115,
                autoAlpha: 0,
                duration: 0.78,
                stagger: 0.05,
                ease: "power3.out",
              });
            },
          });

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
          });

          tl.from(".hero-badge", {
            y: -14,
            autoAlpha: 0,
            stagger: 0.1,
            duration: 0.5,
          })
            .from(
              ".hero-copy",
              {
                y: 22,
                autoAlpha: 0,
                duration: 0.65,
              },
              0.24,
            )
            .from(
              ".hero-cta",
              {
                y: 18,
                autoAlpha: 0,
                stagger: 0.09,
                duration: 0.55,
              },
              0.38,
            )
            .from(
              ".hero-stage-card",
              {
                scale: 0.95,
                y: 26,
                autoAlpha: 0,
                duration: 0.82,
              },
              0.12,
            )
            .from(
              ".hero-metric",
              {
                y: 18,
                autoAlpha: 0,
                stagger: 0.1,
                duration: 0.5,
              },
              0.5,
            );

          const counterObj = { pct: 0, lines: 0 };
          gsap.to(counterObj, {
            pct: 100,
            lines: 5,
            duration: 1.35,
            delay: 0.45,
            ease: "power2.out",
            onUpdate() {
              if (percentRef.current) {
                percentRef.current.textContent = `${Math.round(counterObj.pct)}%`;
              }
              if (linesRef.current) {
                linesRef.current.textContent = `${Math.round(counterObj.lines)} líneas`;
              }
            },
          });

          gsap.to(".hero-stage-card", {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          return () => {
            split.revert();
          };
        },
        heroRef,
      );
    },
    { scope: heroRef },
  );

  const currentSpec = ZONES.find((z) => z.id === activeZone) ?? ZONES[0]!;

  return (
    <section
      ref={heroRef}
      className="dark-surface relative overflow-hidden bg-carbon-950 text-paper-50 border-b border-graphite-700"
    >
      {/* Retícula técnica arquitectónica de fondo animada */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute -inset-12 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F8F8F7 1px, transparent 1px), linear-gradient(to bottom, #F8F8F7 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-12 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        {/* Columna editorial */}
        <div className="min-w-0 lg:col-span-6 space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="hero-badge">
              Catálogo oficial PVC
            </Badge>
            <Badge variant="dark" className="hero-badge">
              Bucaramanga, Santander
            </Badge>
          </div>

          <h1
            className="hero-headline font-display text-[2rem] sm:text-[2.75rem] lg:text-[3.35rem] font-bold leading-[1.06] tracking-tight text-paper-50"
            style={{ fontKerning: "none" }}
          >
            Materiales de remodelación en{" "}
            <span className="text-brand-500">PVC</span> listos para tu obra
          </h1>

          <p className="hero-copy text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed">
            Techos machihembrados, paredes WPC acanaladas, láminas tipo mármol
            UV, pisos SPC clic, iluminación LED y perfilería. Calcula tu metraje
            con desperdicio y envía tu cotización directo por WhatsApp.
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
            <div className="hero-cta w-full sm:w-auto">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link to="/catalogo">
                  <span>Explorar catálogo</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <div className="hero-cta w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                variant="outlineDark"
                className="w-full sm:w-auto"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle
                    className="h-5 w-5 text-brand-500"
                    aria-hidden="true"
                  />
                  <span>Cotizar por WhatsApp</span>
                </a>
              </Button>
            </div>

            {onExploreAnatomy && (
              <div className="hero-cta w-full sm:w-auto">
                <Button
                  type="button"
                  size="lg"
                  variant="ghostDark"
                  onClick={onExploreAnatomy}
                  className="w-full sm:w-auto border border-graphite-700/80"
                >
                  <Layers
                    className="h-4 w-4 text-ochre-500"
                    aria-hidden="true"
                  />
                  <span>Inspeccionar capas</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            )}
          </div>

          {/* Métricas técnicas con contadores animados */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 border-t border-graphite-700 pt-5">
            <div className="hero-metric">
              <div className="font-display text-xl sm:text-3xl font-bold text-ochre-500 tabular-nums">
                <span ref={percentRef}>100%</span>
              </div>
              <div className="text-[11px] sm:text-xs text-stone-300 leading-snug">
                Resistente a humedad
              </div>
            </div>
            <div className="hero-metric">
              <div className="font-display text-xl sm:text-3xl font-bold text-ochre-500 tabular-nums">
                <span ref={linesRef}>5 líneas</span>
              </div>
              <div className="text-[11px] sm:text-xs text-stone-300 leading-snug">
                Acabados arquitectónicos
              </div>
            </div>
            <div className="hero-metric">
              <div className="font-display text-xl sm:text-3xl font-bold text-ochre-500">
                Obra seca
              </div>
              <div className="text-[11px] sm:text-xs text-stone-300 leading-snug">
                Instalación rápida y limpia
              </div>
            </div>
          </div>

          <p className="hero-copy text-xs text-stone-400">{quoteDisclaimer}</p>
        </div>

        {/* Columna Showroom 3D Interactivo (vista frontal por defecto + candado compacto) */}
        <div className="min-w-0 lg:col-span-6">
          <div className="hero-stage-card overflow-hidden border border-graphite-700 bg-graphite-900 shadow-2xl">
            {/* Escenario WebGL 3D despejado */}
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#0C0E12]">
              {canRender3D ? (
                <Suspense fallback={<ShowroomFallbackImage />}>
                  <HeroShowroom3D
                    activeZone={activeZone}
                    presetId={presetId}
                    ledKelvin={ledKelvin}
                    reduceMotion={reduceMotion}
                    interactiveTouch={!is3DLocked}
                  />
                </Suspense>
              ) : (
                <ShowroomFallbackImage />
              )}

              {/* Control de giro 3D con etiqueta clara (bloqueado por defecto en táctil para no frenar el scroll) */}
              {canRender3D && (
                <button
                  type="button"
                  onClick={() => setIs3DLocked((v) => !v)}
                  aria-pressed={!is3DLocked}
                  aria-label={
                    is3DLocked
                      ? "Activar giro 3D táctil"
                      : "Bloquear giro 3D para deslizar la página"
                  }
                  className={cn(
                    "absolute right-3 top-3 inline-flex min-h-11 items-center gap-1.5 border px-3 text-xs font-semibold backdrop-blur-sm transition-colors cursor-pointer",
                    is3DLocked
                      ? "border-brand-500 bg-brand-500 text-carbon-950 hover:bg-brand-600"
                      : "border-graphite-700/90 bg-carbon-950/80 text-paper-50 hover:border-brand-500 hover:text-brand-500",
                  )}
                >
                  {is3DLocked ? (
                    <>
                      <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Girar 3D</span>
                    </>
                  ) : (
                    <>
                      <LockOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Bloquear 3D</span>
                    </>
                  )}
                </button>
              )}
            </div>

            {/* Panel de controles ordenado debajo del 3D */}
            <div className="border-t border-graphite-700 bg-carbon-950/95 p-3.5 sm:p-4 space-y-3">
              {/* Fila 1: Etiqueta de estilos + flechas escritorio + temperatura LED */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-stone-400">
                    Estilos ({PRESET_LIST.length})
                  </span>
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => scrollStylesBy(-1)}
                      disabled={!stylesScrollState.left}
                      aria-label="Ver estilos anteriores"
                      className="inline-flex h-11 w-11 items-center justify-center border border-graphite-700 bg-graphite-900 text-paper-50 transition-colors hover:border-brand-500 hover:text-brand-500 disabled:opacity-35 disabled:hover:border-graphite-700 disabled:hover:text-paper-50 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollStylesBy(1)}
                      disabled={!stylesScrollState.right}
                      aria-label="Ver más estilos"
                      className="inline-flex h-11 w-11 items-center justify-center border border-graphite-700 bg-graphite-900 text-paper-50 transition-colors hover:border-brand-500 hover:text-brand-500 disabled:opacity-35 disabled:hover:border-graphite-700 disabled:hover:text-paper-50 cursor-pointer disabled:cursor-default"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setLedKelvin((k) => (k === "3000K" ? "6500K" : "3000K"))
                  }
                  aria-label={`Cambiar temperatura de luz LED (actual: ${ledKelvin})`}
                  className="inline-flex min-h-11 items-center gap-1.5 border border-graphite-700 bg-graphite-900 px-3 text-xs font-mono font-bold text-paper-50 transition-colors hover:border-brand-500 cursor-pointer"
                >
                  {ledKelvin === "3000K" ? (
                    <Sun
                      className="h-3.5 w-3.5 text-ochre-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <Snowflake
                      className="h-3.5 w-3.5 text-[#93C5FD]"
                      aria-hidden="true"
                    />
                  )}
                  <span>LED {ledKelvin}</span>
                </button>
              </div>

              {/* Fila 2: Carrusel compacto de estilos con muestras de color (desplazable con rueda, flechas o toque) */}
              <div className="relative">
                <div
                  ref={stylesStripRef}
                  data-lenis-prevent
                  className="flex flex-nowrap overflow-x-auto no-scrollbar overscroll-x-contain gap-2 pb-0.5 pr-7"
                  role="group"
                  aria-label="Combinación de acabados del showroom 3D"
                >
                  {PRESET_LIST.map((p) => {
                    const selected = p.id === presetId;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setPresetId(p.id)}
                        className={cn(
                          "inline-flex min-h-11 shrink-0 items-center gap-2 border px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                          selected
                            ? "border-brand-500 bg-brand-500 text-carbon-950 font-bold"
                            : "border-graphite-700 bg-graphite-900 text-stone-200 hover:border-stone-500 hover:text-white",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 shrink-0 rounded-full border",
                            selected
                              ? "border-carbon-950/40"
                              : "border-white/30",
                          )}
                          style={{
                            background: `linear-gradient(135deg, ${p.swatches[0]} 50%, ${p.swatches[1]} 50%)`,
                          }}
                        />
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-carbon-950 to-transparent"
                />
              </div>

              {/* Fila 3: Enfoque de cámara por zona */}
              <div className="relative">
                <div
                  className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 pb-0.5 pr-6 sm:pr-0 sm:flex-wrap"
                  role="group"
                  aria-label="Inspeccionar zonas de materiales en PVC"
                >
                  {ZONES.map((z) => {
                    const active = activeZone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveZone(z.id)}
                        className={cn(
                          "min-h-11 shrink-0 px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap border",
                          active
                            ? "border-paper-50 bg-paper-50 text-carbon-950 font-bold"
                            : "border-graphite-700 bg-graphite-900 text-stone-300 hover:text-white hover:border-stone-500",
                        )}
                      >
                        {z.label}
                      </button>
                    );
                  })}
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-carbon-950 to-transparent sm:hidden"
                />
              </div>

              {/* Fila 4: Ficha rápida y enlace a categoría */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-graphite-700/80 pt-2.5 text-xs">
                <span className="font-mono text-stone-300 leading-snug">
                  {currentSpec.spec}
                </span>
                <Link
                  to={currentSpec.href}
                  className="inline-flex min-h-11 shrink-0 items-center gap-1 font-semibold text-ochre-500 hover:text-brand-500"
                >
                  <span>Ver línea</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
