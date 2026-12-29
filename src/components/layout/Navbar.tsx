import { useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, ClipboardList, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavbarSearch } from "@/components/catalog/NavbarSearch";
import { StoreStatusBadge } from "@/components/layout/StoreStatusBadge";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { useQuoteStore } from "@/features/quote/useQuoteStore";
import { gsap, GSAP_MEDIA, useGSAP, type GsapConditions } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { to: "/", label: "Inicio", end: true },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const prevCountRef = useRef<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const lineCount = useQuoteStore((s) => s.lines.length);
  const setQuoteOpen = useQuoteStore((s) => s.setOpen);

  useGSAP(
    () => {
      if (prevCountRef.current === null) {
        prevCountRef.current = lineCount;
        return;
      }
      if (prevCountRef.current === lineCount) return;
      prevCountRef.current = lineCount;

      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;

      gsap.fromTo(
        ".js-quote-badge",
        { scale: 1.45 },
        {
          scale: 1,
          duration: 0.42,
          ease: "back.out(2.4)",
          overwrite: "auto",
        },
      );
    },
    { scope: headerRef, dependencies: [lineCount] },
  );

  useGSAP(
    () => {
      if (!menuOpen) return;
      if (window.matchMedia(GSAP_MEDIA.reduceMotion).matches) return;
      gsap.from(".js-mobile-menu-item", {
        x: -12,
        autoAlpha: 0,
        duration: 0.25,
        stagger: 0.04,
        ease: "power2.out",
      });
    },
    { scope: headerRef, dependencies: [menuOpen] },
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        GSAP_MEDIA,
        (context) => {
          const { reduceMotion } =
            (context.conditions as GsapConditions | undefined) ?? {};
          if (reduceMotion) return;

          gsap.fromTo(
            ".js-scroll-progress",
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              transformOrigin: "left center",
              scrollTrigger: {
                start: 0,
                end: "max",
                scrub: 0.2,
              },
            },
          );
        },
        headerRef,
      );
    },
    { scope: headerRef },
  );

  return (
    <header
      ref={headerRef}
      className="dark-surface sticky top-0 z-40 bg-carbon-950/95 backdrop-blur text-paper-50 border-b border-graphite-700"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-brand-500 rounded-md group"
          aria-label="PVC JC CASTOR — Inicio"
        >
          <img
            src="/brand/jc-mark.png"
            alt=""
            aria-hidden="true"
            width={468}
            height={286}
            className="h-8 sm:h-10 w-auto transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-ochre-500">
              PVC
            </span>
            <span className="font-display text-base sm:text-xl font-bold tracking-tight text-brand-500 whitespace-nowrap">
              JC CASTOR
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors min-h-11 inline-flex items-center",
                  isActive
                    ? "text-brand-500 bg-graphite-900"
                    : "text-paper-50/90 hover:text-white hover:bg-graphite-900/70",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2.5">
          <NavbarSearch className="hidden md:block w-52 lg:w-64 xl:w-72" />

          <button
            type="button"
            onClick={() => {
              setMobileSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
            aria-expanded={mobileSearchOpen}
            aria-label="Buscar producto o código SKU"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-graphite-700 bg-graphite-900 text-ochre-300 hover:border-stone-500 cursor-pointer"
          >
            {mobileSearchOpen ? (
              <X className="h-5 w-5 text-paper-50" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </button>

          <ThemeToggle />

          <StoreStatusBadge dark className="hidden xl:inline-flex" />

          <Button
            type="button"
            onClick={() => setQuoteOpen(true)}
            className="px-2 sm:px-4 gap-1.5 sm:gap-2"
            aria-label={`Abrir cotizador (${lineCount} productos)`}
          >
            <ClipboardList className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Cotizar</span>
            <span
              aria-live="polite"
              className="js-quote-badge inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-carbon-950 px-1.5 text-xs font-bold text-paper-50 tabular-nums"
            >
              {lineCount}
            </span>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-graphite-700 text-paper-50 hover:bg-graphite-900 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden border-t border-graphite-700 bg-carbon-950 px-4 py-3">
          <NavbarSearch
            className="w-full"
            autoFocus
            onSelectResult={() => setMobileSearchOpen(false)}
          />
        </div>
      )}

      {menuOpen && (
        <nav
          aria-label="Menú móvil"
          className="md:hidden border-t border-graphite-700 bg-graphite-900 px-4 py-3 space-y-1"
        >
          <div className="pb-2 js-mobile-menu-item">
            <StoreStatusBadge dark />
          </div>
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  "js-mobile-menu-item flex min-h-11 items-center rounded-md px-3 text-base font-medium",
                  isActive
                    ? "bg-carbon-950 text-brand-500"
                    : "text-paper-50 hover:bg-carbon-950/60",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/cotizar"
            onClick={() => setMenuOpen(false)}
            className="js-mobile-menu-item flex min-h-11 items-center rounded-md px-3 text-base font-medium text-paper-50 hover:bg-carbon-950/60"
          >
            Ver página de cotizador ({lineCount})
          </NavLink>
        </nav>
      )}

      {/* Barra fluida de progreso de lectura */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="js-scroll-progress h-full w-full bg-brand-500 origin-left scale-x-0"
          style={{ willChange: "transform" }}
        />
      </div>
    </header>
  );
}
