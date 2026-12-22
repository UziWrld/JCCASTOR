-- Migración inicial PVC JC CASTOR (Cloudflare D1 / SQLite)

CREATE TABLE IF NOT EXISTS categories (
  id          TEXT PRIMARY KEY,
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  description TEXT,
  image_url   TEXT,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  is_active   INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS products (
  id              TEXT PRIMARY KEY,
  category_id     TEXT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  slug            TEXT UNIQUE NOT NULL,
  name            TEXT NOT NULL,
  short_desc      TEXT,
  long_desc       TEXT,
  specs           TEXT NOT NULL DEFAULT '{}',
  features        TEXT NOT NULL DEFAULT '[]',
  is_featured     INTEGER NOT NULL DEFAULT 0 CHECK (is_featured IN (0, 1)),
  is_active       INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  seo_title       TEXT,
  seo_description TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS products_category_idx ON products(category_id) WHERE is_active = 1;
CREATE INDEX IF NOT EXISTS products_slug_idx ON products(slug);

CREATE TABLE IF NOT EXISTS product_images (
  id         TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  variant_id TEXT,
  url        TEXT NOT NULL,
  alt        TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_cover   INTEGER NOT NULL DEFAULT 0 CHECK (is_cover IN (0, 1))
);
CREATE INDEX IF NOT EXISTS product_images_product_idx ON product_images(product_id, sort_order);

CREATE TABLE IF NOT EXISTS product_variants (
  id                   TEXT PRIMARY KEY,
  product_id           TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku                  TEXT UNIQUE NOT NULL,
  finish               TEXT,
  color                TEXT,
  color_hex            TEXT,
  format               TEXT,
  length_mm            INTEGER,
  width_mm             INTEGER,
  thickness_mm         REAL,
  sale_unit            TEXT NOT NULL DEFAULT 'unit' CHECK (sale_unit IN ('unit', 'box', 'm2', 'ml', 'pack')),
  coverage_m2_per_unit REAL,
  units_per_box        INTEGER,
  price_retail         INTEGER CHECK (price_retail IS NULL OR price_retail >= 0),
  price_wholesale      INTEGER CHECK (price_wholesale IS NULL OR price_wholesale >= 0),
  wholesale_min_qty    INTEGER CHECK (wholesale_min_qty IS NULL OR wholesale_min_qty > 0),
  stock_status         TEXT NOT NULL DEFAULT 'available' CHECK (stock_status IN ('available', 'on_request', 'low', 'out_of_stock')),
  stock_qty            INTEGER,
  is_active            INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
  sort_order           INTEGER NOT NULL DEFAULT 0,
  created_at           TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at           TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS variants_product_idx ON product_variants(product_id) WHERE is_active = 1;

CREATE TABLE IF NOT EXISTS site_settings (
  id                    INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  business_name         TEXT NOT NULL DEFAULT 'PVC JC CASTOR',
  whatsapp_number       TEXT NOT NULL DEFAULT '573104192066',
  whatsapp_display      TEXT NOT NULL DEFAULT '310 4192066',
  instagram_url         TEXT NOT NULL DEFAULT 'https://www.instagram.com/pvcjccastor/',
  address               TEXT NOT NULL DEFAULT 'Calle 32 # 21-15, Bucaramanga, Santander, Colombia',
  timezone              TEXT NOT NULL DEFAULT 'America/Bogota',
  business_hours        TEXT NOT NULL DEFAULT '{"mon":[["08:00","17:00"]],"tue":[["08:00","17:00"]],"wed":[["08:00","17:00"]],"thu":[["08:00","17:00"]],"fri":[["08:00","17:00"]],"sat":[["08:00","17:00"]],"sun":[]}',
  default_waste_percent INTEGER NOT NULL DEFAULT 10 CHECK (default_waste_percent BETWEEN 0 AND 40),
  quote_disclaimer      TEXT NOT NULL DEFAULT 'Precios referenciales, sujetos a confirmación de disponibilidad y cantidades.',
  wa_message_footer     TEXT,
  updated_at            TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS quotes (
  id            TEXT PRIMARY KEY,
  folio         TEXT UNIQUE NOT NULL,
  modality      TEXT NOT NULL CHECK (modality IN ('detal', 'mayor')),
  customer_name TEXT NOT NULL,
  customer_city TEXT NOT NULL,
  customer_type TEXT NOT NULL CHECK (customer_type IN ('hogar', 'maestro', 'constructora')),
  notes         TEXT,
  items         TEXT NOT NULL,
  est_total     INTEGER,
  status        TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent', 'contacted', 'closed', 'discarded')),
  user_agent    TEXT,
  ip_hash       TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS quotes_created_idx ON quotes(created_at DESC);
