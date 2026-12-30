import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock, Copy } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ClockTimePicker,
  formatTime12h,
} from "@/features/admin/ClockTimePicker";
import { SiteSettings, type BusinessHours } from "@/types/domain";

interface SettingsFormProps {
  initial: SiteSettings;
  isSaving: boolean;
  onSave: (data: SiteSettings) => Promise<void>;
}

const DAYS: Array<{ key: keyof BusinessHours; label: string }> = [
  { key: "mon", label: "Lunes" },
  { key: "tue", label: "Martes" },
  { key: "wed", label: "Miércoles" },
  { key: "thu", label: "Jueves" },
  { key: "fri", label: "Viernes" },
  { key: "sat", label: "Sábado" },
  { key: "sun", label: "Domingo" },
];

export function SettingsForm({ initial, isSaving, onSave }: SettingsFormProps) {
  const form = useForm<SiteSettings>({
    resolver: zodResolver(SiteSettings),
    defaultValues: initial,
  });

  const errors = form.formState.errors;
  const hours = form.watch("businessHours");

  const toggleDay = (day: keyof BusinessHours, open: boolean) => {
    const current = hours[day];
    const nextRange: Array<[string, string]> = open
      ? current.length > 0
        ? current
        : [["08:00", "17:00"]]
      : [];
    form.setValue(`businessHours.${day}`, nextRange, { shouldDirty: true });
  };

  const updateDayTime = (
    day: keyof BusinessHours,
    bound: 0 | 1,
    value: string,
  ) => {
    const current = hours[day][0] ?? ["08:00", "17:00"];
    const next: [string, string] =
      bound === 0 ? [value, current[1]] : [current[0], value];
    form.setValue(`businessHours.${day}`, [next], { shouldDirty: true });
  };

  const copyMondayToWeek = () => {
    const monRange = hours.mon[0] ?? ["08:00", "17:00"];
    const targetDays: Array<keyof BusinessHours> = [
      "mon",
      "tue",
      "wed",
      "thu",
      "fri",
      "sat",
    ];
    for (const day of targetDays) {
      form.setValue(`businessHours.${day}`, [[monRange[0], monRange[1]]], {
        shouldDirty: true,
      });
    }
    toast.success(
      `Horario ${formatTime12h(monRange[0])} – ${formatTime12h(monRange[1])} aplicado de lunes a sábado`,
    );
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSave(data);
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-lg border border-stone-300 bg-white p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-name">Nombre comercial</Label>
          <Input id="set-name" {...form.register("businessName")} />
          {errors.businessName && (
            <p className="text-xs text-danger">{errors.businessName.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="set-ig">URL de Instagram</Label>
          <Input id="set-ig" {...form.register("instagramUrl")} />
          {errors.instagramUrl && (
            <p className="text-xs text-danger">{errors.instagramUrl.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-wa">
            Número WhatsApp (10–15 dígitos, con indicativo 57)
          </Label>
          <Input id="set-wa" {...form.register("whatsappNumber")} />
          {errors.whatsappNumber && (
            <p className="text-xs text-danger">
              Debe contener entre 10 y 15 dígitos sin espacios (ej. 573104192066).
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="set-wad">WhatsApp visible</Label>
          <Input id="set-wad" {...form.register("whatsappDisplay")} />
          {errors.whatsappDisplay && (
            <p className="text-xs text-danger">
              {errors.whatsappDisplay.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="set-addr">Dirección física</Label>
        <Input id="set-addr" {...form.register("address")} />
        {errors.address && (
          <p className="text-xs text-danger">{errors.address.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-tz">Zona horaria</Label>
          <Input id="set-tz" {...form.register("timezone")} />
          {errors.timezone && (
            <p className="text-xs text-danger">{errors.timezone.message}</p>
          )}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="set-waste">% de desperdicio por defecto (0–40)</Label>
          <Input
            id="set-waste"
            type="number"
            min={0}
            max={40}
            {...form.register("defaultWastePercent", { valueAsNumber: true })}
          />
          {errors.defaultWastePercent && (
            <p className="text-xs text-danger">
              Ingresa un entero entre 0 y 40.
            </p>
          )}
        </div>
      </div>

      {/* Horarios de atención */}
      <div className="border-t border-stone-200 pt-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold uppercase text-carbon-950">
              <Clock className="h-4 w-4 text-brand-ink" aria-hidden="true" />
              <span>Horarios de atención</span>
            </h2>
            <p className="text-xs text-stone-600">
              Selecciona qué días atienden y elige la hora de apertura y cierre.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={copyMondayToWeek}
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Aplicar Lunes a L–S</span>
          </Button>
        </div>

        <div className="divide-y divide-stone-200 rounded-lg border border-stone-200 overflow-hidden">
          {DAYS.map((day) => {
            const range = hours[day.key][0];
            const isOpen = Boolean(range);
            return (
              <div
                key={day.key}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-white"
              >
                <label className="flex min-h-11 min-w-[130px] items-center gap-2.5 text-sm font-medium cursor-pointer">
                  <Checkbox
                    checked={isOpen}
                    onCheckedChange={(checked) =>
                      toggleDay(day.key, Boolean(checked))
                    }
                  />
                  <span>{day.label}</span>
                </label>

                {isOpen && range ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <ClockTimePicker
                      value={range[0]}
                      label={`Apertura · ${day.label}`}
                      onChange={(val) => updateDayTime(day.key, 0, val)}
                    />
                    <span className="text-xs font-medium text-stone-600">a</span>
                    <ClockTimePicker
                      value={range[1]}
                      label={`Cierre · ${day.label}`}
                      onChange={(val) => updateDayTime(day.key, 1, val)}
                    />
                  </div>
                ) : (
                  <Badge variant="outline" className="font-mono text-xs">
                    Cerrado
                  </Badge>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5 border-t border-stone-200 pt-5">
        <Label htmlFor="set-disclaimer">Aviso de precios referenciales</Label>
        <Textarea
          id="set-disclaimer"
          rows={2}
          {...form.register("quoteDisclaimer")}
        />
        {errors.quoteDisclaimer && (
          <p className="text-xs text-danger">
            {errors.quoteDisclaimer.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="set-footer">Pie opcional de mensaje de WhatsApp</Label>
        <Input
          id="set-footer"
          value={form.watch("waMessageFooter") ?? ""}
          onChange={(e) =>
            form.setValue("waMessageFooter", e.target.value || null, {
              shouldDirty: true,
            })
          }
        />
      </div>

      <div className="flex justify-end border-t border-stone-200 pt-4">
        <Button type="submit" size="lg" disabled={isSaving}>
          {isSaving ? "Guardando..." : "Guardar configuración"}
        </Button>
      </div>
    </form>
  );
}
