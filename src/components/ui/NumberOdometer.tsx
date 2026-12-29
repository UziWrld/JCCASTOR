import { cn } from "@/lib/utils";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

interface NumberOdometerProps {
  /** Texto numérico ya formateado (ej. "$ 134.000", "120", "6") */
  value: string;
  className?: string;
}

/**
 * Odómetro numérico mecánico en CSS puro (solo `transform: translateY` en GPU).
 * - Mantiene un texto limpio `sr-only` para lectores de pantalla.
 * - Respeta `prefers-reduced-motion` (`motion-reduce:transition-none`).
 * - Sin librerías extra de animación (cumple AGENTS.md Regla #8).
 */
export function NumberOdometer({ value, className }: NumberOdometerProps) {
  const chars = Array.from(value);
  const totalLen = chars.length;

  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {chars.map((char, idx) => {
          // Clave anclada desde la derecha para que unidades/decenas/centenas giren suavemente al cambiar longitud
          const posKey = `pos-${totalLen - idx}`;
          if (char >= "0" && char <= "9") {
            const digit = Number(char);
            return (
              <span
                key={posKey}
                className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-baseline"
              >
                <span
                  className="flex flex-col items-center will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    transform: `translate3d(0, -${digit * 10}%, 0)`,
                  }}
                >
                  {DIGITS.map((d) => (
                    <span
                      key={d}
                      className="flex h-[1.15em] items-center justify-center leading-none"
                    >
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            );
          }

          return (
            <span
              key={`sep-${posKey}-${char}`}
              className={char === " " ? "inline-block w-[0.28em]" : "inline-block leading-none"}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
