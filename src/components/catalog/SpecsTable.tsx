import { CheckCircle2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";
import type { Variant } from "@/types/domain";

interface SpecsTableProps {
  specs: Record<string, string>;
  features: string[];
  activeVariant?: Variant | null;
}

export function SpecsTable({
  specs,
  features,
  activeVariant = null,
}: SpecsTableProps) {
  const mergedSpecs: Array<[string, string]> = Object.entries(specs);

  // Enriquece la ficha técnica con medidas exactas de la variante seleccionada si no están ya presentes
  if (activeVariant) {
    const existingKeys = new Set(mergedSpecs.map(([k]) => k.toLowerCase()));
    if (activeVariant.thicknessMm != null && !existingKeys.has("espesor")) {
      mergedSpecs.push(["Espesor", `${activeVariant.thicknessMm} mm`]);
    }
    if (
      activeVariant.widthMm != null &&
      activeVariant.lengthMm != null &&
      !existingKeys.has("medidas exactas")
    ) {
      mergedSpecs.push([
        "Medidas exactas",
        `${activeVariant.widthMm} mm × ${activeVariant.lengthMm} mm`,
      ]);
    } else if (
      activeVariant.lengthMm != null &&
      !existingKeys.has("largo") &&
      !existingKeys.has("largo referencial")
    ) {
      mergedSpecs.push(["Largo", `${activeVariant.lengthMm / 1000} m`]);
    }
    if (activeVariant.unitsPerBox != null && !existingKeys.has("unidades por caja")) {
      mergedSpecs.push([
        "Unidades por caja/paquete",
        `${activeVariant.unitsPerBox} und`,
      ]);
    }
  }

  if (mergedSpecs.length === 0 && features.length === 0) return null;

  return (
    <div className="grid gap-6 md:grid-cols-2 min-w-0">
      {mergedSpecs.length > 0 && (
        <div className="min-w-0 rounded-xl border border-stone-300 bg-white overflow-hidden">
          <div className="bg-carbon-950 px-4 py-3">
            <h2 className="font-display text-xl font-bold text-paper-50">
              Ficha técnica
            </h2>
          </div>
          <Table>
            <TableBody>
              {mergedSpecs.map(([key, value]) => (
                <TableRow key={key}>
                  <TableCell className="font-semibold text-slate-brand w-2/5">
                    {key}
                  </TableCell>
                  <TableCell className="tabular-nums">{value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {features.length > 0 && (
        <div className="rounded-xl border border-stone-300 bg-white overflow-hidden">
          <div className="bg-slate-brand px-4 py-3">
            <h2 className="font-display text-xl font-bold text-white">
              Ventajas clave
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2.5 text-sm text-carbon-950"
              >
                <CheckCircle2
                  className="h-5 w-5 text-success shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
