# PVC JC CASTOR — Especificación técnica maestra (contexto para Antigravity)

> **Propósito:** documento único de contexto para construir la aplicación web de **PVC JC CASTOR**: catálogo + cotizador por WhatsApp + administración.
> **Regla de oro:** no hay pasarela de pago. Toda conversión termina en un mensaje de WhatsApp.
> **Nota de versiones:** las versiones indicadas son el enfoque objetivo. Antes de instalar, ejecutar `npm view <paquete> version` y usar la estable vigente de la misma línea mayor.

---

## 0. Datos oficiales del negocio (usar tal cual)

| Campo | Valor |
|---|---|
| Nombre comercial | **PVC JC CASTOR** |
| Categoría | Empresa de construcción / Comercializadora de materiales de remodelación en PVC (al detal y por mayor) |
| Descripción | Comercializadora de materiales de remodelación en PVC: techos, paredes, pisos, iluminación y accesorios, al detal y por mayor. |
| Teléfono / WhatsApp comercial | `310 4192066` |
| Enlace base WhatsApp | `https://wa.me/573104192066` |
| Instagram | `https://www.instagram.com/pvcjccastor/` |
| Ubicación | Calle 32 # 21-15, Bucaramanga, Santander, Colombia |
| Horario | Lunes a Sábado 8:00 a.m. – 5:00 p.m. · Domingo: Cerrada |
| Zona horaria | `America/Bogota` (UTC-5, sin horario de verano) |
| Moneda | COP (pesos colombianos), enteros sin decimales |

Estos valores viven en la tabla `site_settings` (sección 3) y en `src/config/business.ts` como fallback estático.

---

## 1. Visión y alcance

### 1.1 Visión
Sitio web rápido, claro y orientado a la conversión que permita a hogares, maestros de obra y constructoras **explorar el catálogo de PVC, armar una lista y enviarla como cotización por WhatsApp**, y que el equipo de JC Castor pueda **actualizar productos y precios referenciales sin tocar código**.

### 1.2 MVP (Fase 1)
- Home con hero, categorías, productos destacados, propuesta de valor (detal/mayor), ubicación, horario y CTA a WhatsApp.
- Catálogo filtrable: categoría, acabado/color, formato, modalidad (Al detal / Por mayor), búsqueda por texto, orden.
- Detalle de producto: galería, ficha técnica, medidas, variantes, precios referenciales, botón "Cotizar este producto".
- Carrito/Cotizador: ítems, cantidades (unidad, caja, m²), calculadora de desperdicio opcional (por defecto 10 %), modalidad detal/mayor, datos del cliente, folio local, generación del enlace de WhatsApp.
- Panel de administración protegido: CRUD de categorías, productos, variantes, precios, estado/stock, carga de imágenes.
- SEO técnico y local: meta tags, Open Graph, JSON-LD `LocalBusiness`/`Store`, `robots.txt`, `sitemap.xml`.
- Páginas: Inicio, Catálogo, Detalle, Cotizador (drawer + página `/cotizar`), Nosotros/Contacto, 404, Términos y aviso de precios referenciales.

### 1.3 Fase 2
- Registro de cotizaciones enviadas (log) con panel de seguimiento y estados.
- Exportar cotización a PDF.
- Calculadora avanzada por habitación (largo × ancho, descuentos de vanos).
- Listas de precios por mayor con escalas (tramos de cantidad).
- Reseñas/galería de obras realizadas.
- Analítica de eventos (producto más cotizado, conversiones a WhatsApp).
- Notificación interna (email/Telegram) al registrarse una cotización.
- Multiusuario en admin con roles (admin / editor).

### 1.4 Fuera de alcance
Pagos en línea, checkout, inventario en tiempo real con ERP, envíos con tracking, cuentas de cliente.

---

## 2. Arquitectura y stack

### 2.1 Principio
**Stack de tecnologías libres a escoger.** No se impone una sola base de datos. La app depende de un **contrato de datos** (`CatalogRepository`, sección 2.4), con adaptadores intercambiables para **Supabase** o **Cloudflare D1**.

### 2.2 Stack de referencia

| Capa | Tecnología | Notas |
|---|---|---|
| Lenguaje | TypeScript (strict) | `"strict": true`, `noUncheckedIndexedAccess` |
| Frontend | React 19 + Vite 8 | SPA con rutas; prerender/SEO ver 2.6 |
| Router | React Router (modo data) o TanStack Router | Una sola opción por proyecto |
| Estilos | **Tailwind CSS v4** | Config CSS-first con `@theme`, plugin `@tailwindcss/vite` |
| Componentes | **shadcn/ui** (Radix) | Copiados a `src/components/ui` |
| Movimiento | **GSAP** (`gsap` + `@gsap/react`) + CSS | Hero, ScrollTrigger, Flip; respeta `prefers-reduced-motion` |
| Iconos | **Lucide** (`lucide-react`) | |
| Datos servidor | **TanStack Query** | Caché, reintentos, invalidación |
| Estado cliente | **Zustand** + `persist` | Carrito y preferencias |
| Validación | **Zod** | Compartido front/API |
| Formularios | React Hook Form + `@hookform/resolvers/zod` | |
| API edge | **Hono** en Cloudflare Workers | Rutas `/api/*` |
| Hosting | **Cloudflare** (Workers con Static Assets, o Pages) | Edge + caché |
| Imágenes | Supabase Storage **o** Cloudflare R2 + Cloudflare Images/transformaciones | WebP/AVIF |
| Antispam | Cloudflare Turnstile + honeypot | Solo en endpoints públicos de escritura |
| Auth admin | Supabase Auth **o** Cloudflare Access (Zero Trust) | Ver 2.5 |

> Cloudflare recomienda hoy Workers con Static Assets para proyectos nuevos; Pages sigue funcionando. Verificar en la documentación vigente y elegir uno. Este documento usa **Workers + Static Assets**.

### 2.3 Comparativa de base de datos

| Criterio | Supabase (PostgreSQL + Storage) | Cloudflare D1 (SQLite) |
|---|---|---|
| Modelo | Postgres completo, RLS, funciones, vistas | SQLite serverless, SQL más simple |
| Auth | Incluida (Supabase Auth) | No incluida (usar Cloudflare Access o JWT propio) |
| Imágenes | Storage con políticas | Combinar con **R2** |
| Latencia desde el Worker | Llamada HTTP a región externa | Binding nativo, muy baja |
| Búsqueda | `tsvector`, `pg_trgm`, `unaccent` | `LIKE` o FTS5 |
| Costo/operación | Un proveedor adicional | Todo dentro de Cloudflare |
| Mejor cuando | Se quiere panel, auth y storage "todo en uno" | Se quiere minimizar proveedores y latencia |

