import { useRef } from "react";
import { gsap, GSAP_MEDIA, useGSAP, type GsapConditions } from "@/lib/gsap";

const MARQUEE_ITEMS = [
  "Techos PVC 8 mm",
  "Paredes WPC Fluted",
  "Láminas Mármol UV",
  "Pisos SPC Clic 4 mm",
  "Iluminación LED",
  "Perfilería & Cornisas",
  "Venta al detal y por mayor",
  "Bucaramanga · Santander",
];

export function MaterialMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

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
            duration: 28,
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

  const handlePause = () => tweenRef.current?.timeScale(0.2);
  const handleResume = () => tweenRef.current?.timeScale(1);

  return (
    <div
      ref={containerRef}
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onTouchStart={handlePause}
      onTouchEnd={handleResume}
      aria-label="Líneas y servicios de PVC JC CASTOR"
      className="relative overflow-hidden border-b border-graphite-700 bg-graphite-900 py-3.5 text-paper-50 select-none"
    >
      {/* Degradados laterales */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-graphite-900 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-graphite-900 to-transparent"
      />

      <div
        className="js-marquee-track flex w-max items-center"
        style={{ willChange: "transform" }}
      >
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
    </div>
  );
}
