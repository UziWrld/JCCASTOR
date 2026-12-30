import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { ArrowLeft, Eye, EyeOff, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Seo } from "@/components/seo/Seo";
import { api, setAdminToken } from "@/lib/api";

interface LoginLocationState {
  from?: string;
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const state = location.state as LoginLocationState | null;
  const redirectTo =
    state?.from &&
    state.from.startsWith("/admin") &&
    !state.from.startsWith("/admin/login")
      ? state.from
      : "/admin";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.adminLogin({ email: email.trim(), password });
      setAdminToken(res.token);
      toast.success("Sesión iniciada");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "No se pudo iniciar sesión",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper-50 text-carbon-950">
      <Seo title="Acceso Administración" noindex />

      <header className="dark-surface bg-graphite-900 border-b border-graphite-700 text-paper-50">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-stone-200 hover:text-paper-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver a la tienda</span>
          </Link>
          <ThemeToggle className="rounded-md" />
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 items-center justify-center px-4 py-12 focus:outline-none"
      >
        <div className="w-full max-w-md rounded-lg border border-stone-300 bg-white p-6 sm:p-8 shadow-card space-y-6">
          <div className="text-center space-y-3">
            <div className="dark-surface mx-auto inline-flex items-center justify-center rounded-xl bg-carbon-950 px-5 py-3 shadow-sm">
              <img
                src="/brand/jc.png"
                alt="PVC JC CASTOR"
                width={593}
                height={390}
                className="h-14 w-auto"
              />
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-stone-600">
              <Lock className="h-3.5 w-3.5 text-brand-ink" aria-hidden="true" />
              <span>Acceso protegido</span>
            </div>
            <h1 className="font-display text-3xl font-bold text-carbon-950">
              Panel de administración
            </h1>
            <p className="text-sm text-stone-600">
              PVC JC CASTOR — gestión de catálogo, precios referenciales y cotizaciones.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="adm-email">Correo electrónico</Label>
              <Input
                id="adm-email"
                type="email"
                autoComplete="username"
                placeholder="admin@pvcjccastor.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adm-pass">Contraseña</Label>
              <div className="relative">
                <Input
                  id="adm-pass"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center text-stone-600 hover:text-carbon-950 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-500"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Verificando..." : "Ingresar"}
            </Button>
          </form>

          <p className="text-xs text-stone-600 text-center">
            En producción con Cloudflare Access el acceso se gestiona automáticamente por Zero Trust.
          </p>
        </div>
      </main>
    </div>
  );
}
