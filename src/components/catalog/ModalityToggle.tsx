import { useLayoutEffect, useRef } from "react";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { Flip, GSAP_MEDIA } from "@/lib/gsap";
import type { Modality } from "@/types/domain";
import { cn } from "@/lib/utils";

interface ModalityToggleProps {
  value?: Modality;
  onChange?: (m: Modality) => void;
  dark?: boolean;
  className?: string;
}

export function ModalityToggle({
  value,
  onChange,
  dark = false,
  className,
}: ModalityToggleProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const storeValue = useQuoteStore((s) => s.modality);
  const setStoreValue = useQuoteStore((s) => s.setModality);

  const current = value ?? storeValue;

  const handleSelect = (m: Modality) => {
    if (m === current) return;
    if (
      groupRef.current &&
      !window.matchMedia(GSAP_MEDIA.reduceMotion).matches
    ) {
      const pill = groupRef.current.querySelector(".js-modality-pill");
      if (pill) {
        flipStateRef.current = Flip.getState(pill);
      }
    }
    if (onChange) onChange(m);
    else setStoreValue(m);
  };

  useLayoutEffect(() => {
    const state = flipStateRef.current;
    if (!state || !groupRef.current) return;
    flipStateRef.current = null;
    const pill = groupRef.current.querySelector(".js-modality-pill");
    if (!pill) return;
    Flip.from(state, {
      targets: pill,
      duration: 0.28,
      ease: "power2.out",
    });
  }, [current]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label="Modalidad de precio"
      className={cn(
        "inline-flex rounded-md border p-1",
        dark
          ? "border-graphite-700 bg-graphite-900"
          : "border-stone-300 bg-stone-100",
        className,
      )}
    >
      {(
        [
          { id: "detal", label: "Al detal" },
          { id: "mayor", label: "Por mayor" },
        ] as const
      ).map((opt) => {
        const active = current === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => handleSelect(opt.id)}
            className={cn(
              "relative min-h-10 rounded-sm px-3.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap",
              active
                ? "text-carbon-950"
                : dark
                  ? "text-stone-300 hover:text-white"
                  : "text-carbon-950/80 hover:text-carbon-950",
            )}
          >
            {active && (
              <span
                data-flip-id="modality-pill"
                aria-hidden="true"
                className="js-modality-pill absolute inset-0 rounded-sm bg-brand-500"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
