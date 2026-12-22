import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";

export function NotFound() {
  return (
    <>
      <Seo title="Página no encontrada" noindex />
      <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-5">
        <p className="font-mono text-sm font-bold text-brand-ink">ERROR 404</p>
        <h1 className="font-display text-5xl font-bold uppercase text-carbon-950">
          Página no encontrada
        </h1>
        <p className="text-stone-600">
          La ruta que buscas no existe o fue movida.
        </p>
        <div className="flex justify-center gap-3">
          <Button asChild>
            <Link to="/">Ir al inicio</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/catalogo">Ver catálogo</Link>
          </Button>
        </div>
      </div>
    </>
  );
}
