import { bindings, defineConfig } from "cf/config";

// DECISION: cloudflare.config.ts generado para @cloudflare/vite-plugin v2 (Vite 8).
// wrangler.jsonc se mantiene únicamente como referencia para `wrangler d1 migrations apply` (migrations_dir: migrations/d1).
export default defineConfig({
  worker: {
    name: "pvc-jc-castor",
    compatibilityDate: "2026-12-01",
    entrypoint: "src/server/index.ts",
    observability: {
      enabled: true,
    },
    assets: {
      notFoundHandling: "single-page-application",
    },
    env: {
      DATA_PROVIDER: bindings.text("d1"),
      ALLOWED_ORIGIN: bindings.text("https://pvcjccastor.com"),
      ADMIN_EMAIL: bindings.secret(),
      ADMIN_PASSWORD: bindings.secret(),
      ADMIN_JWT_SECRET: bindings.secret(),
      IP_HASH_SALT: bindings.secret(),
      DB: bindings.d1({
        name: "pvc-jc-castor",
        id: "00000000-0000-0000-0000-000000000000",
      }),
      IMAGES: bindings.r2({
        name: "pvc-jc-castor-images",
      }),
      ASSETS: bindings.assets(),
    },
  },
});
