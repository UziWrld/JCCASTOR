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
  tag: string;
  title: string;
  metric: string;
  description: string;
  bullets: string[];
  href: string;
  cta: string;
}

const STEPS: LayerStep[] = [
  {
    code: "01",
    tag: "Cubierta interior",
    title: "Cielorraso PVC 8 mm + Cornisa",
    metric: "1.50 m² / panel · Cámara térmica",
    description:
      "Láminas machihembradas de doble pared sobre perfilería liviana. Aíslan el calor, eliminan manchas de humedad y nunca requieren pintura.",
    bullets: [
      "Instalación limpia en estructura omega/ángulo",
      "Acabados blanco mate, brillante y vetas madera",
    ],
    href: "/categoria/techos-pvc",
    cta: "Ver techos en PVC",
  },
  {
    code: "02",
    tag: "Luz integrada",
    title: "Iluminación LED Ultradelgada",
    metric: "18 W / 24 W · Driver incluido",
    description:
      "Paneles redondos de incrustar y perfiles lineales diseñados para cámaras de baja altura en techos de PVC con encendido instantáneo.",
    bullets: [
      "Luz fría 6500K o cálida 3000K sin parpadeo",
      "Corte limpio directo sobre el panel de PVC",
    ],
    href: "/categoria/iluminacion",
    cta: "Ver iluminación LED",
  },
  {
    code: "03",
    tag: "Muros arquitectónicos",
    title: "Paredes WPC Fluted & Mármol UV",
    metric: "Listón 2.90 m · Lámina 1.22 × 2.44 m",
    description:
      "Combina textura acanalada tipo madera con láminas UV de alto brillo impermeables para salas, muros de TV, recepciones, cocinas y baños.",
    bullets: [
      "Fijación oculta con grapas y adhesivo de montaje",
      "Perfilería de aluminio anodizado para remates exactos",
    ],
    href: "/categoria/paredes",
    cta: "Ver revestimientos de pared",
  },
  {
    code: "04",
    tag: "Superficie de alto tráfico",
    title: "Piso SPC Clic 4 mm + Manta EVA",
    metric: "2.20 m² / caja · 100% impermeable",
    description:
      "Núcleo mineral rígido con sistema clic sin pegantes sobre piso existente nivelado. Incluye base acústica EVA para pisada silenciosa.",
    bullets: [
      "Resistente a agua, mascotas y tráfico comercial",
      "Zócalos y perfiles de transición coordinados",
    ],
    href: "/categoria/pisos",
    cta: "Ver pisos SPC",
  },
];

