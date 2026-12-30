import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { gsap, GSAP_MEDIA, useGSAP, type GsapConditions } from "@/lib/gsap";

const MARQUEE_ITEMS = [
  "Láminas Cielo Raso PVC",
  "WPC Interior & Exterior",
  "UV Marmolizada 1,22 × 2,44 m",
  "Panel PS 14,5 × 2,90 m",
  "Rollos Adhesivos & WPC 60×3 m",
  "Piso SPC Clic · Caja 2,0 m²",
  "LED 12W · 18W · 24W & Pastel",
  "Estructura 2,44 m & Perfilería 5,95 m",
  "Pegante SJ · Tornillería · Anclajes",
  "Bucaramanga · Santander",
];

export function MaterialMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [paused, setPaused] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { reduceMotion } =
            (context.conditions as GsapConditions | undefined) ?? {};
          if (reduceMotion) {
            gsap.set(".js-marquee-track", { clearProps: "transform" });
            return;
          }

          tweenRef.current = gsap.to(".js-marquee-track", {
            xPercent: -50,
            duration: 30,
            ease: "none",
            repeat: -1,
          });

          return () => {
            tweenRef.current?.kill();
            tweenRef.current = null;
          };
        },
        containerRef,
      );
    },
    { scope: containerRef },
  );

  const handleHoverPause = () => {
    if (!paused) tweenRef.current?.timeScale(0);
  };
  const handleHoverResume = () => {
    if (!paused) tweenRef.current?.timeScale(1);
  };
  const handleTogglePause = () => {
    setPaused((prev) => {
      const next = !prev;
      tweenRef.current?.timeScale(next ? 0 : 1);
      return next;
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleHoverPause}
      onMouseLeave={handleHoverResume}
      onTouchStart={handleHoverPause}
      onTouchEnd={handleHoverResume}
      onTouchCancel={handleHoverResume}
      aria-label="Líneas y servicios de PVC JC CASTOR"
      className="relative overflow-hidden border-b border-graphite-700 bg-graphite-900 py-3 pr-14 text-paper-50 select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-16 bg-gradient-to-r from-graphite-900 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-12 z-10 w-10 sm:w-16 bg-gradient-to-l from-graphite-900 to-transparent"
      />

      <div className="js-marquee-track flex w-max items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
          >
            {MARQUEE_ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-3 whitespace-nowrap font-display text-sm sm:text-base font-bold uppercase tracking-wider text-stone-200"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-brand-500 shrink-0"
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Control WCAG 2.2.2 para pausar/reanudar la cinta */}
      <button
        type="button"
        onClick={handleTogglePause}
        aria-label={paused ? "Reanudar cinta de líneas" : "Pausar cinta de líneas"}
        aria-pressed={paused}
        className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 items-center justify-center rounded-md bg-graphite-900/95 text-stone-300 hover:text-paper-50 cursor-pointer"
      >
        {paused ? (
          <Play className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
