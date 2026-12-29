import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";
import Lenis from "lenis";
import { gsap, GSAP_MEDIA, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll fluido global (Lenis) sincronizado con GSAP ScrollTrigger.
 * - `allowNestedScroll: true` + `prevent` permiten que dropdowns, filtros y drawers scrolleen
 *   de forma nativa sin arrastrar la página de fondo.
 * - Al cambiar de ruta (`PUSH`/`REPLACE`), reinicia tanto Lenis como `window.scrollY` al tope.
 * - Se desactiva automáticamente con `prefers-reduced-motion` y en dispositivos táctiles puros.
 */
export function SmoothScroll() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduce = window.matchMedia(GSAP_MEDIA.reduceMotion).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduce || isCoarsePointer) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
      allowNestedScroll: true,
      prevent: (node) =>
        Boolean(
          node.closest(
            "[data-lenis-prevent], [data-radix-popper-content-wrapper], [role='dialog']",
          ),
        ),
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Resetea el scroll al tope en navegaciones nuevas (ej. entrar a un artículo)
  // y sincroniza Lenis con ScrollTrigger tras el renderizado de la nueva vista.
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (hash) return;

    const scrollToTop = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    if (navigationType !== "POP") {
      scrollToTop();
    }

    const rafId = window.requestAnimationFrame(() => {
      if (navigationType !== "POP") {
        scrollToTop();
      } else if (lenisRef.current) {
        lenisRef.current.scrollTo(window.scrollY, {
          immediate: true,
          force: true,
        });
      }
      lenisRef.current?.resize();
    });

    const timeoutId = window.setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [pathname, hash, navigationType]);

  return null;
}
