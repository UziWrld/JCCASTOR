import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useLocation, Link } from "react-router";
import {
  LogOut,
  Package,
  FolderTree,
  Settings,
  LayoutDashboard,
  FileText,
  ExternalLink,
} from "lucide-react";
import { api, setAdminToken } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const ADMIN_NAV_ITEMS = [
  { to: "/admin", label: "Resumen", icon: LayoutDashboard, exact: true },
  { to: "/admin/productos", label: "Productos", icon: Package, exact: false },
  { to: "/admin/categorias", label: "Categorías", icon: FolderTree, exact: false },
  { to: "/admin/cotizaciones", label: "Cotizaciones", icon: FileText, exact: false },
  { to: "/admin/ajustes", label: "Ajustes", icon: Settings, exact: false },
] as const;

export function AuthGuard({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [status, setStatus] = useState<"loading" | "ok" | "unauth">("loading");
  const [userEmail, setUserEmail] = useState<string>("");

  useEffect(() => {
    let active = true;
    api
      .adminMe()
      .then((res) => {
        if (!active) return;
        setUserEmail(res.user.email);
        setStatus("ok");
      })
      .catch(() => {
        if (!active) return;
        setStatus("unauth");
      });
    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-paper-50">
        <div className="h-16 bg-graphite-900 border-b border-graphite-700" />
        <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
          <Skeleton className="h-10 w-56" />
          <div className="grid gap-4 sm:grid-cols-4">
            <Skeleton className="h-28 w-full rounded-lg" />
            <Skeleton className="h-28 w-full rounded-lg" />
            <Skeleton className="h-28 w-full rounded-lg" />
            <Skeleton className="h-28 w-full rounded-lg" />
          </div>
          <Skeleton className="h-64 w-full rounded-lg" />
        </main>
      </div>
    );
  }

  if (status === "unauth") {
    const from = `${location.pathname}${location.search}`;
    return <Navigate to="/admin/login" state={{ from }} replace />;
  }

  const handleLogout = () => {
    setAdminToken(null);
    window.location.href = "/admin/login";
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper-50 text-carbon-950">
      <header className="dark-surface sticky top-0 z-40 bg-graphite-900 text-paper-50 border-b border-graphite-700">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/admin"
              className="inline-flex min-h-11 items-center gap-2.5 pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <img
                src="/brand/jc-icon.png"
                alt="PVC JC CASTOR"
                width={32}
                height={32}
                className="h-8 w-8 rounded object-contain"
              />
              <div className="leading-tight">
                <div className="font-display text-sm font-bold tracking-wide uppercase text-paper-50">
                  JC CASTOR
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-brand-500">
                  Administración
                </div>
              </div>
            </Link>

            <nav
              className="flex flex-wrap items-center gap-1"
              aria-label="Navegación de administración"
            >
              {ADMIN_NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = item.exact
                  ? location.pathname === item.to
                  : location.pathname === item.to ||
                    location.pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500",
                      isActive
                        ? "bg-brand-500 text-carbon-950 font-semibold"
                        : "text-stone-200 hover:bg-carbon-950 hover:text-paper-50",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-graphite-700 px-3 text-xs font-medium text-stone-200 hover:border-brand-500 hover:text-paper-50 transition-colors"
            >
              <span>Ver tienda</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <ThemeToggle className="rounded-md" />
            <span className="hidden lg:inline px-2 text-xs font-mono text-stone-300">
              {userEmail}
            </span>
            <Button
              type="button"
              variant="outlineDark"
              size="default"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Salir</span>
            </Button>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 focus:outline-none"
      >
        {children}
      </main>
    </div>
  );
}
