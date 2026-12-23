import { Link, useRouteError } from "react-router";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RouteErrorBoundary() {
  const error = useRouteError();
  const message =
    error instanceof Error
      ? error.message
      : "Ocurrió un error inesperado al cargar esta vista.";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper-50 px-4 py-12 text-carbon-950">
      <div className="w-full max-w-md rounded-xl border border-stone-300 bg-white p-6 sm:p-8 text-center shadow-card space-y-5">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/15 text-brand-ink">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-carbon-950">
            Algo salió mal al cargar la página
          </h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Puedes recargar la vista o volver al inicio para continuar explorando el catálogo de PVC JC CASTOR.
          </p>
        </div>

        {import.meta.env.DEV && (
          <pre className="max-h-32 overflow-auto rounded-md border border-stone-200 bg-stone-100 p-3 text-left font-mono text-[11px] text-stone-700 whitespace-pre-wrap">
            {message}
          </pre>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <Button
            type="button"
            size="lg"
            className="flex-1"
            onClick={() => window.location.reload()}
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Recargar página</span>
          </Button>
          <Button asChild size="lg" variant="outline" className="flex-1">
            <Link to="/">
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Ir al inicio</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
