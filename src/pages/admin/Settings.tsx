import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { SettingsForm } from "@/features/admin/SettingsForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import type { SiteSettings } from "@/types/domain";

export default function AdminSettings() {
  const queryClient = useQueryClient();
  const [saving, setSaving] = useState(false);

  const settingsQuery = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: () => api.adminGetSettings(),
  });

  const handleSave = async (data: SiteSettings) => {
    setSaving(true);
    try {
      const updated = await api.adminUpdateSettings(data);
      queryClient.setQueryData(["admin", "settings"], updated);
      void queryClient.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Configuración actualizada");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AuthGuard>
      <Seo title="Ajustes Admin" noindex />
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-carbon-950">
            Ajustes del sitio
          </h1>
          <p className="text-sm text-stone-600">
            Estos valores alimentan el encabezado, pie de página, horario en vivo, JSON-LD y los mensajes de WhatsApp.
          </p>
        </div>

        {settingsQuery.isError ? (
          <div className="rounded-lg border border-danger/40 bg-danger/10 p-4 text-sm text-danger">
            No se pudieron cargar los ajustes del sitio.
          </div>
        ) : settingsQuery.data ? (
          <SettingsForm
            initial={settingsQuery.data}
            isSaving={saving}
            onSave={handleSave}
          />
        ) : (
          <Skeleton className="h-96 w-full rounded-lg" />
        )}
      </div>
    </AuthGuard>
  );
}
