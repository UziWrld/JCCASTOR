import { useEffect } from "react";
import { useLocation } from "react-router";
import Lenis from "lenis";
import { gsap, GSAP_MEDIA, ScrollTrigger } from "@/lib/gsap";

/**
 * Scroll fluido global (Lenis) sincronizado con GSAP ScrollTrigger.
 * Se desactiva automáticamente con `prefers-reduced-motion` y en dispositivos táctiles puros
 * para preservar la física nativa de iOS/Android.
 */
export function SmoothScroll() {
  const { pathname } = useLocation();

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
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Re-sincroniza ScrollTrigger en cambios de ruta
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