**Recomendación por defecto:** Supabase si se quiere panel y auth listos; D1 + R2 + Cloudflare Access si se prefiere un solo proveedor. El resto del código no debe cambiar.

### 2.4 Contrato de datos (agnóstico)

```ts
// src/lib/data/repository.ts
import type {
  Category, Product, ProductWithVariants, ProductFilters, Paginated,
  Variant, SiteSettings, QuoteLogInput,
} from "@/types/domain";

export interface CatalogRepository {
  // Lectura pública
  listCategories(): Promise<Category[]>;
  listProducts(filters: ProductFilters): Promise<Paginated<Product>>;
  getProductBySlug(slug: string): Promise<ProductWithVariants | null>;
  getFilterFacets(categorySlug?: string): Promise<{
    finishes: string[]; colors: string[]; formats: string[];
  }>;
  getSiteSettings(): Promise<SiteSettings>;
  logQuote?(input: QuoteLogInput): Promise<{ id: string }>; // Fase 2 / opcional

  // Escritura admin (requiere auth)
  upsertCategory(input: Partial<Category> & { name: string }): Promise<Category>;
  deleteCategory(id: string): Promise<void>;
  upsertProduct(input: Partial<Product> & { name: string; categoryId: string }): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  upsertVariant(input: Partial<Variant> & { productId: string; sku: string }): Promise<Variant>;
  deleteVariant(id: string): Promise<void>;
  updateSiteSettings(input: Partial<SiteSettings>): Promise<SiteSettings>;
  createImageUploadUrl(input: { filename: string; contentType: string }): Promise<{
    uploadUrl: string; publicUrl: string;
  }>;
}
```

Adaptadores: `src/server/adapters/supabase.ts` y `src/server/adapters/d1.ts`. Se selecciona con `DATA_PROVIDER=supabase|d1`.

### 2.5 Autenticación y seguridad del admin
- Rutas `/admin/*` en el frontend y `/api/admin/*` en el Worker.
- **Opción A (Supabase):** Supabase Auth con email + contraseña (o magic link) y tabla `admin_users`. El Worker valida el JWT (`Authorization: Bearer`) y consulta el rol.
- **Opción B (Cloudflare Access):** política que protege `/admin*` y `/api/admin*`. El Worker valida el header `Cf-Access-Jwt-Assertion` contra el JWKS del equipo.
- **Toda** escritura se valida **en el servidor**. El front nunca es la barrera de seguridad.
- Subida de imágenes: URLs prefirmadas, tipos permitidos `image/jpeg|png|webp|avif`, máximo 5 MB.
- Cabeceras: CSP estricta, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- Las claves de servicio (`SUPABASE_SERVICE_ROLE_KEY`) solo existen en el Worker, **nunca** con prefijo `VITE_`.

### 2.6 SEO en una SPA
- Metadatos por ruta con `react-helmet-async` (o el sistema de metadatos del router).
- Para indexación fiable de productos, el Worker genera `sitemap.xml` dinámico y sirve HTML con metadatos/JSON-LD inyectados para rutas `/producto/:slug` y `/categoria/:slug` (HTMLRewriter) o se hace prerender en build de las páginas públicas.
- Si en el futuro el SEO demanda SSR completo, la migración natural es React Router framework mode sobre Workers. No bloquear el MVP por esto.

### 2.7 Variables de entorno de ejemplo

`.env.example` (frontend, **solo valores públicos**):

```bash
VITE_SITE_URL=https://pvcjccastor.com
VITE_WHATSAPP_NUMBER=573104192066
VITE_INSTAGRAM_URL=https://www.instagram.com/pvcjccastor/
VITE_TURNSTILE_SITE_KEY=
VITE_SUPABASE_URL=            # solo si DATA_PROVIDER=supabase
VITE_SUPABASE_ANON_KEY=       # solo si DATA_PROVIDER=supabase
```

`.dev.vars` (Worker, **secretos**, no versionar):

```bash
DATA_PROVIDER=supabase        # supabase | d1
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_JWT_SECRET=
CF_ACCESS_TEAM_DOMAIN=        # si se usa Cloudflare Access
CF_ACCESS_AUD=
TURNSTILE_SECRET_KEY=
R2_PUBLIC_BASE_URL=           # si se usa R2
ALLOWED_ORIGIN=https://pvcjccastor.com
```

Producción: `npx wrangler secret put NOMBRE`.

---

## 3. Modelo de datos

SQL de referencia en **PostgreSQL** (Supabase). Para D1/SQLite: `uuid` → `TEXT` (generar con `crypto.randomUUID()`), `timestamptz` → `TEXT` ISO-8601, `boolean` → `INTEGER 0/1`, `jsonb` → `TEXT` con JSON, y omitir `extensions`/RLS.

