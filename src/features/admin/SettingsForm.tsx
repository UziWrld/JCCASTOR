import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SiteSettings } from "@/types/domain";

interface SettingsFormProps {
  initial: SiteSettings;
  isSaving: boolean;
  onSave: (data: SiteSettings) => Promise<void>;
}

export function SettingsForm({ initial, isSaving, onSave }: SettingsFormProps) {
  const form = useForm<SiteSettings>({
    resolver: zodResolver(SiteSettings),
    defaultValues: initial,
  });

  const handleSubmit = form.handleSubmit(async (data) => {
    await onSave(data);
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-stone-300 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-name">Nombre comercial</Label>
          <Input id="set-name" {...form.register("businessName")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="set-ig">URL de Instagram</Label>
          <Input id="set-ig" {...form.register("instagramUrl")} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-wa">Número WhatsApp (solo dígitos, con indicativo 57)</Label>
          <Input id="set-wa" {...form.register("whatsappNumber")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="set-wad">WhatsApp visible</Label>
          <Input id="set-wad" {...form.register("whatsappDisplay")} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="set-addr">Dirección física</Label>
        <Input id="set-addr" {...form.register("address")} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="set-tz">Zona horaria</Label>
          <Input id="set-tz" {...form.register("timezone")} />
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
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="set-disclaimer">Aviso de precios referenciales</Label>
        <Textarea id="set-disclaimer" rows={2} {...form.register("quoteDisclaimer")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="set-footer">Pie opcional de mensaje de WhatsApp</Label>
        <Input
          id="set-footer"
          value={form.watch("waMessageFooter") ?? ""}
          onChange={(e) =>
            form.setValue("waMessageFooter", e.target.value || null)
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
