import { useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowDownRight, ArrowRight, Layers, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  gsap,
  GSAP_MEDIA,
  SplitText,
  useGSAP,
  type GsapConditions,
} from "@/lib/gsap";
import { cn } from "@/lib/utils";

type ZoneId = "all" | "techos" | "paredes" | "pisos" | "led";

interface ZoneSpec {
  id: ZoneId;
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
    spec: "Panel machihembrado 25 cm × 6.0 m (1.5 m²)",
    href: "/categoria/techos-pvc",
  },
  {
    id: "paredes",
    label: "WPC & UV",
    spec: "Listón 16 cm × 2.9 m · Lámina UV 1.22 × 2.44 m",
    href: "/categoria/paredes",
  },
  {
    id: "led",
    label: "LED",
    spec: "Paneles incrustados 18W/24W y perfiles lineales",
    href: "/categoria/iluminacion",
  },
  {
    id: "pisos",
    label: "Pisos SPC",
    spec: "Núcleo rígido 4 mm + manta EVA · Caja 2.2 m²",
    href: "/categoria/pisos",
  },
];

interface HeroShowroomProps {
  whatsappUrl: string;
  quoteDisclaimer: string;
  onExploreAnatomy?: () => void;
}

export function HeroShowroom({
  whatsappUrl,
  quoteDisclaimer,
  onExploreAnatomy,
}: HeroShowroomProps) {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const linesRef = useRef<HTMLSpanElement>(null);
  const [activeZone, setActiveZone] = useState<ZoneId>("all");

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { isDesktop, reduceMotion } =
            (context.conditions as GsapConditions | undefined) ?? {};

          if (reduceMotion) {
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

          // Movimiento sutil continuo de la retícula arquitectónica de fondo
          gsap.to(".hero-grid-bg", {
            x: 48,
            y: 48,
            duration: 18,
            ease: "none",
            repeat: -1,
          });

          // Titular con SplitText + autoSplit accesible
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
                stagger: 0.055,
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
                scale: 0.94,
                y: 28,
                autoAlpha: 0,
                duration: 0.85,
              },
              0.12,
            )
            .fromTo(
              ".cad-stroke",
              { drawSVG: "0% 0%" },
              {
                drawSVG: "0% 100%",
                duration: 1.25,
                stagger: 0.12,
                ease: "power2.inOut",
              },
              0.32,
            )
            .from(
              ".cad-label",
              {
                scale: 0.8,
                autoAlpha: 0,
                transformOrigin: "center center",
                duration: 0.45,
                stagger: 0.1,
                ease: "back.out(1.8)",
              },
              0.68,
            )
            .from(
              ".led-beam",
              {
                scaleX: 0,
                autoAlpha: 0,
                transformOrigin: "left center",
                duration: 0.7,
                stagger: 0.14,
              },
              0.48,
            )
            .from(
              ".hero-metric",
              {
                y: 18,
                autoAlpha: 0,
                stagger: 0.1,
                duration: 0.5,
              },
              0.52,
            );

          // Contadores numéricos animados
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

          // Animaciones continuas ambientales (respiración LED + flujo CAD + flotación sutil)
          gsap.to(".led-glow-pulse", {
            autoAlpha: 0.92,
            scaleY: 1.12,
            transformOrigin: "center top",
            duration: 2.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.to(".led-strip-pulse", {
            autoAlpha: 0.65,
            duration: 1.9,
            stagger: 0.35,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          gsap.fromTo(
            ".cad-pulse",
            { drawSVG: "0% 18%" },
            {
              drawSVG: "82% 100%",
              duration: 2.6,
              stagger: 0.4,
              ease: "none",
              repeat: -1,
            },
          );

          gsap.to(".stage-float", {
            y: -6,
            duration: 3.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          // Parallax suave al hacer scroll hacia abajo
          gsap.to(".hero-stage-card", {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });

          // Parallax 3D ligero con cursor solo en desktop
          let cleanupPointer: (() => void) | undefined;
          const stageEl = stageRef.current;
          if (isDesktop && stageEl) {
            const roomX = gsap.quickTo(".parallax-room", "x", {
              duration: 0.5,
              ease: "power3",
            });
            const roomY = gsap.quickTo(".parallax-room", "y", {
              duration: 0.5,
              ease: "power3",
            });
            const cadX = gsap.quickTo(".parallax-cad", "x", {
              duration: 0.35,
              ease: "power3",
            });
            const cadY = gsap.quickTo(".parallax-cad", "y", {
              duration: 0.35,
              ease: "power3",
            });

            const onMove = (e: PointerEvent) => {
              const rect = stageEl.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              const ny = (e.clientY - rect.top) / rect.height - 0.5;
              roomX(nx * -14);
              roomY(ny * -10);
              cadX(nx * 16);
              cadY(ny * 12);
            };

            const onLeave = () => {
              roomX(0);
              roomY(0);
              cadX(0);
              cadY(0);
            };

            stageEl.addEventListener("pointermove", onMove);
            stageEl.addEventListener("pointerleave", onLeave);
            cleanupPointer = () => {
              stageEl.removeEventListener("pointermove", onMove);
              stageEl.removeEventListener("pointerleave", onLeave);
            };
          }

          return () => {
            split.revert();
            cleanupPointer?.();
          };
        },
        heroRef,
      );
    },
    { scope: heroRef },
  );

  const handleSelectZone = contextSafe((zone: ZoneId) => {
    setActiveZone(zone);
    const allZones: Array<Exclude<ZoneId, "all">> = [
      "techos",
      "paredes",
      "led",
      "pisos",
    ];
    for (const z of allZones) {
      const dimmed = zone !== "all" && zone !== z;
      gsap.to(`.zone-${z}`, {
        autoAlpha: dimmed ? 0.22 : 1,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
    if (zone !== "all") {
      gsap.fromTo(
        `.zone-${zone}`,
        { scale: 0.985 },
        {
          scale: 1,
          transformOrigin: "50% 50%",
          duration: 0.42,
          ease: "back.out(2)",
          overwrite: "auto",
        },
      );
    }
  });

  const currentSpec = ZONES.find((z) => z.id === activeZone) ?? ZONES[0]!;

  return (
    <section
      ref={heroRef}
      className="dark-surface relative overflow-hidden bg-carbon-950 text-paper-50 border-b border-graphite-700"
    >
      {/* Retícula técnica arquitectónica de fondo animada */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute -inset-12 opacity-[0.08]"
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
              Al detal y por mayor
            </Badge>
            <Badge variant="dark" className="hero-badge">
              Bucaramanga, Santander
            </Badge>
          </div>

          <h1
            className="hero-headline font-display text-[2.2rem] sm:text-5xl lg:text-6xl font-bold uppercase leading-[1.03] tracking-tight text-paper-50"
            style={{ fontKerning: "none" }}
          >
            Materiales de remodelación en{" "}
            <span className="text-brand-500">PVC</span> listos para tu obra
          </h1>

          <p className="hero-copy text-sm sm:text-base lg:text-lg text-stone-300 max-w-xl leading-relaxed">
            Techos machihembrados, paredes WPC acanaladas, láminas tipo mármol UV, pisos SPC clic, iluminación LED y perfilería. Calcula tu metraje con desperdicio y envía tu cotización directo por WhatsApp.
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
                  <Layers className="h-4 w-4 text-ochre-500" aria-hidden="true" />
                  <span>Anatomía de obra</span>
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

        {/* Columna Showroom Interactivo */}
        <div className="min-w-0 lg:col-span-6">
          <div className="stage-float">
            <div
              ref={stageRef}
              className="hero-stage-card overflow-hidden rounded-xl border border-graphite-700 bg-graphite-900 shadow-2xl"
              style={{ willChange: "transform" }}
            >
              {/* Escena SVG arquitectónica multicapa con cotas DrawSVG */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1014]">
                <svg
                  viewBox="0 0 1200 750"
                  className="h-full w-full"
                  role="img"
                  aria-label="Corte arquitectónico interactivo de ambiente remodelado con techo PVC, paredes WPC y mármol UV, iluminación LED y piso SPC"
                >
                  <defs>
                    <linearGradient
                      id="jc-wood"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="400"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#A66531" />
                      <stop offset="1" stopColor="#5C3416" />
                    </linearGradient>
                    <linearGradient id="jc-marble" x1="0" y1="0" x2="1" y2="1">
                      <stop stopColor="#F1F0EC" />
                      <stop offset="1" stopColor="#C8CDD3" />
                    </linearGradient>
                    <linearGradient
                      id="jc-glow"
                      x1="600"
                      y1="80"
                      x2="600"
                      y2="430"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#E86A17" stopOpacity="0.34" />
                      <stop offset="1" stopColor="#E86A17" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <g
                    className="parallax-room"
                    style={{ willChange: "transform" }}
                  >
                    {/* Paredes laterales */}
                    <polygon
                      points="0,0 200,250 200,585 0,750"
                      fill="#171B22"
                    />
                    <polygon
                      points="1200,0 1000,250 1000,585 1200,750"
                      fill="#13171D"
                    />

                    {/* ZONA: TECHOS PVC */}
                    <g className="zone-techos">
                      <polygon
                        points="0,0 1200,0 1000,250 200,250"
                        fill="#2B1C12"
                      />
                      <path
                        d="M120,0 L260,250 M240,0 L350,250 M360,0 L440,250 M480,0 L530,250 M600,0 L620,250 M720,0 L710,250 M840,0 L800,250 M960,0 L890,250 M1080,0 L980,250"
                        stroke="#C68A38"
                        strokeWidth="4.5"
                        opacity="0.52"
                      />
                      <rect
                        x="200"
                        y="244"
                        width="800"
                        height="10"
                        fill="#E86A17"
                        opacity="0.9"
                      />
                    </g>

                    {/* ZONA: PAREDES WPC + MÁRMOL UV */}
                    <g className="zone-paredes">
                      <rect
                        x="200"
                        y="254"
                        width="800"
                        height="331"
                        fill="#1D222A"
                      />
                      <rect
                        x="218"
                        y="254"
                        width="438"
                        height="331"
                        fill="url(#jc-marble)"
                      />
                      <path
                        d="M236,315 Q360,280 480,375 T650,490"
                        stroke="#87909B"
                        strokeWidth="3.5"
                        fill="none"
                        opacity="0.65"
                      />
                      <path
                        d="M220,455 Q385,405 540,510 T655,568"
                        stroke="#C68A38"
                        strokeWidth="2.5"
                        fill="none"
                        opacity="0.55"
                      />
                      <rect
                        x="662"
                        y="254"
                        width="320"
                        height="331"
                        fill="url(#jc-wood)"
                      />
                      <g stroke="#361C0B" strokeWidth="7">
                        <line x1="690" y1="254" x2="690" y2="585" />
                        <line x1="720" y1="254" x2="720" y2="585" />
                        <line x1="750" y1="254" x2="750" y2="585" />
                        <line x1="780" y1="254" x2="780" y2="585" />
                        <line x1="810" y1="254" x2="810" y2="585" />
                        <line x1="840" y1="254" x2="840" y2="585" />
                        <line x1="870" y1="254" x2="870" y2="585" />
                        <line x1="900" y1="254" x2="900" y2="585" />
                        <line x1="930" y1="254" x2="930" y2="585" />
                        <line x1="960" y1="254" x2="960" y2="585" />
                      </g>
                    </g>

                    {/* ZONA: ILUMINACIÓN LED */}
                    <g className="zone-led">
                      <rect
                        className="led-glow-pulse"
                        x="220"
                        y="90"
                        width="760"
                        height="270"
                        fill="url(#jc-glow)"
                        opacity="0.55"
                      />
                      <polygon
                        className="led-beam led-strip-pulse"
                        points="280,96 920,96 905,113 295,113"
                        fill="#FFFDF7"
                      />
                      <polygon
                        className="led-beam led-strip-pulse"
                        points="345,175 855,175 845,188 355,188"
                        fill="#FFECC4"
                      />
                      <rect
                        className="led-beam led-strip-pulse"
                        x="656"
                        y="254"
                        width="7"
                        height="331"
                        fill="#E86A17"
                      />
                    </g>

                    {/* ZONA: PISOS SPC */}
                    <g className="zone-pisos">
                      <polygon
                        points="200,585 1000,585 1200,750 0,750"
                        fill="#353A43"
                      />
                      <path
                        d="M200,585 L0,750 M333,585 L200,750 M466,585 L400,750 M600,585 L600,750 M733,585 L800,750 M866,585 L1000,750 M1000,585 L1200,750"
                        stroke="#535A66"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M135,638 L1065,638 M65,696 L1135,696"
                        stroke="#252931"
                        strokeWidth="2.5"
                      />
                      <rect
                        x="200"
                        y="573"
                        width="800"
                        height="12"
                        fill="#0A0A0B"
                      />
                    </g>
                  </g>

                  {/* Capa CAD de cotas técnicas + pulsos de luz */}
                  <g
                    className="parallax-cad"
                    style={{ willChange: "transform" }}
                  >
                    <path
                      className="cad-stroke"
                      d="M218 286 L656 286"
                      stroke="#E86A17"
                      strokeWidth="3.5"
                      fill="none"
                    />
                    <path
                      className="cad-pulse"
                      d="M218 286 L656 286"
                      stroke="#FFD2B0"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      className="cad-stroke"
                      d="M664 286 L982 286"
                      stroke="#C68A38"
                      strokeWidth="3.5"
                      fill="none"
                    />
                    <path
                      className="cad-pulse"
                      d="M664 286 L982 286"
                      stroke="#FFE5B8"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      className="cad-stroke"
                      d="M174 254 L174 585"
                      stroke="#63A4D4"
                      strokeWidth="3.5"
                      fill="none"
                    />
                    <path
                      className="cad-stroke"
                      d="M250 668 L950 668"
                      stroke="#E86A17"
                      strokeWidth="3.5"
                      fill="none"
                    />
                    <path
                      className="cad-pulse"
                      d="M250 668 L950 668"
                      stroke="#FFD2B0"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      fill="none"
                    />

                    <g className="cad-label">
                      <rect
                        x="344"
                        y="266"
                        width="190"
                        height="38"
                        rx="6"
                        fill="#0A0A0B"
                        fillOpacity="0.9"
                        stroke="#E86A17"
                        strokeWidth="1.5"
                      />
                      <text
                        x="439"
                        y="292"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="19"
                        fontWeight="700"
                        fill="#F8F8F7"
                      >
                        UV 1.22×2.44m
                      </text>
                    </g>

                    <g className="cad-label">
                      <rect
                        x="742"
                        y="266"
                        width="162"
                        height="38"
                        rx="6"
                        fill="#0A0A0B"
                        fillOpacity="0.9"
                        stroke="#C68A38"
                        strokeWidth="1.5"
                      />
                      <text
                        x="823"
                        y="292"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="19"
                        fontWeight="700"
                        fill="#C68A38"
                      >
                        WPC 2.90m
                      </text>
                    </g>

                    <g className="cad-label">
                      <rect
                        x="500"
                        y="649"
                        width="200"
                        height="38"
                        rx="6"
                        fill="#0A0A0B"
                        fillOpacity="0.92"
                        stroke="#E86A17"
                        strokeWidth="1.5"
                      />
                      <text
                        x="600"
                        y="675"
                        textAnchor="middle"
                        fontFamily="JetBrains Mono, monospace"
                        fontSize="19"
                        fontWeight="700"
                        fill="#E86A17"
                      >
                        SPC CLIC 4MM
                      </text>
                    </g>
                  </g>
                </svg>
              </div>

              {/* Barra interactiva de capas / materiales */}
              <div className="border-t border-graphite-700 bg-carbon-950/95 p-3 sm:p-4 space-y-2.5">
                <div
                  className="flex flex-nowrap overflow-x-auto no-scrollbar gap-1.5 pb-0.5 sm:flex-wrap"
                  role="tablist"
                  aria-label="Inspeccionar zonas de materiales en PVC"
                >
                  {ZONES.map((z) => {
                    const active = activeZone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectZone(z.id)}
                        className={cn(
                          "min-h-11 shrink-0 rounded-md px-3 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap",
                          active
                            ? "bg-brand-500 text-carbon-950"
                            : "bg-graphite-900 text-stone-300 border border-graphite-700 hover:text-white hover:border-stone-500",
                        )}
                      >
                        {z.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col xs:flex-row sm:flex-row sm:items-center justify-between gap-2 text-xs">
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
      </div>
    </section>
  );
}
