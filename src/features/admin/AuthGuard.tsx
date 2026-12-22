import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useLocation, Link } from "react-router";
import { LogOut, Package, FolderTree, Settings, LayoutDashboard } from "lucide-react";
import { api, setAdminToken } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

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
      <div className="mx-auto max-w-6xl px-4 py-12 space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (status === "unauth") {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  const handleLogout = () => {
    setAdminToken(null);
    window.location.href = "/admin/login";
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-100/60">
      <div className="bg-graphite-900 text-paper-50 border-b border-graphite-700">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <nav className="flex flex-wrap items-center gap-1" aria-label="Navegación de administración">
            {[
              { to: "/admin", label: "Resumen", icon: LayoutDashboard },
              { to: "/admin/productos", label: "Productos", icon: Package },
              { to: "/admin/categorias", label: "Categorías", icon: FolderTree },
              { to: "/admin/ajustes", label: "Ajustes", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-stone-200 hover:bg-carbon-950 hover:text-brand-500 transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 text-xs text-stone-300">
            <span className="hidden sm:inline">{userEmail}</span>
            <Button type="button" variant="outlineDark" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Salir</span>
            </Button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}
