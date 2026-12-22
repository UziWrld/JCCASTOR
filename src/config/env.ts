import { z } from "zod";
import { BUSINESS_DEFAULTS } from "@/config/business";

const EnvSchema = z.object({
  VITE_SITE_URL: z.string().url().default("https://pvcjccastor.com"),
  VITE_WHATSAPP_NUMBER: z
    .string()
    .regex(/^\d{10,15}$/)
    .default(BUSINESS_DEFAULTS.whatsappNumber),
  VITE_INSTAGRAM_URL: z
    .string()
    .url()
    .default(BUSINESS_DEFAULTS.instagramUrl),
  VITE_TURNSTILE_SITE_KEY: z.string().optional().default(""),
  VITE_SUPABASE_URL: z.string().optional().default(""),
  VITE_SUPABASE_ANON_KEY: z.string().optional().default(""),
});

const rawEnv = {
  VITE_SITE_URL: import.meta.env.VITE_SITE_URL || undefined,
  VITE_WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER || undefined,
  VITE_INSTAGRAM_URL: import.meta.env.VITE_INSTAGRAM_URL || undefined,
  VITE_TURNSTILE_SITE_KEY: import.meta.env.VITE_TURNSTILE_SITE_KEY || undefined,
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL || undefined,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY || undefined,
};

export const env = EnvSchema.parse(rawEnv);
