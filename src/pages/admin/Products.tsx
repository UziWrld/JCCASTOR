import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import { formatCOP } from "@/lib/format";

export default function AdminProducts() {
  const {
    data: products = [],
    isLoading: loading,
    refetch,
  } = useQuery({
    queryKey: ["admin", "products"],
    queryFn: () => api.adminListProducts(),
  });

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`¿Eliminar "${name}" y todas sus variantes?`)) return;
    try {
      await api.adminDeleteProduct(id);
      toast.success("Producto eliminado");
      void refetch();
    } catch {
      toast.error("Error al eliminar el producto");
    }
  };

  return (
    <AuthGuard>
      <Seo title="Productos Admin" noindex />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
            Productos
          </h1>
          <Button asChild>
            <Link to="/admin/productos/nuevo">
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Nuevo producto</span>
            </Link>
          </Button>
        </div>

        <div className="rounded-lg border border-stone-300 bg-white overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Detal desde</TableHead>
                <TableHead>Mayor desde</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-stone-500">
                    Cargando...
                  </TableCell>
                </TableRow>
              ) : products.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-stone-500">
                    Sin productos registrados.
                  </TableCell>
                </TableRow>
              ) : (
                products.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={p.coverImageUrl ?? "/images/prod-techo-blanco.svg"}
                          alt={p.name}
                          className="h-10 w-12 rounded object-cover border border-stone-200"
                        />
                        <div>
                          <div className="font-semibold text-carbon-950">{p.name}</div>
                          <div className="text-xs font-mono text-stone-500">{p.slug}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {formatCOP(p.priceFromRetail)}
                    </TableCell>
                    <TableCell className="tabular-nums">
                      {formatCOP(p.priceFromWholesale)}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1.5 flex-wrap">
                        <Badge variant={p.isActive ? "success" : "outline"}>
                          {p.isActive ? "Activo" : "Oculto"}
                        </Badge>
                        {p.isFeatured && <Badge variant="default">Destacado</Badge>}
                      </div>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <Button asChild variant="ghost" size="icon" aria-label="Editar producto">
                        <Link to={`/admin/productos/${p.id}`}>
                          <Pencil className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Eliminar producto"
                        onClick={() => void handleDelete(p.id, p.name)}
                      >
                        <Trash2 className="h-4 w-4 text-danger" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </AuthGuard>
  );
}
