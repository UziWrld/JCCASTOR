import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import {
  applyThemeToDom,
  computeNextStoredTheme,
  getResolvedTheme,
  getStoredTheme,
  getThemeStorageKey,
  persistTheme,
  type ResolvedTheme,
} from "@/lib/theme";
import { GSAP_MEDIA } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
}

/**
 * Botón de cambio claro/oscuro con efecto arquitectónico "Diagonal Curtain Wipe"
 * vía View Transitions API (`document.startViewTransition`) + profundidad sutil en GPU:
 * - Claro → Oscuro: cortina diagonal rígida desde arriba-derecha hacia abajo-izquierda.
 * - Oscuro → Claro: cortina diagonal inversa desde abajo-izquierda hacia arriba-derecha.
 * - Respeta `prefers-reduced-motion` y degrada limpiamente sin View Transitions.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const [resolved, setResolved] = useState<ResolvedTheme>(() =>
    getResolvedTheme(),
  );

  useEffect(() => {
    applyThemeToDom(getStoredTheme());

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      setResolved(applyThemeToDom(getStoredTheme()));
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === getThemeStorageKey() || e.key === null) {
        setResolved(applyThemeToDom(getStoredTheme()));
      }
    };

    mq.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      mq.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleToggle = () => {
    const { nextStored, nextResolved } = computeNextStoredTheme();
    const prefersReduce = window.matchMedia(GSAP_MEDIA.reduceMotion).matches;

    const commitTheme = () => {
      persistTheme(nextStored);
      const applied = applyThemeToDom(nextStored);
      flushSync(() => {
        setResolved(applied);
      });
    };

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
        finished: Promise<void>;
      };
    };

    if (prefersReduce || typeof doc.startViewTransition !== "function") {
      commitTheme();
      return;
    }

    const root = document.documentElement;
    const goingDark = nextResolved === "dark";
    root.classList.add("theme-wiping");

    const transition = doc.startViewTransition(() => {
      commitTheme();
    });

    const duration = 680;
    const easing = "cubic-bezier(0.76, 0, 0.24, 1)";

    transition.ready
      .then(() => {
        // Cortina diagonal arquitectónica con inclinación constante del 18%
        const newClipKeyframes = goingDark
          ? [
              "polygon(100% 0%, 100% 0%, 118% 100%, 118% 100%)",
              "polygon(-18% 0%, 100% 0%, 118% 100%, 0% 100%)",
            ]
          : [
              "polygon(-18% 0%, -18% 0%, 0% 100%, 0% 100%)",
              "polygon(-18% 0%, 100% 0%, 118% 100%, 0% 100%)",
            ];

        root.animate(
          {
            clipPath: newClipKeyframes,
            transform: ["scale(1.015)", "scale(1)"],
          },
          {
            duration,
            easing,
            pseudoElement: "::view-transition-new(root)",
          },
        );

        // La vista saliente retrocede suavemente con profundidad
        root.animate(
          {
            transform: ["scale(1)", "scale(0.982)"],
            filter: goingDark
              ? ["brightness(1)", "brightness(0.84)"]
              : ["brightness(1)", "brightness(1.08)"],
          },
          {
            duration,
            easing,
            pseudoElement: "::view-transition-old(root)",
          },
        );
      })
      .catch(() => {
        // Ignora transiciones interrumpidas por doble clic rápido
      });

    transition.finished.finally(() => {
      root.classList.remove("theme-wiping");
      setResolved(nextResolved);
    });
  };

  const isDark = resolved === "dark";

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={isDark ? "Modo claro" : "Modo oscuro"}
      className={cn(
        "relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border border-graphite-700 bg-graphite-900 text-ochre-300 transition-[border-color,color,transform] duration-200 hover:border-brand-500 hover:text-paper-50 active:scale-95 cursor-pointer",
        className,
      )}
    >
      <Sun
        aria-hidden="true"
        className={cn(
          "absolute h-4 w-4 text-brand-500 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
          isDark
            ? "rotate-0 scale-100 opacity-100"
            : "-rotate-90 scale-50 opacity-0",
        )}
      />
      <Moon
        aria-hidden="true"
        className={cn(
          "absolute h-4 w-4 text-ochre-300 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
          isDark
            ? "rotate-90 scale-50 opacity-0"
            : "rotate-0 scale-100 opacity-100",
        )}
      />
    </button>
  );
}