export function AnatomyShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { isDesktop, reduceMotion } =
            (context.conditions as GsapConditions | undefined) ?? {};

          if (reduceMotion) {
            gsap.set([".iso-layer", ".anatomy-step-card", ".anatomy-progress"], {
              clearProps: "all",
            });
            return;
          }

          // Respiración cálida continua en el haz LED en cualquier dispositivo
          gsap.to(".iso-led-glow", {
            autoAlpha: 0.72,
            scale: 1.12,
            transformOrigin: "center center",
            duration: 2.1,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });

          if (!isDesktop) {
            // Tablet & Móvil: flotación suave + entradas visibles al hacer scroll
            gsap.to(".iso-stack-float", {
              y: -7,
              duration: 3.1,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            });

            gsap.from(".iso-layer", {
              y: -26,
              autoAlpha: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: ".iso-card",
                start: "top 85%",
                once: true,
              },
            });

            gsap.set(".anatomy-step-card", { autoAlpha: 0, y: 24 });
            ScrollTrigger.batch(".anatomy-step-card", {
              interval: 0.08,
              batchMax: 2,
              start: "top 88%",
              once: true,
              onEnter: (batch) => {
                gsap.to(batch, {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.55,
                  stagger: 0.1,
                  ease: "power2.out",
                  overwrite: true,
                });
              },
            });
            return;
          }

          // Desktop: despiece isométrico guiado por scroll con pin + scrub
          gsap.set(".anatomy-progress", {
            scaleY: 0.25,
            transformOrigin: "top center",
          });
          gsap.set(".iso-layer-0", { y: 0, autoAlpha: 1 });
          gsap.set(".iso-layer-1", { y: 24, autoAlpha: 0.35 });
          gsap.set(".iso-layer-2", { y: 36, autoAlpha: 0.3 });
          gsap.set(".iso-layer-3", { y: 48, autoAlpha: 0.25 });

          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=1500",
              pin: true,
              scrub: 0.65,
              onUpdate(self) {
                const idx = Math.min(
                  STEPS.length - 1,
                  Math.floor(self.progress * STEPS.length),
                );
                setActiveIndex(idx);
              },
            },
          });

          tl.to(".anatomy-progress", { scaleY: 0.5, ease: "none" }, 0)
            .to(".iso-layer-0", { y: -24, autoAlpha: 0.55 }, 0)
            .to(".iso-layer-1", { y: -4, autoAlpha: 1, scale: 1.03 }, 0);

          tl.to(".anatomy-progress", { scaleY: 0.75, ease: "none" }, 1)
            .to(".iso-layer-1", { y: -18, autoAlpha: 0.5, scale: 1 }, 1)
            .to(".iso-layer-2", { y: 0, autoAlpha: 1, scale: 1.03 }, 1);

          tl.to(".anatomy-progress", { scaleY: 1, ease: "none" }, 2)
            .to(".iso-layer-2", { y: -14, autoAlpha: 0.55, scale: 1 }, 2)
            .to(".iso-layer-3", { y: 6, autoAlpha: 1, scale: 1.03 }, 2)
            .to(
              [".iso-layer-0", ".iso-layer-1", ".iso-layer-2", ".iso-layer-3"],
              { autoAlpha: 1, stagger: 0.04 },
              2.6,
            );
        },
        sectionRef,
      );
    },
    { scope: sectionRef },
  );

  // Interacción táctil / click para móvil, tablet y desktop
  const handleSelectStep = contextSafe((idx: number) => {
    setActiveIndex(idx);
    if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
    if (window.matchMedia(GSAP_MEDIA.isDesktop).matches) return;

    for (let i = 0; i < STEPS.length; i += 1) {
      const isActive = i === idx;
      gsap.to(`.iso-layer-${i}`, {
        autoAlpha: isActive ? 1 : 0.35,
        y: isActive ? -6 : 0,
        scale: isActive ? 1.03 : 1,
        transformOrigin: "center center",
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  return (
    <section
      id="anatomia-obra"
      ref={sectionRef}
      className="dark-surface bg-carbon-950 text-paper-50 border-y border-graphite-700"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ochre-500">
              Sistema constructivo en seco
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-paper-50">
              Anatomía de una remodelación en PVC
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-300 max-w-md">
            Cuatro capas compatibles entre sí que reducen tiempos de obra, evitan escombros y resisten el clima húmedo. Toca cada capa para inspeccionarla.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Diagrama isométrico en despiece */}
          <div className="min-w-0 lg:col-span-5">
            <div className="iso-card relative mx-auto max-w-md lg:max-w-none rounded-xl border border-graphite-700 bg-graphite-900 p-4 sm:p-6 shadow-2xl">
              {/* Riel lateral de progreso (desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-3 top-6 bottom-6 w-1 rounded-full bg-graphite-700 overflow-hidden"
              >
                <div className="anatomy-progress h-full w-full bg-brand-500" />
              </div>

              <div className="iso-stack-float">
                <svg
                  viewBox="0 0 580 480"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Despiece isométrico de capas: techo PVC, luminaria LED, paneles de pared WPC/UV y piso SPC"
                >
                  {/* Capa 01: Cielorraso PVC 8mm */}
                  <g
                    className="iso-layer iso-layer-0 cursor-pointer"
                    style={{ willChange: "transform, opacity" }}
                    onClick={() => handleSelectStep(0)}
                  >
                    <polygon
                      points="260,34 456,112 260,190 64,112"
                      fill="#E9E8E4"
                      stroke="#E86A17"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="113"
                      y1="92"
                      x2="309"
                      y2="170"
                      stroke="#C5C4BE"
                      strokeWidth="2"
                    />
                    <line
                      x1="162"
                      y1="73"
                      x2="358"
                      y2="151"
                      stroke="#C5C4BE"
                      strokeWidth="2"
                    />
                    <line
                      x1="211"
                      y1="53"
                      x2="407"
                      y2="131"
                      stroke="#C5C4BE"
                      strokeWidth="2"
                    />
                    <text
                      x="470"
                      y="116"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="16"
                      fontWeight="700"
                      fill="#E86A17"
                    >
                      01 TECHO
                    </text>
                  </g>

                  {/* Capa 02: Iluminación LED */}
                  <g
                    className="iso-layer iso-layer-1 cursor-pointer"
                    style={{ willChange: "transform, opacity" }}
                    onClick={() => handleSelectStep(1)}
                  >
                    <ellipse
                      className="iso-led-glow"
                      cx="260"
                      cy="198"
                      rx="115"
                      ry="44"
                      fill="#E86A17"
                      opacity="0.28"
                    />
                    <ellipse
                      cx="260"
                      cy="192"
                      rx="66"
                      ry="26"
                      fill="#14161A"
                      stroke="#F8F8F7"
                      strokeWidth="3"
                    />
                    <ellipse cx="260" cy="192" rx="52" ry="19" fill="#FFF7DE" />
                    <text
                      x="470"
                      y="198"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="16"
                      fontWeight="700"
                      fill="#F8F8F7"
                    >
                      02 LED
                    </text>
                  </g>

                  {/* Capa 03: Pared WPC & Mármol UV */}
                  <g
                    className="iso-layer iso-layer-2 cursor-pointer"
                    style={{ willChange: "transform, opacity" }}
                    onClick={() => handleSelectStep(2)}
                  >
                    <polygon
                      points="88,252 256,186 256,286 88,352"
                      fill="#ECEBE7"
                      stroke="#2B4C65"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M105,286 Q175,250 242,265"
                      stroke="#8D959F"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <polygon
                      points="264,186 432,252 432,352 264,286"
                      fill="#8C5429"
                      stroke="#C68A38"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="296"
                      y1="199"
                      x2="296"
                      y2="299"
                      stroke="#3B200D"
                      strokeWidth="4"
                    />
                    <line
                      x1="330"
                      y1="212"
                      x2="330"
                      y2="312"
                      stroke="#3B200D"
                      strokeWidth="4"
                    />
                    <line
                      x1="364"
                      y1="225"
                      x2="364"
                      y2="325"
                      stroke="#3B200D"
                      strokeWidth="4"
                    />
                    <line
                      x1="398"
                      y1="238"
                      x2="398"
                      y2="338"
                      stroke="#3B200D"
                      strokeWidth="4"
                    />
                    <text
                      x="470"
                      y="288"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="16"
                      fontWeight="700"
                      fill="#C68A38"
                    >
                      03 PARED
                    </text>
                  </g>

                  {/* Capa 04: Piso SPC Clic 4mm */}
                  <g
                    className="iso-layer iso-layer-3 cursor-pointer"
                    style={{ willChange: "transform, opacity" }}
                    onClick={() => handleSelectStep(3)}
                  >
                    <polygon
                      points="260,318 456,392 260,466 64,392"
                      fill="#7E5939"
                      stroke="#E86A17"
                      strokeWidth="2.5"
                    />
                    <line
                      x1="130"
                      y1="367"
                      x2="326"
                      y2="441"
                      stroke="#4C331E"
                      strokeWidth="2"
                    />
                    <line
                      x1="195"
                      y1="342"
                      x2="391"
                      y2="416"
                      stroke="#4C331E"
                      strokeWidth="2"
                    />
                    <line
                      x1="335"
                      y1="346"
                      x2="139"
                      y2="420"
                      stroke="#4C331E"
                      strokeWidth="1.8"
                    />
                    <text
                      x="470"
                      y="398"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="16"
                      fontWeight="700"
                      fill="#E86A17"
                    >
                      04 SPC
                    </text>
                  </g>
                </svg>
              </div>

              <div className="mt-2 flex items-center justify-between border-t border-graphite-700 pt-3 text-xs font-mono text-stone-400">
                <span>CAPA ACTIVA: {STEPS[activeIndex]?.code}</span>
                <span className="text-ochre-500">
                  {STEPS[activeIndex]?.tag}
                </span>
              </div>
            </div>
          </div>

          {/* Tarjetas técnicas sincronizadas */}
          <div className="min-w-0 lg:col-span-7 grid gap-3 sm:grid-cols-2">
            {STEPS.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <article
                  key={step.code}
                  onMouseEnter={() => handleSelectStep(idx)}
                  className={cn(
                    "anatomy-step-card flex flex-col justify-between rounded-lg border p-4 sm:p-5 transition-colors",
                    isCurrent
                      ? "border-brand-500 bg-graphite-900 shadow-lg"
                      : "border-graphite-700 bg-graphite-900/55 hover:border-stone-500",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={isCurrent}
                    onClick={() => handleSelectStep(idx)}
                    className="space-y-2.5 text-left w-full cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
                  >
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

                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-paper-50 leading-tight">
                      {step.title}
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
                  </button>

                  <div className="pt-4 mt-4 border-t border-graphite-700">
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