```sql
create extension if not exists "pgcrypto";
create extension if not exists "unaccent";
create extension if not exists "pg_trgm";

-- Enums
create type quote_modality as enum ('detal', 'mayor');
create type stock_status   as enum ('available', 'on_request', 'low', 'out_of_stock');
create type sale_unit      as enum ('unit', 'box', 'm2', 'ml', 'pack');
create type customer_type  as enum ('hogar', 'maestro', 'constructora');
create type quote_status   as enum ('sent', 'contacted', 'closed', 'discarded');

-- Categorías
create table categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,              -- techos-pvc, pisos, paredes, iluminacion, accesorios-perfiles
  name        text not null,
  description text,
  image_url   text,
  sort_order  int  not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Productos (familia)
create table products (
  id             uuid primary key default gen_random_uuid(),
  category_id    uuid not null references categories(id) on delete restrict,
  slug           text unique not null,
  name           text not null,
  short_desc     text,
  long_desc      text,
  specs          jsonb not null default '{}'::jsonb, -- ficha técnica clave/valor: {"Material":"PVC","Espesor":"8 mm",...}
  features       text[] not null default '{}',
  is_featured    boolean not null default false,
  is_active      boolean not null default true,
  seo_title      text,
  seo_description text,
  search_vector  tsvector generated always as (
    to_tsvector('spanish', unaccent(coalesce(name,'') || ' ' || coalesce(short_desc,'')))
  ) stored,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);
create index products_category_idx on products(category_id) where is_active;
create index products_search_idx   on products using gin(search_vector);

-- Imágenes de producto
create table product_images (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid,                                  -- opcional: imagen específica de variante
  url        text not null,
  alt        text not null,
  sort_order int  not null default 0,
  is_cover   boolean not null default false
);
create index product_images_product_idx on product_images(product_id, sort_order);

-- Variantes (acabado/color/formato) con precios detal y mayor
create table product_variants (
  id                 uuid primary key default gen_random_uuid(),
  product_id         uuid not null references products(id) on delete cascade,
  sku                text unique not null,
  finish             text,                          -- ej. Madera nogal, Mármol blanco, Mate
  color              text,
  color_hex          text,                          -- para chip de color en UI
  format             text,                          -- ej. Panel 25 cm x 6 m, Lámina 1.22 x 2.44 m
  length_mm          int,
  width_mm           int,
  thickness_mm       numeric(6,2),
  sale_unit          sale_unit not null default 'unit',
  coverage_m2_per_unit numeric(8,3),                -- m² que cubre una unidad/caja (para calculadora)
  units_per_box      int,
  price_retail       integer,                       -- COP, referencial al detal (null = "consultar")
  price_wholesale    integer,                       -- COP, referencial por mayor
  wholesale_min_qty  int,                           -- cantidad mínima para precio por mayor
  stock_status       stock_status not null default 'available',
  stock_qty          int,                           -- opcional, informativo
  is_active          boolean not null default true,
  sort_order         int not null default 0,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  check (price_retail is null or price_retail >= 0),
  check (price_wholesale is null or price_wholesale >= 0)
);
create index variants_product_idx on product_variants(product_id) where is_active;

-- Configuración del sitio y WhatsApp (una sola fila)
create table site_settings (
  id                    int primary key default 1 check (id = 1),
  business_name         text not null default 'PVC JC CASTOR',
  whatsapp_number       text not null default '573104192066',
  whatsapp_display      text not null default '310 4192066',
  instagram_url         text not null default 'https://www.instagram.com/pvcjccastor/',
  address               text not null default 'Calle 32 # 21-15, Bucaramanga, Santander, Colombia',
  timezone              text not null default 'America/Bogota',
  business_hours        jsonb not null default '{
    "mon":[["08:00","17:00"]],"tue":[["08:00","17:00"]],"wed":[["08:00","17:00"]],
    "thu":[["08:00","17:00"]],"fri":[["08:00","17:00"]],"sat":[["08:00","17:00"]],"sun":[]
  }'::jsonb,
  default_waste_percent int not null default 10 check (waste_percent_ok(default_waste_percent)),
  quote_disclaimer      text not null default 'Precios referenciales, sujetos a confirmación de disponibilidad y cantidades.',
  wa_message_footer     text,
  updated_at            timestamptz not null default now()
);
-- función auxiliar simple para el check anterior
create or replace function waste_percent_ok(p int) returns boolean
language sql immutable as $$ select p between 0 and 40 $$;

-- Cotizaciones enviadas (log opcional, Fase 2 activable por flag)
create table quotes (
  id            uuid primary key default gen_random_uuid(),
  folio         text unique not null,               -- JC-YYYYMMDD-XXXX
  modality      quote_modality not null,
  customer_name text not null,
  customer_city text not null,
  customer_type customer_type not null,
  notes         text,
  items         jsonb not null,                     -- snapshot de líneas (producto, variante, qty, unidad, precio ref.)
  est_total     integer,                            -- suma referencial COP
  status        quote_status not null default 'sent',
  user_agent    text,
  ip_hash       text,                               -- hash con sal, nunca IP en claro
  created_at    timestamptz not null default now()
);
create index quotes_created_idx on quotes(created_at desc);

-- Administradores (solo si se usa Supabase Auth)
create table admin_users (
  user_id uuid primary key,
  email   text not null,
  role    text not null default 'admin' check (role in ('admin','editor'))
);
```

**RLS (Supabase):**
- `categories`, `products`, `product_variants`, `product_images`, `site_settings`: `select` público solo donde `is_active = true`; escritura solo para usuarios presentes en `admin_users`.
- `quotes`: sin acceso público; inserción **solo** vía Worker con service role.
- Vista pública `v_catalog_products` con los campos mínimos y el precio mínimo por producto.

**Seed inicial de categorías:** `techos-pvc`, `pisos`, `paredes`, `iluminacion`, `accesorios-perfiles` (con `sort_order` 1–5).

### 3.1 Tipos de dominio (TypeScript + Zod)

```ts
// src/types/domain.ts
import { z } from "zod";

export const Modality = z.enum(["detal", "mayor"]);
export type Modality = z.infer<typeof Modality>;

export const SaleUnit = z.enum(["unit", "box", "m2", "ml", "pack"]);
export type SaleUnit = z.infer<typeof SaleUnit>;

export const StockStatus = z.enum(["available", "on_request", "low", "out_of_stock"]);
export type StockStatus = z.infer<typeof StockStatus>;

export const CustomerType = z.enum(["hogar", "maestro", "constructora"]);
export type CustomerType = z.infer<typeof CustomerType>;

export const Variant = z.object({
  id: z.string(),
  productId: z.string(),
  sku: z.string(),
  finish: z.string().nullable(),
  color: z.string().nullable(),
  colorHex: z.string().regex(/^#[0-9A-Fa-f]{6}$/).nullable(),
  format: z.string().nullable(),
  lengthMm: z.number().int().nullable(),
  widthMm: z.number().int().nullable(),
  thicknessMm: z.number().nullable(),
  saleUnit: SaleUnit,
  coverageM2PerUnit: z.number().positive().nullable(),
  unitsPerBox: z.number().int().positive().nullable(),
  priceRetail: z.number().int().nonnegative().nullable(),
  priceWholesale: z.number().int().nonnegative().nullable(),
  wholesaleMinQty: z.number().int().positive().nullable(),
  stockStatus: StockStatus,
  isActive: z.boolean(),
});
export type Variant = z.infer<typeof Variant>;

export const Category = z.object({
  id: z.string(), slug: z.string(), name: z.string(),
  description: z.string().nullable(), imageUrl: z.string().url().nullable(),
  sortOrder: z.number().int(), isActive: z.boolean(),
});
export type Category = z.infer<typeof Category>;

export const ProductImage = z.object({
  id: z.string(), url: z.string().url(), alt: z.string(),
  sortOrder: z.number().int(), isCover: z.boolean(), variantId: z.string().nullable(),
});
export type ProductImage = z.infer<typeof ProductImage>;

export const Product = z.object({
  id: z.string(), categoryId: z.string(), slug: z.string(), name: z.string(),
  shortDesc: z.string().nullable(), longDesc: z.string().nullable(),
  specs: z.record(z.string(), z.string()),
  features: z.array(z.string()),
  isFeatured: z.boolean(), isActive: z.boolean(),
  coverImageUrl: z.string().url().nullable(),
  priceFromRetail: z.number().int().nullable(),   // calculado
  priceFromWholesale: z.number().int().nullable(),// calculado
});
export type Product = z.infer<typeof Product>;

export type ProductWithVariants = Product & {
  variants: Variant[]; images: ProductImage[]; category: Category;
};

export type ProductFilters = {
  categorySlug?: string;
  q?: string;
  finish?: string[]; color?: string[]; format?: string[];
  modality?: Modality;               // filtra variantes con precio de esa modalidad
  sort?: "relevance" | "name" | "price_asc" | "price_desc" | "newest";
  page?: number; pageSize?: number;  // default 1 / 24
};
export type Paginated<T> = { items: T[]; total: number; page: number; pageSize: number };

export type SiteSettings = {
  businessName: string; whatsappNumber: string; whatsappDisplay: string;
  instagramUrl: string; address: string; timezone: string;
  businessHours: Record<"mon"|"tue"|"wed"|"thu"|"fri"|"sat"|"sun", [string, string][]>;
  defaultWastePercent: number; quoteDisclaimer: string; waMessageFooter: string | null;
};

export type QuoteLogInput = {
  folio: string; modality: Modality; customer: CustomerInfo;
  items: QuoteLine[]; estTotal: number | null; turnstileToken: string;
};

// Cotizador
export const CustomerInfo = z.object({
  name: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(60),
  type: CustomerType,
  notes: z.string().trim().max(300).optional(),
  hp: z.string().max(0).optional(), // honeypot: debe ir vacío
});
export type CustomerInfo = z.infer<typeof CustomerInfo>;

export type QuoteLine = {
  lineId: string;
  productId: string; productName: string; productSlug: string;
  variantId: string; sku: string; variantLabel: string;   // "Nogal · Panel 25 cm × 6 m"
  qty: number;                  // en saleUnit
  saleUnit: SaleUnit;
  areaM2?: number;              // si usó calculadora
  wastePercent?: number;        // si usó calculadora
  unitPrice: number | null;     // precio referencial según modalidad al momento de agregar
};
```

