-- Row Level Security (Supabase)
alter table categories       enable row level security;
alter table products         enable row level security;
alter table product_images   enable row level security;
alter table product_variants enable row level security;
alter table site_settings    enable row level security;
alter table quotes           enable row level security;
alter table admin_users      enable row level security;

-- Lectura pública solo de registros activos
create policy "public_read_categories" on categories
  for select using (is_active = true);

create policy "public_read_products" on products
  for select using (is_active = true);

create policy "public_read_product_images" on product_images
  for select using (
    exists (select 1 from products p where p.id = product_images.product_id and p.is_active = true)
  );

create policy "public_read_variants" on product_variants
  for select using (
    is_active = true and
    exists (select 1 from products p where p.id = product_variants.product_id and p.is_active = true)
  );

create policy "public_read_settings" on site_settings
  for select using (id = 1);

-- Escritura solo para usuarios registrados en admin_users
create policy "admin_write_categories" on categories
  for all using (exists (select 1 from admin_users au where au.user_id = auth.uid()));

create policy "admin_write_products" on products
  for all using (exists (select 1 from admin_users au where au.user_id = auth.uid()));

create policy "admin_write_images" on product_images
  for all using (exists (select 1 from admin_users au where au.user_id = auth.uid()));

create policy "admin_write_variants" on product_variants
  for all using (exists (select 1 from admin_users au where au.user_id = auth.uid()));

create policy "admin_write_settings" on site_settings
  for all using (exists (select 1 from admin_users au where au.user_id = auth.uid() and au.role = 'admin'));

-- Quotes: sin acceso público; inserción solo desde el Worker con service role
create policy "admin_read_quotes" on quotes
  for select using (exists (select 1 from admin_users au where au.user_id = auth.uid()));

-- Vista pública resumida con precios mínimos
create or replace view v_catalog_products as
select
  p.id,
  p.category_id,
  p.slug,
  p.name,
  p.short_desc,
  p.long_desc,
  p.specs,
  p.features,
  p.is_featured,
  p.is_active,
  (
    select pi.url from product_images pi
    where pi.product_id = p.id
    order by pi.is_cover desc, pi.sort_order asc
    limit 1
  ) as cover_image_url,
  (
    select min(v.price_retail) from product_variants v
    where v.product_id = p.id and v.is_active = true and v.price_retail is not null
  ) as price_from_retail,
  (
    select min(v.price_wholesale) from product_variants v
    where v.product_id = p.id and v.is_active = true and v.price_wholesale is not null
  ) as price_from_wholesale
from products p
where p.is_active = true;
