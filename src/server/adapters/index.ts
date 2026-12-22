import type { CatalogRepository } from "@/lib/data/repository";
import { D1CatalogRepository } from "@/server/adapters/d1";
import { SupabaseCatalogRepository } from "@/server/adapters/supabase";
import type { WorkerEnv } from "@/server/env";

export function createRepository(env: WorkerEnv): CatalogRepository {
  const provider = env.DATA_PROVIDER ?? "d1";

  if (provider === "supabase") {
    if (!env.SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) {
      throw new Error(
        "DATA_PROVIDER=supabase requiere SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY en el Worker.",
      );
    }
    return new SupabaseCatalogRepository(
      env.SUPABASE_URL,
      env.SUPABASE_SERVICE_ROLE_KEY,
    );
  }

  if (!env.DB) {
    throw new Error(
      "DATA_PROVIDER=d1 requiere el binding DB configurado en wrangler.jsonc.",
    );
  }
  return new D1CatalogRepository(env.DB, env.R2_PUBLIC_BASE_URL);
}
