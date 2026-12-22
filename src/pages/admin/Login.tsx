import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Seo } from "@/components/seo/Seo";
import { api, setAdminToken } from "@/lib/api";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.adminLogin({ email, password });
      setAdminToken(res.token);
      toast.success("Sesión iniciada");
      navigate("/admin", { replace: true });
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "No se pudo iniciar sesión",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo title="Acceso Administración" noindex />
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-lg border border-stone-300 bg-white p-6 shadow-card space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-carbon-950 text-brand-500">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-3xl font-bold uppercase text-carbon-950">
              Panel de administración
            </h1>
            <p className="text-sm text-stone-600">
              PVC JC CASTOR — gestión de catálogo y precios referenciales.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="adm-email">Correo electrónico</Label>
              <Input
                id="adm-email"
                type="email"
                autoComplete="username"
                placeholder="correo@ejemplo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adm-pass">Contraseña</Label>
              <Input
                id="adm-pass"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={loading}>
              {loading ? "Verificando..." : "Ingresar"}
            </Button>
          </form>

          <p className="text-xs text-stone-500 text-center">
            En producción con Cloudflare Access el acceso se gestiona automáticamente por Zero Trust.
          </p>
        </div>
      </div>
    </>
  );
}
