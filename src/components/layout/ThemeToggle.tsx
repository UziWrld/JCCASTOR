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
 * Botón de cambio claro/oscuro con efecto circular "Dark Mode Wipe"
 * usando la View Transitions API (`document.startViewTransition`) y Web Animations API.
 * Respeta `prefers-reduced-motion` y degrada limpiamente en navegadores sin View Transitions.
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

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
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

    const rect = e.currentTarget.getBoundingClientRect();
    const x =
      e.clientX > 0 || e.clientY > 0
        ? e.clientX
        : rect.left + rect.width / 2;
    const y =
      e.clientX > 0 || e.clientY > 0
        ? e.clientY
        : rect.top + rect.height / 2;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const root = document.documentElement;
    root.classList.add("theme-wiping");

    const transition = doc.startViewTransition(() => {
      commitTheme();
    });

    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Si la transición fue cancelada (p. ej. doble clic rápido), ignorar sin error
      });

    transition.finished.finally(() => {
      root.classList.remove("theme-wiping");
      // Sincroniza estado por si se cambió muy rápido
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
        "inline-flex h-11 w-11 shrink-0 items-center justify-center border border-graphite-700 bg-graphite-900 text-ochre-300 transition-colors hover:border-brand-500 hover:text-paper-50 cursor-pointer",
        className,
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-brand-500" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
