import type { D1Database, Fetcher, R2Bucket } from "@cloudflare/workers-types";
import type { CatalogRepository } from "@/lib/data/repository";

export interface WorkerEnv {
  ASSETS?: Fetcher;
  DB?: D1Database;
  IMAGES?: R2Bucket;
  DATA_PROVIDER?: "d1" | "supabase";
  ALLOWED_ORIGIN?: string;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_JWT_SECRET?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
  SUPABASE_JWT_SECRET?: string;
  CF_ACCESS_TEAM_DOMAIN?: string;
  CF_ACCESS_AUD?: string;
  TURNSTILE_SECRET_KEY?: string;
  R2_PUBLIC_BASE_URL?: string;
  IP_HASH_SALT?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: "admin" | "editor";
  provider: "cf-access" | "supabase" | "local";
}

export interface AppVariables {
  repo: CatalogRepository;
  user?: AuthUser;
}

export type AppEnv = {
  Bindings: WorkerEnv;
  Variables: AppVariables;
};