---

## 4. Diseño UI/UX y sistema de diseño

### 4.1 Identidad
Referencia: logo oficial (castor con casa/estructura en naranja quemado, azul pizarra, ámbar/ocre y blanco sobre negro). Tono: **robusto, técnico, confiable**, tipo catálogo de ferretería moderna. Evitar estética genérica de plantilla.

### 4.2 Tokens (`src/styles/globals.css`, Tailwind v4)

```css
@import "tailwindcss";

@theme {
  /* Superficies oscuras */
  --color-carbon-950: #0A0A0B;
  --color-graphite-900: #14161A;
  --color-graphite-700: #262A31;   /* bordes sobre oscuro */

  /* Superficies claras */
  --color-paper-50: #F8F8F7;
  --color-stone-100: #EFEFEF;
  --color-stone-300: #D6D6D3;      /* bordes sobre claro */

  /* Marca */
  --color-brand-500: #E86A17;      /* naranja JC (CTA, activos) */
  --color-brand-600: #CF580C;      /* hover */
  --color-brand-ink: #A84708;      /* naranja texto sobre fondo claro (AA) */

  /* Estructurales */
  --color-slate-brand: #2B4C65;    /* azul pizarra */
  --color-ochre-500: #C68A38;      /* ocre/ámbar acabados */

  /* Estados */
  --color-success: #1F7A4D;
  --color-warning: #B7791F;
  --color-danger: #B3261E;

  /* Tipografía */
  --font-display: "Barlow Condensed", "Oswald", "Arial Narrow", sans-serif;
  --font-sans: "Inter", "Source Sans 3", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Radio y sombras */
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 14px;
  --shadow-card: 0 1px 2px rgb(0 0 0 / .06), 0 6px 18px rgb(0 0 0 / .08);

  /* Breakpoints */
  --breakpoint-sm: 40rem; --breakpoint-md: 48rem;
  --breakpoint-lg: 64rem; --breakpoint-xl: 80rem;
}

:root {
  --background: var(--color-paper-50);
  --foreground: var(--color-carbon-950);
  --primary: var(--color-brand-500);
  --primary-foreground: var(--color-carbon-950);
  --border: var(--color-stone-300);
  --ring: var(--color-brand-500);
}
.dark-surface { --background: var(--color-carbon-950); --foreground: var(--color-paper-50); --border: var(--color-graphite-700); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; scroll-behavior: auto !important; }
}
```

Mapear estos tokens a las variables de shadcn/ui (`--primary`, `--secondary`, `--muted`, `--accent`, `--destructive`, `--ring`, etc.) en el mismo archivo.

### 4.3 Contraste WCAG 2.2 AA (reglas obligatorias)
- **Texto sobre botón naranja `#E86A17`: usar `#0A0A0B` (≈ 6:1).** **No** usar texto blanco (≈ 3.2:1, falla AA en texto normal).
- Texto naranja sobre fondo claro: usar `--color-brand-ink #A84708` (≈ 5.5:1). El `#E86A17` sobre claro solo para elementos gráficos grandes.
- Azul pizarra `#2B4C65` sobre claro: ≈ 8:1 (apto para texto).
- Ocre `#C68A38`: apto sobre fondos oscuros (≈ 6.7:1); **solo decorativo** sobre fondos claros.
- Foco visible: anillo de 2 px `--ring` con offset 2 px en todos los interactivos. Objetivos táctiles mínimos 44 × 44 px.
- Verificar con herramienta de contraste cualquier combinación nueva.

### 4.4 Tipografía
- Titulares (`font-display`, peso 600–700, mayúsculas opcionales, `tracking-tight`): estilo catálogo.
- Cuerpo, medidas, precios y tablas (`font-sans`, `tabular-nums` en precios y medidas).
- Fuentes autoalojadas (`@fontsource`) con `font-display: swap` y subconjunto latino.

