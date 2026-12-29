import type { UseFormReturn } from "react-hook-form";
import { Eraser } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { CUSTOMER_TYPE_LABELS } from "@/lib/format";
import type { CustomerInfo } from "@/types/domain";
import { cn } from "@/lib/utils";

interface CustomerFormProps {
  form: UseFormReturn<CustomerInfo>;
  onForget: () => void;
}

export function CustomerForm({ form, onForget }: CustomerFormProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = form;

  const customerType = watch("type");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl font-bold uppercase text-carbon-950">
          Tus datos para cotizar
        </h3>
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={onForget}
          className="px-0 h-auto text-xs text-stone-600"
        >
          <Eraser className="h-3.5 w-3.5 mr-1" aria-hidden="true" />
          Olvidar mis datos
        </Button>
      </div>

      {/* Campo honeypot invisible para bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="hp-company">No llenar este campo</label>
        <input
          id="hp-company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("hp")}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="cust-name">Nombre completo *</Label>
          <Input
            id="cust-name"
            autoComplete="name"
            required
            aria-invalid={errors.name ? "true" : "false"}
            aria-describedby={errors.name ? "cust-name-error" : undefined}
            placeholder="Ej. Carlos Gómez"
            {...register("name")}
          />
          {errors.name && (
            <p id="cust-name-error" role="alert" className="text-xs text-danger">
              Error: {errors.name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="cust-city">Ciudad / Barrio *</Label>
          <Input
            id="cust-city"
            autoComplete="address-level2"
            required
            aria-invalid={errors.city ? "true" : "false"}
            aria-describedby={errors.city ? "cust-city-error" : undefined}
            placeholder="Ej. Bucaramanga, Cabecera"
            {...register("city")}
          />
          {errors.city && (
            <p id="cust-city-error" role="alert" className="text-xs text-danger">
              Error: {errors.city.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <span className="text-sm font-medium text-carbon-950 block">
          Tipo de cliente *
        </span>
        <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Tipo de cliente">
          {(["hogar", "maestro", "constructora"] as const).map((type) => {
            const active = customerType === type;
            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setValue("type", type, { shouldValidate: true })}
                className={cn(
                  "min-h-11 rounded-md border px-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-carbon-950 bg-carbon-950 text-paper-50"
                    : "border-stone-300 bg-white text-carbon-950 hover:bg-stone-100",
                )}
              >
                {CUSTOMER_TYPE_LABELS[type]}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="cust-notes">Notas adicionales (opcional)</Label>
        <Textarea
          id="cust-notes"
          aria-invalid={errors.notes ? "true" : "false"}
          aria-describedby={errors.notes ? "cust-notes-error" : undefined}
          placeholder="Medidas, fecha tentativa de obra, consulta sobre envío o instalación…"
          rows={3}
          {...register("notes")}
        />
        {errors.notes && (
          <p id="cust-notes-error" role="alert" className="text-xs text-danger">
            Error: {errors.notes.message}
          </p>
        )}
      </div>
    </div>
  );
}
