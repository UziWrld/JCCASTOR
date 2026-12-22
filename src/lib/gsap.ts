import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Registro único a nivel de módulo (solo cliente) según gsap-react y gsap-plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    Flip,
    SplitText,
    DrawSVGPlugin,
    ScrollToPlugin,
  );
  gsap.defaults({
    ease: "power2.out",
    duration: 0.55,
  });
}

export const GSAP_MEDIA = {
  isDesktop: "(min-width: 1024px)",
  isMobile: "(max-width: 1023px)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
} as const;

export type GsapConditions = {
  isDesktop?: boolean;
  isMobile?: boolean;
  reduceMotion?: boolean;
};

export {
  gsap,
  useGSAP,
  ScrollTrigger,
  Flip,
  SplitText,
  DrawSVGPlugin,
  ScrollToPlugin,
};