### 4.5 Layout y componentes clave
- **Navbar** (fondo `carbon-950`): logo, Catálogo, Nosotros, Contacto, indicador de estado "Abierto ahora / Cerrado" y botón **Cotizar (n)** que abre el drawer. En móvil: menú hamburguesa + barra inferior fija con "Cotizar" y WhatsApp.
- **Hero** oscuro: titular, subtítulo con detal/mayor, 2 CTA (Ver catálogo, Cotizar por WhatsApp), imagen de obra real.
- **Rejilla de catálogo:** `grid-cols-2` móvil, `md:grid-cols-3`, `xl:grid-cols-4`; tarjeta con imagen 4:3, nombre, chips de acabados, precio "Desde $X" (según modalidad seleccionada) y botón "Agregar".
- **Filtros:** barra lateral sticky en desktop; en móvil, `Sheet` de filtros con contador de resultados. Filtros reflejados en la URL (`?cat=techos-pvc&finish=nogal&mod=mayor`), para compartir y para SEO.
- **Selector de modalidad global** (Al detal / Por mayor) persistente (Zustand), que cambia los precios mostrados.
- **Detalle de producto:** galería con miniaturas y zoom, selector de variante (chips de color/acabado/formato), ficha técnica en tabla, bloque "Calculadora de material" (m² + desperdicio), botón primario "Cotizar este producto" y secundario "Preguntar por WhatsApp".
- **Drawer de cotización (Sheet lateral derecho; pantalla completa en móvil):**
  1. Lista de líneas con stepper de cantidad, selector de unidad y eliminar.
  2. Conmutador Detal/Mayor.
  3. Calculadora de desperdicio por línea (toggle, default 10 %).
  4. Datos del cliente (nombre, ciudad/zona, tipo de cliente, notas).
  5. Resumen con total referencial y aviso de horario.
  6. Botón **"Enviar cotización por WhatsApp"** (primario naranja, texto oscuro).
- **Estados:** carrito vacío con sugerencias, cargando (skeletons), sin resultados, error con reintento.
- **Movimiento (GSAP + CSS):** usar **GSAP** (`src/lib/gsap.ts`) para hero (`SplitText`, `DrawSVGPlugin`, `quickTo`), `ScrollTrigger` y `Flip`, y CSS puro para transiciones simples de UI (drawer, hover, focus); sin mezclar `motion/react` para evitar duplicar runtime. Respetar siempre `prefers-reduced-motion` con `gsap.matchMedia()`.
- **Imágenes:** `loading="lazy"`, `decoding="async"`, `srcset`/`sizes`, dimensiones explícitas (evitar CLS), formatos AVIF/WebP.
- **Idioma:** español de Colombia. `<html lang="es-CO">`. Precios con `Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 })`.
- **Aviso de precios:** "Precios referenciales; se confirman al cotizar por WhatsApp" visible en catálogo, detalle y drawer.

### 4.6 Lógica de calculadora de material

```ts
// src/lib/quote/calc.ts
export function unitsForArea(opts: {
  areaM2: number; wastePercent: number; coveragePerUnit: number;
}): { m2WithWaste: number; units: number } {
  const m2WithWaste = opts.areaM2 * (1 + opts.wastePercent / 100);
  const units = Math.ceil(m2WithWaste / opts.coveragePerUnit);
  return { m2WithWaste: Math.round(m2WithWaste * 100) / 100, units };
}

export function pickUnitPrice(v: {
  priceRetail: number | null; priceWholesale: number | null; wholesaleMinQty: number | null;
}, modality: "detal" | "mayor", qty: number): number | null {
  if (modality === "mayor" && v.priceWholesale != null &&
      (v.wholesaleMinQty == null || qty >= v.wholesaleMinQty)) return v.priceWholesale;
  return v.priceRetail; // fallback al detal; null => "Precio a consultar"
}
```

Si `modality === "mayor"` y no se alcanza `wholesaleMinQty`, mostrar aviso "Mínimo X para precio por mayor" y usar precio detal referencial.

---

## 5. Flujo exacto del mensaje de WhatsApp

### 5.1 Pasos
1. El usuario completa el formulario del drawer (validación Zod en cliente).
2. Se verifica honeypot (`hp` vacío) y tiempo mínimo desde la apertura del drawer (≥ 3 s).
3. Se genera el **folio local**: `JC-YYYYMMDD-XXXX` (fecha en `America/Bogota` + 4 caracteres alfanuméricos aleatorios sin ambiguos).
4. Se evalúa el estado del horario (`getStoreStatus`) y se agrega la línea de aviso.
5. Se sanitiza todo texto libre y se construye el mensaje.
6. Se genera `https://wa.me/573104192066?text=<encodeURIComponent(mensaje)>`.
7. (Opcional) Se registra la cotización en `/api/quotes` con Turnstile, sin bloquear la apertura de WhatsApp.
8. `window.open(url, "_blank", "noopener,noreferrer")`. Si el navegador bloquea la ventana, mostrar botón "Abrir WhatsApp" y "Copiar mensaje".
9. Pantalla de confirmación con folio y opción de vaciar o conservar el carrito.

### 5.2 Plantilla del mensaje

```
*COTIZACIÓN PVC JC CASTOR*
Folio: {folio}
Modalidad: {Al detal | Por mayor}

*Cliente*
Nombre: {nombre}
Ciudad/Zona: {ciudad}
Tipo de cliente: {Hogar | Maestro de obra | Constructora}

*Productos*
1. {productName} — {variantLabel}
   SKU: {sku}
   Cantidad: {qty} {unidad}{ (≈ {areaM2} m² + {waste}% desperdicio) }
   Precio ref.: {$unit c/u | A consultar}
2. ...

Total referencial: {$total | A confirmar}
Notas: {notas}

{aviso_horario}
_Precios referenciales, sujetos a confirmación de disponibilidad y cantidades._
```

**Aviso de horario (`{aviso_horario}`):**
- Dentro de horario: `Horario de atención: Lun–Sáb 8:00 a.m.–5:00 p.m. Te respondemos en breve.`
- Fuera de horario/domingo: `Escribes fuera de nuestro horario (Lun–Sáb 8:00 a.m.–5:00 p.m.). Tu cotización se revisará el próximo día hábil.`

### 5.3 Implementación de referencia

