import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AuthGuard } from "@/features/admin/AuthGuard";
import { SettingsForm } from "@/features/admin/SettingsForm";
import { Skeleton } from "@/components/ui/skeleton";
import { Seo } from "@/components/seo/Seo";
import { api } from "@/lib/api";
import type { SiteSettings } from "@/types/domain";

export default function AdminSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .getSettings()
      .then(setSettings)
      .catch(() => toast.error("No se pudieron cargar los ajustes"));
  }, []);

  const handleSave = async (data: SiteSettings) => {
    setSaving(true);
    try {
      const updated = await api.adminUpdateSettings(data);
      setSettings(updated);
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
            Estos valores alimentan el header, footer, JSON-LD y los mensajes de WhatsApp.
          </p>
        </div>

        {settings ? (
          <SettingsForm initial={settings} isSaving={saving} onSave={handleSave} />
        ) : (
          <Skeleton className="h-96 w-full rounded-lg" />
        )}
      </div>
    </AuthGuard>
  );
}
