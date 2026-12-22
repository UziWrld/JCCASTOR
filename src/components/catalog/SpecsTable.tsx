import { CheckCircle2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@/components/ui/table";

interface SpecsTableProps {
  specs: Record<string, string>;
  features: string[];
}

export function SpecsTable({ specs, features }: SpecsTableProps) {
  const entries = Object.entries(specs);
  if (entries.length === 0 && features.length === 0) return null;

  return (
    <div className="grid gap-6 md:grid-cols-2 min-w-0">
      {entries.length > 0 && (
        <div className="min-w-0 rounded-lg border border-stone-300 bg-white overflow-hidden">
          <div className="bg-carbon-950 px-4 py-3">
            <h2 className="font-display text-xl font-bold uppercase text-paper-50">
              Ficha técnica
            </h2>
          </div>
          <Table>
            <TableBody>
              {entries.map(([key, value]) => (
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
        <div className="rounded-lg border border-stone-300 bg-white overflow-hidden">
          <div className="bg-slate-brand px-4 py-3">
            <h2 className="font-display text-xl font-bold uppercase text-white">
              Ventajas clave
            </h2>
          </div>
          <ul className="p-4 space-y-3">
            {features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-carbon-950">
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
