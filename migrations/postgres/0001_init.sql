create extension if not exists "pgcrypto";
create extension if not exists "unaccent";
create extension if not exists "pg_trgm";

-- Función auxiliar (definida antes de site_settings para el CHECK constraint)
create or replace function waste_percent_ok(p int) returns boolean
language sql immutable as $$ select p between 0 and 40 $$;

-- Enums
create type quote_modality as enum ('detal', 'mayor');
create type stock_status   as enum ('available', 'on_request', 'low', 'out_of_stock');
create type sale_unit      as enum ('unit', 'box', 'm2', 'ml', 'pack');
create type customer_type  as enum ('hogar', 'maestro', 'constructora');
create type quote_status   as enum ('sent', 'contacted', 'closed', 'discarded');

-- Categorías
create table categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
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
  id              uuid primary key default gen_random_uuid(),
  category_id     uuid not null references categories(id) on delete restrict,
  slug            text unique not null,
  name            text not null,
  short_desc      text,
  long_desc       text,
  specs           jsonb not null default '{}'::jsonb,
  features        text[] not null default '{}',
  is_featured     boolean not null default false,
  is_active       boolean not null default true,
  seo_title       text,
  seo_description text,
  search_vector   tsvector generated always as (
    to_tsvector('spanish', unaccent(coalesce(name,'') || ' ' || coalesce(short_desc,'')))
  ) stored,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index products_category_idx on products(category_id) where is_active;
create index products_search_idx   on products using gin(search_vector);

-- Imágenes de producto
create table product_images (
  id         uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  variant_id uuid,
  url        text not null,
  alt        text not null,
  sort_order int  not null default 0,
  is_cover   boolean not null default false
);
create index product_images_product_idx on product_images(product_id, sort_order);

-- Variantes
create table product_variants (
  id                   uuid primary key default gen_random_uuid(),
  product_id           uuid not null references products(id) on delete cascade,
  sku                  text unique not null,
  finish               text,
  color                text,
  color_hex            text,
  format               text,
  length_mm            int,
  width_mm             int,
  thickness_mm         numeric(6,2),
  sale_unit            sale_unit not null default 'unit',
  coverage_m2_per_unit numeric(8,3),
  units_per_box        int,
  price_retail         integer,
  price_wholesale      integer,
  wholesale_min_qty    int,
  stock_status         stock_status not null default 'available',
  stock_qty            int,
  is_active            boolean not null default true,
  sort_order           int not null default 0,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  check (price_retail is null or price_retail >= 0),
  check (price_wholesale is null or price_wholesale >= 0)
);
create index variants_product_idx on product_variants(product_id) where is_active;

-- Configuración del sitio (una sola fila)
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

-- Cotizaciones enviadas (log opcional)
create table quotes (
  id            uuid primary key default gen_random_uuid(),
  folio         text unique not null,
  modality      quote_modality not null,
  customer_name text not null,
  customer_city text not null,
  customer_type customer_type not null,
  notes         text,
  items         jsonb not null,
  est_total     integer,
  status        quote_status not null default 'sent',
  user_agent    text,
  ip_hash       text,
  created_at    timestamptz not null default now()
);
create index quotes_created_idx on quotes(created_at desc);

-- Administradores (Supabase Auth)
create table admin_users (
  user_id uuid primary key,
  email   text not null,
  role    text not null default 'admin' check (role in ('admin','editor'))
);