```ts
// src/lib/quote/whatsapp.ts
import type { CustomerInfo, Modality, QuoteLine, SiteSettings } from "@/types/domain";

const MAX_URL_LEN = 1900;     // margen seguro para wa.me
const MAX_LINES = 25;

export function sanitize(input: string, max = 120): string {
  return input
    .normalize("NFKC")
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, " ") // control/bidi/zero-width
    .replace(/https?:\/\/\S+/gi, "[enlace omitido]")                  // evita enlaces inyectados
    .replace(/[*_~`>]/g, "")                                          // formato de WhatsApp
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function makeFolio(now = new Date()): string {
  const d = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" })
    .format(now).replaceAll("-", "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `JC-${d}-${code}`;
}

const DAY_KEYS = ["sun","mon","tue","wed","thu","fri","sat"] as const;

export function getStoreStatus(settings: SiteSettings, now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: settings.timezone, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(now);
  const wd = parts.find(p => p.type === "weekday")!.value.toLowerCase().slice(0, 3);
  const hh = parts.find(p => p.type === "hour")!.value.replace("24", "00");
  const mm = parts.find(p => p.type === "minute")!.value;
  const key = DAY_KEYS.find(k => k === wd) ?? "sun";
  const minutes = Number(hh) * 60 + Number(mm);
  const ranges = settings.businessHours[key] ?? [];
  const open = ranges.some(([a, b]) => {
    const [ah, am] = a.split(":").map(Number); const [bh, bm] = b.split(":").map(Number);
    return minutes >= ah * 60 + am && minutes < bh * 60 + bm;
  });
  return { isOpen: open };
}

const fmtCOP = (n: number) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

const UNIT_LABEL = { unit: "und", box: "caja(s)", m2: "m²", ml: "ml", pack: "paquete(s)" } as const;
const CUSTOMER_LABEL = { hogar: "Hogar", maestro: "Maestro de obra", constructora: "Constructora" } as const;

export function buildWhatsAppMessage(args: {
  folio: string; modality: Modality; customer: CustomerInfo;
  lines: QuoteLine[]; settings: SiteSettings; now?: Date;
}): string {
  const { folio, modality, customer, lines, settings } = args;
  const open = getStoreStatus(settings, args.now).isOpen;

  const body = lines.slice(0, MAX_LINES).map((l, i) => {
    const area = l.areaM2
      ? ` (≈ ${l.areaM2} m² + ${l.wastePercent ?? 0}% desperdicio)` : "";
    const price = l.unitPrice != null ? fmtCOP(l.unitPrice) + " c/u" : "A consultar";
    return [
      `${i + 1}. ${sanitize(l.productName, 80)} — ${sanitize(l.variantLabel, 80)}`,
      `   SKU: ${sanitize(l.sku, 40)}`,
      `   Cantidad: ${l.qty} ${UNIT_LABEL[l.saleUnit]}${area}`,
      `   Precio ref.: ${price}`,
    ].join("\n");
  }).join("\n");

  const priced = lines.every(l => l.unitPrice != null);
  const total = priced ? fmtCOP(lines.reduce((s, l) => s + (l.unitPrice as number) * l.qty, 0)) : "A confirmar";

  const hours = open
    ? "Horario de atención: Lun–Sáb 8:00 a.m.–5:00 p.m. Te respondemos en breve."
    : "Escribes fuera de nuestro horario (Lun–Sáb 8:00 a.m.–5:00 p.m.). Tu cotización se revisará el próximo día hábil.";

  return [
    "*COTIZACIÓN PVC JC CASTOR*",
    `Folio: ${folio}`,
    `Modalidad: ${modality === "mayor" ? "Por mayor" : "Al detal"}`,
    "",
    "*Cliente*",
    `Nombre: ${sanitize(customer.name, 60)}`,
    `Ciudad/Zona: ${sanitize(customer.city, 60)}`,
    `Tipo de cliente: ${CUSTOMER_LABEL[customer.type]}`,
    "",
    "*Productos*",
    body,
    "",
    `Total referencial: ${total}`,
    customer.notes ? `Notas: ${sanitize(customer.notes, 300)}` : "",
    "",
    hours,
    `_${settings.quoteDisclaimer}_`,
  ].filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): { url: string; tooLong: boolean } {
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  return { url, tooLong: url.length > MAX_URL_LEN };
}
```

**Reglas:**
- Si `tooLong` es `true`, no abrir el enlace directamente: mostrar el mensaje completo con botón "Copiar" y abrir `https://wa.me/573104192066` sin texto. Alternativa: dividir en dos mensajes.
- El número de destino **siempre** sale de configuración (`site_settings`/`VITE_WHATSAPP_NUMBER`), nunca de la entrada del usuario.
- Mensaje de contacto rápido (sin carrito): `https://wa.me/573104192066?text=` + `Hola, quiero información sobre materiales de PVC.`
- Cada producto tiene también un enlace directo de consulta con nombre y SKU de la variante seleccionada.

---

## 6. Estructura de carpetas recomendada (Antigravity)

```
pvc-jc-castor/
├─ AGENTS.md                      # (o GEMINI.md) este documento resumido como contexto maestro
├─ docs/
│  └─ SPEC.md                     # este archivo completo
├─ public/
│  ├─ favicon.svg  apple-touch-icon.png  og-default.jpg
│  ├─ robots.txt
│  └─ brand/ (logo.svg, logo-mono.svg)
├─ migrations/
│  ├─ postgres/0001_init.sql  0002_rls.sql  0003_seed.sql
│  └─ d1/0001_init.sql  0002_seed.sql
├─ src/
│  ├─ main.tsx  App.tsx  router.tsx
│  ├─ config/
│  │  ├─ business.ts              # datos oficiales (fallback estático)
│  │  └─ env.ts                   # validación Zod de import.meta.env
│  ├─ styles/globals.css          # @theme + tokens shadcn
│  ├─ types/domain.ts
│  ├─ components/
│  │  ├─ ui/                      # shadcn (button, sheet, dialog, select, etc.)
│  │  ├─ layout/ (Navbar, Footer, MobileBar, StoreStatusBadge)
│  │  ├─ catalog/ (ProductCard, ProductGrid, Filters, ModalityToggle, VariantPicker, SpecsTable, Gallery)
│  │  ├─ quote/ (QuoteDrawer, QuoteLineItem, WasteCalculator, CustomerForm, QuoteSummary)
│  │  └─ seo/ (Seo.tsx, JsonLd.tsx)
│  ├─ features/
│  │  ├─ catalog/ (queries.ts, useCatalogFilters.ts)
│  │  ├─ quote/ (useQuoteStore.ts, selectors.ts)
│  │  └─ admin/ (ProductForm, VariantTable, ImageUploader, SettingsForm, AuthGuard)
│  ├─ lib/
│  │  ├─ api.ts                   # fetch tipado a /api
│  │  ├─ format.ts  utils.ts
│  │  ├─ data/repository.ts       # contrato
│  │  └─ quote/ (calc.ts, whatsapp.ts, antispam.ts)
│  ├─ pages/
│  │  ├─ Home.tsx  Catalog.tsx  ProductDetail.tsx  QuotePage.tsx
│  │  ├─ About.tsx  Contact.tsx  Terms.tsx  NotFound.tsx
│  │  └─ admin/ (Login.tsx  Dashboard.tsx  Products.tsx  ProductEdit.tsx  Categories.tsx  Settings.tsx)
│  └─ server/                     # Worker (Hono)
│     ├─ index.ts                 # app.fetch + rutas /api
│     ├─ routes/ (public.ts, admin.ts, quotes.ts, sitemap.ts, upload.ts)
│     ├─ middleware/ (auth.ts, rateLimit.ts, turnstile.ts, security-headers.ts)
│     ├─ adapters/ (supabase.ts, d1.ts, index.ts)
│     └─ seo/ (jsonld.ts, htmlRewriter.ts)
├─ tests/ (unit/, e2e/)
├─ components.json                # shadcn
├─ wrangler.jsonc
├─ vite.config.ts  tsconfig.json  eslint.config.js  package.json
└─ .env.example  .dev.vars.example
```

**Convenciones:** alias `@/` → `src/`. Un componente por archivo, nombres en PascalCase. Sin lógica de negocio dentro de componentes de UI: va en `lib/` o `features/`. Todo dato externo pasa por Zod.

### 6.1 Estado del carrito (Zustand)

```ts
// src/features/quote/useQuoteStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QuoteLine, Modality, CustomerInfo } from "@/types/domain";

type QuoteState = {
  modality: Modality;
  lines: QuoteLine[];
  customer: Partial<CustomerInfo>;
  isOpen: boolean;
  openedAt: number | null;
  setModality: (m: Modality) => void;
  addLine: (l: Omit<QuoteLine, "lineId">) => void;
  updateQty: (lineId: string, qty: number) => void;
  removeLine: (lineId: string) => void;
  setCustomer: (c: Partial<CustomerInfo>) => void;
  setOpen: (v: boolean) => void;
  clear: () => void;
};
// Persistir en localStorage con clave "jc-quote-v1" y versión para migraciones.
// No persistir datos personales sensibles más allá de nombre/ciudad/tipo, con opción "Olvidar mis datos".
```

---

## 7. Plan de implementación y QA

### 7.1 Fases

| Fase | Entregables | Resultado verificable |
|---|---|---|
| **0. Bootstrap** | Repo, Vite 8 + React + TS, Tailwind v4, shadcn, ESLint/Prettier, alias, tokens, fuentes | `npm run dev` muestra layout base con tokens de marca |
| **1. Datos** | Migraciones, seed, contrato `CatalogRepository`, adaptador elegido, Worker Hono con rutas públicas | `/api/products` y `/api/categories` responden JSON validado por Zod |
| **2. Catálogo** | Home, rejilla, filtros en URL, búsqueda, modalidad, detalle con galería y ficha | Filtrar y compartir URL reproduce el mismo resultado |
| **3. Cotizador** | Store, drawer, calculadora, validación, mensaje WhatsApp, folio, estado de horario | El enlace abre WhatsApp con el mensaje exacto de la sección 5 |
| **4. Admin** | Auth, CRUD productos/variantes/categorías, subida de imágenes, ajustes del sitio | Editar un precio en admin se refleja en el catálogo sin desplegar |
| **5. SEO y rendimiento** | Meta/OG, JSON-LD, sitemap dinámico, robots, imágenes optimizadas, caché edge | Lighthouse y checklist 7.2 en verde |
| **6. Endurecimiento y lanzamiento** | Antispam, rate limit, CSP, pruebas E2E, dominio, redirects, monitoreo | Despliegue a producción y prueba real de cotización |
| **Fase 2 (posterior)** | Log de cotizaciones, PDF, analítica, roles, calculadora por habitación | Según sección 1.3 |

### 7.2 Criterios de aceptación y checklist QA

**Funcional**
- [ ] Filtros por categoría, acabado/color, formato y modalidad funcionan combinados y se reflejan en la URL.
- [ ] Cambiar entre Al detal y Por mayor actualiza precios en catálogo, detalle y drawer.
- [ ] Productos sin precio muestran "Precio a consultar" y se pueden cotizar igual.
- [ ] Calculadora: `unitsForArea` redondea hacia arriba; desperdicio configurable (0–40 %, default 10 %).
- [ ] El mensaje de WhatsApp coincide con la plantilla; el número destino es `573104192066`.
- [ ] El aviso de horario es correcto para: sábado 4:59 p.m., sábado 5:00 p.m., domingo y lunes 7:59 a.m. (zona `America/Bogota`).
- [ ] Mensajes largos activan el modo "copiar mensaje" sin romper el flujo.
- [ ] El carrito persiste al recargar y se puede vaciar.
- [ ] CRUD de admin funciona; un usuario no autenticado recibe 401/403 en `/api/admin/*`.

**Rendimiento**
- [ ] Lighthouse móvil: Performance ≥ 90, SEO ≥ 95, Best Practices ≥ 95.
- [ ] LCP < 2.5 s, INP < 200 ms, CLS < 0.1 (4G simulado).
- [ ] JS inicial < 200 KB gzip; admin cargado con `lazy()` (no afecta el bundle público).
- [ ] Imágenes en AVIF/WebP con `srcset`; héroe con `fetchpriority="high"`.
- [ ] Respuestas de catálogo cacheadas en edge (`Cache-Control: public, s-maxage=300, stale-while-revalidate=600`) e invalidadas al editar en admin.

**Accesibilidad (WCAG 2.2 AA)**
- [ ] Contrastes según 4.3; texto sobre botón naranja en `#0A0A0B`.
- [ ] Navegación completa por teclado; foco visible; el drawer atrapa y devuelve el foco; `Esc` cierra.
- [ ] Etiquetas, `aria-live` para cambios del carrito, `alt` en todas las imágenes, orden de encabezados correcto.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Pruebas con lector de pantalla en el flujo de cotización.

**Móvil**
- [ ] Diseño verificado desde 360 px; sin scroll horizontal.
- [ ] Objetivos táctiles ≥ 44 px; barra inferior fija no tapa contenido.
- [ ] Filtros y drawer a pantalla completa, usables con una mano.
- [ ] Teclados adecuados (`inputMode`, `autocomplete`) en los campos del formulario.

**Seguridad y antispam**
- [ ] Honeypot y tiempo mínimo en el formulario de cotización.
- [ ] Turnstile + rate limit (p. ej. 5 solicitudes/min por IP hasheada) en `/api/quotes`.
- [ ] Sanitización y límites de longitud aplicados en cliente **y** servidor (Zod).
- [ ] Sin secretos en el bundle (`grep` de claves antes del deploy); RLS activa y probada.
- [ ] CSP sin `unsafe-inline` en scripts; cabeceras de seguridad presentes.
- [ ] Subidas de imagen limitadas por tipo y tamaño.

**SEO**
- [ ] `<title>` y `meta description` únicos por ruta; canonical correcto; `lang="es-CO"`.
- [ ] Open Graph y Twitter Card con imagen 1200×630.
- [ ] JSON-LD válido (ver 7.3) en Home y `Product` en cada detalle.
- [ ] `robots.txt` bloquea `/admin` y `/api/admin`; `sitemap.xml` incluye categorías y productos activos.
- [ ] Registrar el sitio en Google Search Console y completar/verificar el perfil de Google Business Profile para Bucaramanga.

### 7.3 JSON-LD `LocalBusiness`/`Store` (Home)

```json
{
  "@context": "https://schema.org",
  "@type": "Store",
  "name": "PVC JC CASTOR",
  "description": "Comercializadora de materiales de remodelación en PVC: techos, paredes, pisos, iluminación y accesorios, al detal y por mayor.",
  "url": "https://pvcjccastor.com",
  "telephone": "+57 310 4192066",
  "image": "https://pvcjccastor.com/og-default.jpg",
  "sameAs": ["https://www.instagram.com/pvcjccastor/"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Calle 32 # 21-15",
    "addressLocality": "Bucaramanga",
    "addressRegion": "Santander",
    "addressCountry": "CO"
  },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "08:00", "closes": "17:00" }
  ],
  "areaServed": { "@type": "AdministrativeArea", "name": "Santander, Colombia" }
}
```

Agregar `geo` (latitud/longitud verificadas) y `priceRange` cuando se confirmen. Para páginas de producto usar `Product` con `offers` solo si hay precio; si es referencial, indicarlo en la descripción y evitar afirmar disponibilidad.

### 7.4 `robots.txt`

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin
Sitemap: https://pvcjccastor.com/sitemap.xml
```

---

## 8. Comandos de arranque, build y deploy en Cloudflare

### 8.1 Arranque

```bash
# Requisitos: Node.js LTS vigente, npm (o pnpm) y cuenta de Cloudflare
npm create vite@latest pvc-jc-castor -- --template react-ts
cd pvc-jc-castor
npm install

# Estilos y UI
npm install tailwindcss @tailwindcss/vite
npx shadcn@latest init
npx shadcn@latest add button input select sheet dialog badge tabs table form skeleton sonner checkbox label textarea

# Dependencias de la app
npm install motion lucide-react @tanstack/react-query zustand zod react-hook-form @hookform/resolvers react-router react-helmet-async
npm install @fontsource-variable/inter @fontsource/barlow-condensed

# Edge / API
npm install hono
npm install -D wrangler @cloudflare/vite-plugin @cloudflare/workers-types

# Si DATA_PROVIDER=supabase
npm install @supabase/supabase-js

# Desarrollo
npm run dev
```

`vite.config.ts` (esquema):

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss(), cloudflare()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});
```

### 8.2 `wrangler.jsonc` (esquema)

```jsonc
{
  "name": "pvc-jc-castor",
  "main": "src/server/index.ts",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./dist/client",
    "not_found_handling": "single-page-application",
    "binding": "ASSETS"
  },
  "observability": { "enabled": true },
  "vars": { "DATA_PROVIDER": "supabase" },
  // Solo si DATA_PROVIDER=d1:
  "d1_databases": [{ "binding": "DB", "database_name": "pvc-jc-castor", "database_id": "<ID>" }],
  // Solo si se usa R2 para imágenes:
  "r2_buckets": [{ "binding": "IMAGES", "bucket_name": "pvc-jc-castor-images" }]
}
```

> Ajustar `directory` y `main` según lo que genere el plugin de Cloudflare para Vite en la versión instalada, y actualizar `compatibility_date` a una fecha reciente.

### 8.3 Scripts (`package.json`)

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "typecheck": "tsc -b --noEmit",
    "test": "vitest run",
    "e2e": "playwright test",
    "deploy": "npm run build && wrangler deploy",
    "cf-typegen": "wrangler types",
    "db:d1:create": "wrangler d1 create pvc-jc-castor",
    "db:d1:migrate:local": "wrangler d1 migrations apply pvc-jc-castor --local",
    "db:d1:migrate:prod": "wrangler d1 migrations apply pvc-jc-castor --remote"
  }
}
```

### 8.4 Deploy

```bash
# 1) Autenticación
npx wrangler login

