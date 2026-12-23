import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import path from "node:path";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cloudflare({ persistState: { path: ".wrangler/state" } }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
  },
  build: {
    sourcemap: false,
  },
  environments: {
    client: {
      build: {
        rolldownOptions: {
          output: {
            codeSplitting: {
              groups: [
                {
                  name: "three-vendor",
                  test: /node_modules[\\/](three|@react-three|three-stdlib)[\\/]/,
                },
                {
                  name: "gsap-vendor",
                  test: /node_modules[\\/](gsap|@gsap|lenis)[\\/]/,
                },
                {
                  name: "react-vendor",
                  test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]/,
                },
                {
                  name: "ui-vendor",
                  test: /node_modules[\\/](@radix-ui|lucide-react|sonner)[\\/]/,
                },
                {
                  name: "data-vendor",
                  test: /node_modules[\\/](@tanstack|zod|react-hook-form|@hookform|zustand)[\\/]/,
                },
              ],
            },
          },
        },
      },
    },
  },
});