# 2) Secretos de producción (los necesarios según el proveedor elegido)
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler secret put SUPABASE_JWT_SECRET
npx wrangler secret put TURNSTILE_SECRET_KEY

# 3) (Solo D1) crear y migrar base
npm run db:d1:create
npm run db:d1:migrate:prod

# 4) Build + deploy
npm run deploy

# 5) Dominio personalizado y caché
#    Dashboard de Cloudflare -> Workers & Pages -> pvc-jc-castor -> Settings -> Domains & Routes
#    Activar SSL/TLS "Full (strict)", Always Use HTTPS, HTTP/3 y compresión Brotli.

# 6) (Si se usa Cloudflare Access) crear la aplicación para /admin* y /api/admin*
```

### 8.5 Verificación posterior al deploy
1. Abrir el sitio y recorrer: Home → Catálogo → Detalle → Agregar → Cotizar → verificar el mensaje en WhatsApp.
2. Confirmar que `/admin` exige autenticación y que `/api/admin/*` devuelve 401 sin sesión.
3. Revisar `/sitemap.xml`, `/robots.txt` y el JSON-LD con la prueba de resultados enriquecidos de Google.
4. Ejecutar Lighthouse móvil contra producción y revisar los logs de Workers.

---

## 9. Reglas para el agente (Antigravity)

1. Seguir este documento como fuente de verdad; ante ambigüedad, elegir la opción más simple compatible con el MVP y dejar un comentario `// DECISION:` con el motivo.
2. TypeScript estricto, sin `any`; toda entrada externa validada con Zod.
3. No agregar pasarela de pagos ni checkout. El único canal de conversión es WhatsApp.
4. Los datos del negocio (teléfono, horario, dirección) nunca se escriben a mano en componentes: se leen de `business.ts` o `site_settings`.
5. Respetar los contrastes de la sección 4.3, en especial el texto oscuro sobre naranja.
6. Mantener las animaciones sobrias y desactivables (`prefers-reduced-motion`).
7. Cada fase termina con `npm run typecheck && npm run lint && npm run test && npm run build` sin errores.
8. No exponer secretos con prefijo `VITE_`; las claves de servicio solo viven en el Worker.