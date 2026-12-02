-- ============================================================
-- Dried Seafood Global
-- Supabase-Only Consolidation, Normalized CMS Tables,
-- RBAC Admin Profiles, Storage Bucket, RLS & Initial Seeds
-- Safe & Idempotent Additive Migration
-- ============================================================

-- ============================================================
-- 1. EXTEND EXISTING TABLES SAFELY (NO BREAKING CHANGES)
-- ============================================================

-- PRODUCTS
alter table public.products
  add column if not exists packaging text,
  add column if not exists storage_path text,
  add column if not exists category_id text,
  add column if not exists specifications jsonb default '{}'::jsonb;

create index if not exists idx_products_published
  on public.products(is_published, featured, created_at desc);

-- ARTICLES
alter table public.articles
  add column if not exists title_en text,
  add column if not exists title_ar text,
  add column if not exists excerpt_en text,
  add column if not exists excerpt_ar text,
  add column if not exists content_en text,
  add column if not exists content_ar text,
  add column if not exists cover_image text,
  add column if not exists author_name text,
  add column if not exists author_role text,
  add column if not exists author_avatar text,
  add column if not exists tags text,
  add column if not exists read_time text,
  add column if not exists published_at_label text,
  add column if not exists featured boolean not null default false,
  add column if not exists seo_keywords text,
  add column if not exists storage_path text;

update public.articles
set
  cover_image = coalesce(cover_image, image_url),
  author_name = coalesce(author_name, author)
where cover_image is null or author_name is null;

-- ARTICLE COMMENTS
alter table public.article_comments
  add column if not exists created_label text;

update public.article_comments
set status = coalesce(nullif(trim(status), ''), 'approved')
where status is null or trim(status) = '';

-- INQUIRIES
alter table public.inquiries
  add column if not exists contact_person text,
  add column if not exists company_name text,
  add column if not exists inquiry_type text,
  add column if not exists commodity text,
  add column if not exists destination_country text,
  add column if not exists origin_country text,
  add column if not exists destination_port text,
  add column if not exists packaging text,
  add column if not exists delivery_date text,
  add column if not exists estimated_weight numeric,
  add column if not exists volume_tons numeric,
  add column if not exists shipping_terms text,
  add column if not exists notes text,
  add column if not exists reply_notes text,
  add column if not exists ip_location text,
  add column if not exists ssl_encrypted boolean not null default true,
  add column if not exists submitted_at timestamptz;

update public.inquiries
set
  contact_person = coalesce(contact_person, name),
  company_name = coalesce(company_name, company),
  destination_country = coalesce(destination_country, country),
  commodity = coalesce(commodity, product),
  submitted_at = coalesce(submitted_at, created_at),
  status = case
    when status = 'reviewed' then 'in_review'
    when status = 'responded' then 'quoted'
    when status is null or trim(status) = '' then 'new'
    else status
  end;

-- GALLERY
alter table public.gallery
  add column if not exists title_en text,
  add column if not exists title_ar text,
  add column if not exists location text,
  add column if not exists location_en text,
  add column if not exists location_ar text,
  add column if not exists date text,
  add column if not exists description_en text,
  add column if not exists description_ar text,
  add column if not exists tags jsonb not null default '[]'::jsonb,
  add column if not exists dimensions text,
  add column if not exists storage_path text;

create index if not exists idx_gallery_published_order
  on public.gallery(is_published, sort_order asc, created_at desc);

-- SEO SETTINGS
alter table public.seo_settings
  add column if not exists site_title text,
  add column if not exists focus_keywords text,
  add column if not exists canonical_url text,
  add column if not exists author text,
  add column if not exists structured_data_type text not null default 'Corporation',
  add column if not exists robots_index boolean not null default true,
  add column if not exists robots_follow boolean not null default true,
  add column if not exists sitemap_count integer not null default 24,
  add column if not exists ssl_grade text not null default 'A+',
  add column if not exists google_search_console_key text,
  add column if not exists google_analytics_id text,
  add column if not exists google_tag_manager_id text,
  add column if not exists google_merchant_center_id text,
  add column if not exists google_business_profile_url text;

-- ============================================================
-- 2. NORMALIZED CMS & RBAC TABLES
-- ============================================================

create table if not exists public.product_categories (
  id text primary key,
  slug text not null unique,
  name text not null,
  name_en text,
  name_ar text,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.website_settings (
  id text primary key,
  company_name text not null default 'Dried Seafood Global',
  legal_name text not null default 'PT Samdura Bara Persada',
  tagline text,
  description text,
  hotline text,
  support_email text,
  sales_email text,
  headquarters text,
  working_hours text,
  registration_no text,
  tax_id text,
  nib text,
  pirt text,
  social_media jsonb not null default '{}'::jsonb,
  office_locations jsonb not null default '[]'::jsonb,
  stats jsonb not null default '[]'::jsonb,
  certifications jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id text primary key,
  buyer_name text not null,
  buyer_role text,
  company_name text,
  country text,
  flag text,
  avatar_url text,
  commodity_purchased text,
  volume_annually text,
  rating integer not null default 5,
  comment text not null,
  verified_transaction boolean not null default true,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id text primary key,
  title text not null,
  category text,
  icon text,
  summary text,
  description text,
  features jsonb not null default '[]'::jsonb,
  metrics jsonb not null default '[]'::jsonb,
  image_url text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.partners (
  id text primary key,
  name text not null,
  category text,
  description text,
  description_en text,
  description_ar text,
  logo_url text,
  initials text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.team_members (
  id text primary key,
  name text not null,
  role text,
  bio text,
  image_url text,
  linkedin text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id text primary key,
  question text not null,
  answer text not null,
  category text not null default 'general',
  locale text not null default 'id',
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_profiles (
  id text primary key,
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  username text not null unique,
  email text not null unique,
  name text not null,
  role text not null default 'admin' check (role in ('super_admin', 'admin', 'editor', 'author')),
  avatar_url text,
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_admin_profiles_auth_user_id
  on public.admin_profiles(auth_user_id);

create table if not exists public.analytics_settings (
  id text primary key,
  ga4_measurement_id text,
  gtm_container_id text,
  meta_pixel_id text,
  gsc_verification text,
  bing_verification text,
  is_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ============================================================
-- 3. UPDATED_AT TRIGGERS FOR NEW TABLES
-- ============================================================

drop trigger if exists product_categories_set_updated_at on public.product_categories;
create trigger product_categories_set_updated_at
before update on public.product_categories
for each row execute function public.set_updated_at();

drop trigger if exists website_settings_set_updated_at on public.website_settings;
create trigger website_settings_set_updated_at
before update on public.website_settings
for each row execute function public.set_updated_at();

drop trigger if exists testimonials_set_updated_at on public.testimonials;
create trigger testimonials_set_updated_at
before update on public.testimonials
for each row execute function public.set_updated_at();

drop trigger if exists services_set_updated_at on public.services;
create trigger services_set_updated_at
before update on public.services
for each row execute function public.set_updated_at();

drop trigger if exists partners_set_updated_at on public.partners;
create trigger partners_set_updated_at
before update on public.partners
for each row execute function public.set_updated_at();

drop trigger if exists team_members_set_updated_at on public.team_members;
create trigger team_members_set_updated_at
before update on public.team_members
for each row execute function public.set_updated_at();

drop trigger if exists faqs_set_updated_at on public.faqs;
create trigger faqs_set_updated_at
before update on public.faqs
for each row execute function public.set_updated_at();

drop trigger if exists admin_profiles_set_updated_at on public.admin_profiles;
create trigger admin_profiles_set_updated_at
before update on public.admin_profiles
for each row execute function public.set_updated_at();

drop trigger if exists analytics_settings_set_updated_at on public.analytics_settings;
create trigger analytics_settings_set_updated_at
before update on public.analytics_settings
for each row execute function public.set_updated_at();

-- ============================================================
-- 4. RBAC HELPER & ROW LEVEL SECURITY (RLS)
-- ============================================================

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where auth_user_id = auth.uid()
      and is_active = true
      and role in ('super_admin', 'admin', 'editor')
  );
$$;

alter table public.products enable row level security;
alter table public.product_categories enable row level security;
alter table public.articles enable row level security;
alter table public.article_comments enable row level security;
alter table public.inquiries enable row level security;
alter table public.gallery enable row level security;
alter table public.seo_settings enable row level security;
alter table public.website_settings enable row level security;
alter table public.testimonials enable row level security;
alter table public.services enable row level security;
alter table public.partners enable row level security;
alter table public.team_members enable row level security;
alter table public.faqs enable row level security;
alter table public.admin_profiles enable row level security;
alter table public.analytics_settings enable row level security;

-- PRODUCTS POLICIES
drop policy if exists "Public read published products" on public.products;
create policy "Public read published products"
  on public.products for select
  using (is_published = true and coalesce(status, 'published') = 'published');

drop policy if exists "Admin full access products" on public.products;
create policy "Admin full access products"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

-- PRODUCT CATEGORIES POLICIES
drop policy if exists "Public read active product categories" on public.product_categories;
create policy "Public read active product categories"
  on public.product_categories for select
  using (is_active = true);

drop policy if exists "Admin full access product categories" on public.product_categories;
create policy "Admin full access product categories"
  on public.product_categories for all
  using (public.is_admin())
  with check (public.is_admin());

-- ARTICLES POLICIES
drop policy if exists "Public read published articles" on public.articles;
create policy "Public read published articles"
  on public.articles for select
  using (coalesce(status, 'published') = 'published');

drop policy if exists "Admin full access articles" on public.articles;
create policy "Admin full access articles"
  on public.articles for all
  using (public.is_admin())
  with check (public.is_admin());

-- ARTICLE COMMENTS POLICIES
drop policy if exists "Public read approved comments" on public.article_comments;
create policy "Public read approved comments"
  on public.article_comments for select
  using (coalesce(status, 'approved') = 'approved');

drop policy if exists "Public insert comments" on public.article_comments;
create policy "Public insert comments"
  on public.article_comments for insert
  with check (
    article_id is not null
    and comment is not null
    and length(trim(comment)) > 0
  );

drop policy if exists "Admin manage comments" on public.article_comments;
create policy "Admin manage comments"
  on public.article_comments for all
  using (public.is_admin())
  with check (public.is_admin());

-- INQUIRIES POLICIES (NO PUBLIC SELECT!)
drop policy if exists "Public submit inquiries" on public.inquiries;
create policy "Public submit inquiries"
  on public.inquiries for insert
  with check (
    name is not null and length(trim(name)) > 0
    and email is not null and length(trim(email)) > 3
    and message is not null and length(trim(message)) > 0
  );

drop policy if exists "Admin read and manage inquiries" on public.inquiries;
create policy "Admin read and manage inquiries"
  on public.inquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- GALLERY POLICIES
drop policy if exists "Public read published gallery" on public.gallery;
create policy "Public read published gallery"
  on public.gallery for select
  using (is_published = true);

drop policy if exists "Admin full access gallery" on public.gallery;
create policy "Admin full access gallery"
  on public.gallery for all
  using (public.is_admin())
  with check (public.is_admin());

-- SEO SETTINGS POLICIES
drop policy if exists "Public read seo settings" on public.seo_settings;
create policy "Public read seo settings"
  on public.seo_settings for select
  using (true);

drop policy if exists "Admin manage seo settings" on public.seo_settings;
create policy "Admin manage seo settings"
  on public.seo_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- WEBSITE SETTINGS POLICIES
drop policy if exists "Public read website settings" on public.website_settings;
create policy "Public read website settings"
  on public.website_settings for select
  using (true);

drop policy if exists "Admin manage website settings" on public.website_settings;
create policy "Admin manage website settings"
  on public.website_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- TESTIMONIALS / SERVICES / PARTNERS / TEAM / FAQS / ANALYTICS POLICIES
drop policy if exists "Public read published testimonials" on public.testimonials;
create policy "Public read published testimonials" on public.testimonials for select using (is_published = true);
drop policy if exists "Admin manage testimonials" on public.testimonials;
create policy "Admin manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read published services" on public.services;
create policy "Public read published services" on public.services for select using (is_published = true);
drop policy if exists "Admin manage services" on public.services;
create policy "Admin manage services" on public.services for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read published partners" on public.partners;
create policy "Public read published partners" on public.partners for select using (is_published = true);
drop policy if exists "Admin manage partners" on public.partners;
create policy "Admin manage partners" on public.partners for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read published team" on public.team_members;
create policy "Public read published team" on public.team_members for select using (is_published = true);
drop policy if exists "Admin manage team" on public.team_members;
create policy "Admin manage team" on public.team_members for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read published faqs" on public.faqs;
create policy "Public read published faqs" on public.faqs for select using (is_published = true);
drop policy if exists "Admin manage faqs" on public.faqs;
create policy "Admin manage faqs" on public.faqs for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read analytics settings" on public.analytics_settings;
create policy "Public read analytics settings" on public.analytics_settings for select using (true);
drop policy if exists "Admin manage analytics settings" on public.analytics_settings;
create policy "Admin manage analytics settings" on public.analytics_settings for all using (public.is_admin()) with check (public.is_admin());

-- ADMIN PROFILES POLICIES
drop policy if exists "Admin read own or all admin profiles" on public.admin_profiles;
create policy "Admin read own or all admin profiles"
  on public.admin_profiles for select
  using (auth.uid() = auth_user_id or public.is_admin());

drop policy if exists "Super admin manage admin profiles" on public.admin_profiles;
create policy "Super admin manage admin profiles"
  on public.admin_profiles for all
  using (
    exists (
      select 1 from public.admin_profiles
      where auth_user_id = auth.uid() and is_active = true and role = 'super_admin'
    )
  )
  with check (
    exists (
      select 1 from public.admin_profiles
      where auth_user_id = auth.uid() and is_active = true and role = 'super_admin'
    )
  );

-- ============================================================
-- 5. SUPABASE STORAGE BUCKET ('gallery') & STORAGE POLICIES
-- ============================================================

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read gallery storage" on storage.objects;
create policy "Public read gallery storage"
  on storage.objects for select
  using (bucket_id = 'gallery');

drop policy if exists "Admin upload gallery storage" on storage.objects;
create policy "Admin upload gallery storage"
  on storage.objects for insert
  with check (bucket_id = 'gallery' and public.is_admin());

drop policy if exists "Admin update gallery storage" on storage.objects;
create policy "Admin update gallery storage"
  on storage.objects for update
  using (bucket_id = 'gallery' and public.is_admin());

drop policy if exists "Admin delete gallery storage" on storage.objects;
create policy "Admin delete gallery storage"
  on storage.objects for delete
  using (bucket_id = 'gallery' and public.is_admin());

-- ============================================================
-- 6. IDEMPOTENT INITIAL PRODUCTION SEED DATA
--    (Executed once safely on fresh DB; ON CONFLICT DO NOTHING)
-- ============================================================

insert into public.product_categories (id, slug, name, name_en, name_ar, sort_order) values
  ('cat-teri', 'ikan-teri-bilis', 'Ikan Teri & Bilis Kering', 'Dried Anchovy & Whitebait', 'الأنشوجة والسمك الأبيض المجفف', 1),
  ('cat-ikan-asin', 'ikan-asin', 'Ikan Asin Olahan Tradisional', 'Traditional Processed Salted Fish', 'الأسماك المملحة التقليدية', 2),
  ('cat-cumi', 'cumi-sotong', 'Cumi & Sotong Kering', 'Dried Squid & Cuttlefish', 'الحبار والسيبيا المجففة', 3),
  ('cat-fish-maw', 'fish-maw', 'Gelembung Ikan / Fish Maw', 'Fish Maw', 'حويصلات الأسماك', 4),
  ('cat-teripang', 'teripang', 'Teripang & Hasil Laut Eksklusif', 'Sea Cucumber & Exclusive Seafood', 'خيار البحر والمأكولات البحرية الفاخرة', 5),
  ('cat-olahan', 'hasil-laut-pangan', 'Hasil Laut & Pangan', 'Seafood & Food Products', 'المأكولات البحرية والمواد الغذائية', 6)
on conflict (id) do nothing;

insert into public.seo_settings (
  id, site_name, site_url, site_title, meta_title, meta_description,
  keywords, focus_keywords, canonical_url, og_image_url, author,
  structured_data_type, robots_index, robots_follow, sitemap_count, ssl_grade,
  default_locale, supported_locales, google_business_profile_url
) values (
  'default',
  'Dried Seafood Global',
  'https://www.driedseafoodglobal.com',
  'Dried Seafood Global - Eksportir Resmi Produk Ikan & Hasil Laut Khas Indonesia',
  'Dried Seafood Global - Eksportir Resmi Produk Ikan & Hasil Laut Khas Indonesia',
  'Eksportir resmi terpercaya produk ikan asin, teri nasi super, cumi kering, gelembung ikan (fish maw), dan hasil laut Nusantara berstandar HACCP dan KKP ke 28+ negara.',
  '["dried seafood global","ikan asin indonesia","teri medan indonesia","cumi kering indonesia","supplier fish maw","indonesian dried fish supplier","ikan asin jambal roti"]',
  '["dried seafood global","ikan asin indonesia","teri medan indonesia","cumi kering indonesia","supplier fish maw","indonesian dried fish supplier","ikan asin jambal roti"]',
  'https://www.driedseafoodglobal.com/',
  'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=1200&q=80',
  'PT Samdura Bara Persada',
  'Corporation',
  true,
  true,
  24,
  'A+',
  'en',
  '["en","id","ar"]',
  'https://maps.app.goo.gl/FPr8vRSe7E3dz3xZA'
) on conflict (id) do nothing;

insert into public.website_settings (
  id, company_name, legal_name, tagline, description, hotline,
  support_email, sales_email, headquarters, working_hours,
  registration_no, tax_id, nib, pirt, social_media
) values (
  'default',
  'Dried Seafood Global',
  'PT Samdura Bara Persada',
  'Supplying Indonesia''s Finest Dried Seafood & Heritage Marine Products Worldwide',
  'Perusahaan eksportir terkemuka produk ikan asin, teri nasi super, cumi kering, gelembung ikan (fish maw), dan hasil laut kering khas Nusantara dengan sertifikasi HACCP, KKP, dan standar karantina perikanan internasional.',
  '+62 889-8558-2838',
  'info@driedseafoodglobal.com',
  'info@driedseafoodglobal.com',
  'Lapangan, Morodemak, Kec. Bonang, Kabupaten Demak, Jawa Tengah 59552, Indonesia',
  'Senin - Sabtu: 08:00 - 18:00 WIB (Hotline Korporat 24/7 Siap Melayani)',
  'AHU-0034189.AH.01.01.TAHUN 2014',
  '02.768.914.5-043.000',
  '1408230135849',
  '5023315010556-31',
  '{"instagram":"https://www.instagram.com/driedseafoodglobal/","facebook":"https://www.facebook.com/profile.php?id=61594404034774","threads":"https://www.threads.com/@driedseafoodglobal"}'::jsonb
) on conflict (id) do nothing;

insert into public.analytics_settings (
  id, meta_pixel_id, is_enabled
) values (
  'default', '1421795956555912', true
) on conflict (id) do nothing;

insert into public.products (
  id, name, indonesian_name, slug, sku, category, hs_code, origin,
  specification, supply_capacity, certifications, key_markets,
  image_url, gallery_images, description, price_usd_per_kg, price_idr_per_kg,
  moq_kg, status, is_published, featured, meta_title, meta_description
) values
  (
    'exp-teri-nasi',
    'Super White Anchovy / Teri Nasi Belawan Grade AAA',
    'Ikan Teri Nasi Super Putih & Teri Medan Asli',
    'dried-anchovy',
    'DSG-TERI-NASI',
    'Ikan Teri & Bilis Kering',
    '0305.59.90',
    'Belawan (Sumatera Utara), Tuban & Pasuruan (Jawa Timur)',
    '{"grade":"Super AAA Grade (Ukuran 1.5 - 2.5 cm, Utuh & Putih Bersih)","moisture":"10% - 12% Max (Kadar Garam 2% - 4% Low Salt)","packaging":"100g/250g/500g Vacuum Pouch / 10 Kg Master Carton Box","moq":"500 Kg (LCL) / 1 x 20ft FCL (12 Metric Tons)","shelfLife":"12 Bulan dalam suhu ruang kering / 24 Bulan chiller","colorTexture":"Putih Gading Alami, Renyah, Non-Formalin, Bebas Pemutih"}',
    '80 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate BKIPM","SKP KKP RI","Halal BPJPH","US FDA Registered"]',
    '["Hong Kong","Singapura","Taiwan","Malaysia","Amerika Serikat (USA)"]',
    '/images/products/exp-teri-nasi-1.png',
    '["/images/products/exp-teri-nasi-1.png","/images/products/exp-teri-nasi-2.png"]',
    'Ikan teri nasi kualitas super grade yang dikeringkan secara higienis menggunakan teknologi pengering modern. Berwarna putih gading alami tanpa bahan kimia pemutih, bercita rasa gurih renyah, dan sangat digemari pasar Asia Timur serta supermarket diaspora.',
    14.5, 230000, 500, 'published', true, true,
    'Super White Anchovy / Teri Nasi Belawan Grade AAA | Dried Seafood Global',
    'Eksportir resmi ikan teri nasi super putih Belawan Grade AAA higienis non-formalin standar ekspor.'
  ),
  (
    'exp-ikan-jambal',
    'Salted Dried Giant Catfish Fillet (Ikan Asin Jambal Roti)',
    'Ikan Asin Jambal Roti Super Gurih Khas Pangandaran & Cilacap',
    'dried-fish',
    'DSG-JAMBAL-ROTI',
    'Ikan Asin Olahan Tradisional',
    '0305.59.20',
    'Pangandaran (Jawa Barat), Cilacap (Jawa Tengah), & Muara Angke (Jakarta)',
    '{"grade":"Super Roti Premium (Daging Tebal Merekah / Empuk Seperti Roti)","moisture":"18% - 22% (Semi-Dry Cured Fillet)","packaging":"Vacuum Sealed Individually (500g - 1kg) + 20 Kg Master Box","moq":"1 x 20ft FCL (14 Metric Tons) / 1.000 Kg LCL","shelfLife":"8 Bulan dalam suhu ruang / 18 Bulan suhu sejuk","colorTexture":"Daging Cokelat Keemasan, Tekstur Lembut, Bebas Formalin"}',
    '60 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate KKP","SKP KKP RI","Halal BPJPH"]',
    '["Singapura","Malaysia","Brunei Darussalam","Australia","Belanda"]',
    '/images/products/exp-ikan-a-1.png',
    '["/images/products/exp-ikan-a-1.png","/images/products/exp-ikan-a-2.png","/images/products/exp-ikan-a-3.png"]',
    'Dibuat dari ikan manyung liar segar pilihan dengan proses fermentasi garam alami tradisional. Daging tebal yang merekah lembut saat digoreng menyerupai tekstur roti, menjadikannya primadona kuliner ikan asin khas Indonesia berkelas ekspor.',
    11.2, 178000, 1000, 'published', true, true,
    'Salted Dried Giant Catfish Fillet (Ikan Asin Jambal Roti) | Dried Seafood Global',
    'Ikan asin jambal roti super khas Pangandaran & Cilacap bebas formalin bersertifikat HACCP.'
  ),
  (
    'exp-cumi-kering',
    'Sun-Dried Squid & Loligo Baby Cuttlefish',
    'Cumi Kering Sero Pilihan & Baby Cumi Kering Super',
    'dried-squid',
    'DSG-CUMI-SERO',
    'Cumi & Sotong Kering',
    '0307.49.20',
    'Bangka Belitung, Tegal (Jawa Tengah), & Laut Jawa',
    '{"grade":"Premium Grade A (Ukuran 4-6 cm Baby Cumi & 12-18 cm Cumi Sero)","moisture":"14% - 16% Max","packaging":"Vacuum Pack 500g / 1 Kg + Master Carton 15 Kg","moq":"500 Kg via Air Cargo / 10 Metric Tons via Sea FCL","shelfLife":"12 Bulan dalam penyimpanan dehumidified","colorTexture":"Cokelat Kemerahan Alami, Daging Kenyal, Aroma Harum Gurih"}',
    '45 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate BKIPM","Halal BPJPH","US FDA Registered"]',
    '["Korea Selatan","Tiongkok","Taiwan","Jepang","Singapura"]',
    '/images/products/exp-ikan-b-1.png',
    '["/images/products/exp-ikan-b-1.png","/images/products/exp-ikan-b-2.png","/images/products/exp-ikan-b-3.png"]',
    'Cumi-cumi segar hasil tangkapan pancing sero yang langsung dibersihkan dan dikeringkan di bawah terik matahari pesisir. Menghasilkan rasa manis alami sari laut tanpa garam berlebih.',
    16.8, 265000, 500, 'published', true, true,
    'Sun-Dried Squid & Loligo Baby Cuttlefish | Dried Seafood Global',
    'Cumi kering sero dan baby cumi super kualitas ekspor Indonesia.'
  ),
  (
    'exp-fish-maw',
    'Indonesian Premium Dried Fish Maw (Gelembung Ikan Gulama & Kakap)',
    'Gelembung Ikan / Fish Maw Kering Kualitas Mewah',
    'fish-maw',
    'DSG-FISH-MAW',
    'Gelembung Ikan / Fish Maw',
    '0305.72.00',
    'Merauke (Papua), Bagan Siapi-api (Riau), & Pontianak (Kalimantan Barat)',
    '{"grade":"Imperial First Grade (Thick Wall, Clean Amber Hue, Deep Collagen)","moisture":"Max 8.0%","packaging":"Gift Box Luxury Wood Case (1 Kg) / Air Cargo Carton (10 Kg)","moq":"25 Kg via Priority Air Freight / 100 Kg Konsolidasi","shelfLife":"5 Tahun (semakin lama semakin tinggi nilai gastronominya)","colorTexture":"Kuning Keemasan Jernih, Bebas Noda Darah, Sangat Tebal"}',
    '5 Metrik Ton / Bulan',
    '["Health Certificate BKIPM","CITES Non-Endangered Verification","Halal BPJPH","Certificate of Origin (COO Form E)"]',
    '["Hong Kong (Sheung Wan Market)","Guangdong (Tiongkok)","Singapura","Taiwan","Kanada"]',
    '/images/products/exp-ikan-c-1.png',
    '["/images/products/exp-ikan-c-1.png","/images/products/exp-ikan-c-2.png"]',
    'Gelembung renang ikan air tawar dan laut dalam pilihan yang kaya kolagen murni. Disortir secara cermat satu per satu oleh spesialis kami untuk memenuhi standar perjamuan haute-cuisine Tiongkok.',
    240.0, 3800000, 25, 'published', true, true,
    'Indonesian Premium Dried Fish Maw | Dried Seafood Global',
    'Gelembung ikan gulama & kakap kualitas imperial untuk ekspor Hong Kong & Tiongkok.'
  ),
  (
    'exp-teripang',
    'Wild-Harvested Dried Sea Cucumber (Teripang Pasir & Gosok)',
    'Teripang Kering Super (Sandfish & Black Teatfish)',
    'sea-cucumber',
    'DSG-TERIPANG',
    'Teripang & Hasil Laut Eksklusif',
    '0308.19.20',
    'Kepulauan Aru (Maluku), Kupang (NTT), & Kepulauan Selayar',
    '{"grade":"Super Grade 1 (20-30 pcs/kg & 40-50 pcs/kg)","moisture":"Max 7.0% (Fully Sun-Dried & Smoked Cured)","packaging":"Vacuum Sealed Pack 1 Kg + Master Carton 20 Kg","moq":"50 Kg (Via Air Cargo Express) / 500 Kg Sea Cargo","shelfLife":"36 Bulan dalam wadah tertutup kering","colorTexture":"Hitam Keabuan Bersih, Bentuk Simetris, Tidak Retak"}',
    '8 Metrik Ton / Bulan',
    '["Health Certificate BKIPM KKP","Sertifikat Bebas Logam Berat","Halal BPJPH","Form E COO"]',
    '["Hong Kong","Guangzhou (Tiongkok)","Singapura","Malaysia","Amerika Serikat"]',
    '/images/products/exp-ikan-d-1.png',
    '["/images/products/exp-ikan-d-1.png","/images/products/exp-ikan-d-2.png","/images/products/exp-ikan-d-3.png"]',
    'Teripang hasil tangkapan nelayan selam tradisional dari dasar laut terumbu karang yang bersih. Diproses melalui perebusan higienis dan pengasapan cermat dengan rasio ekspansi di atas 6x.',
    115.0, 1820000, 50, 'published', true, false,
    'Wild-Harvested Dried Sea Cucumber | Dried Seafood Global',
    'Teripang pasir dan gosok tangkapan alam khas perairan timur Indonesia standar ekspor.'
  ),
  (
    'exp-udang-ebi',
    'Super Red Sun-Dried Prawns / Ebi Kering Pilihan',
    'Ebi / Udang Kering Super Manis Gurih Alami',
    'dried-shrimp',
    'DSG-UDANG-EBI',
    'Hasil Laut & Pangan',
    '0306.95.20',
    'Bagan Siapi-api (Riau), Juwana (Jawa Tengah), & Tarakan (Kalimantan Utara)',
    '{"grade":"Super Grade A (Warna Jingga Kemerahan Alami, Kulit Terkelupas Bersih)","moisture":"10% - 13% Max","packaging":"Food-Grade Polythene Bag (5 Kg) + 20 Kg Master Box","moq":"1.000 Kg (LCL) / 1 x 20ft FCL (15 Metric Tons)","shelfLife":"12 Bulan dalam suhu ruang kering sejuk","colorTexture":"Oranye Kemerahan, Aroma Harum Sedap, Bebas Zat Pewarna Buatan"}',
    '50 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate BKIPM","SKP KKP RI","Halal BPJPH"]',
    '["Taiwan","Jepang","Singapura","Hong Kong","Uni Emirat Arab"]',
    '/images/products/exp-ikan-e-1.png',
    '["/images/products/exp-ikan-e-1.png","/images/products/exp-ikan-e-2.png","/images/products/exp-ikan-e-3.png"]',
    'Udang ebi kering kualitas nomor satu yang diproduksi dari udang segar tangkapan laut dangkal. Cita rasa manis gurih alami tanpa MSG atau pewarna buatan.',
    18.0, 285000, 1000, 'published', true, true,
    'Super Red Sun-Dried Prawns / Ebi Kering | Dried Seafood Global',
    'Ebi kering manis gurih alami tanpa pewarna buatan standar ekspor.'
  ),
  (
    'exp-tenggiri-kering',
    'Traditional Salted Spanish Mackerel Fillet (Tenggiri Papan Kering)',
    'Ikan Asin Tenggiri Batang & Papan Fillet Ekspor',
    'dried-spanish-mackerel',
    'DSG-TENGGIRI',
    'Ikan Asin Olahan Tradisional',
    '0305.59.30',
    'Laut Jawa, Lampung, & Selat Sunda',
    '{"grade":"Grade A Thick Cut Fillet (Bersih Tanpa Sisik, Bebas Tulang Utama)","moisture":"16% - 18% (Firm Dry Cured)","packaging":"Individual Shrink Wrap + 10 Kg Master Carton","moq":"1.000 Kg / 1 x 20ft Container (14 Metric Tons)","shelfLife":"10 Bulan dalam suhu kering terkontrol","colorTexture":"Daging Putih Mengkilap, Padat Gurih, Non-Formalin"}',
    '35 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate KKP","Halal BPJPH"]',
    '["Singapura","Malaysia","Australia","Belanda","Kanada"]',
    '/images/products/exp-ikan-f-1.png',
    '["/images/products/exp-ikan-f-1.png","/images/products/exp-ikan-f-2.png","/images/products/exp-ikan-f-3.png","/images/products/exp-ikan-f-4.png"]',
    'Fillet ikan tenggiri segar yang diasinkan dengan garam laut murni bermutu tinggi. Dagingnya yang padat dan aroma sedap menjadi pilihan restoran seafood Asia Tenggara.',
    13.5, 214000, 1000, 'published', true, false,
    'Traditional Salted Spanish Mackerel Fillet | Dried Seafood Global',
    'Fillet tenggiri asin papan kualitas ekspor higienis non-formalin.'
  ),
  (
    'exp-ikan-gabus',
    'Sun-Dried Snakehead Fish Fillet (Ikan Asin Gabus Kering Rawa)',
    'Ikan Asin Gabus Pilihan & Bilis Kering Danau Toba',
    'dried-snakehead-fish',
    'DSG-GABUS',
    'Ikan Asin Olahan Tradisional',
    '0305.59.40',
    'Palembang (Sumatera Selatan), Banjarmasin (Kalimantan Selatan), & Danau Toba',
    '{"grade":"Grade A Butterfly Cut (Fillet Belah Kupu-Kupu Tanpa Kepala)","moisture":"12% - 14% Max (Kering Garing)","packaging":"Vacuum Bag 250g/500g + Master Box 15 Kg","moq":"500 Kg LCL / 10 Metric Tons FCL","shelfLife":"12 Bulan dalam penyimpanan sejuk","colorTexture":"Cokelat Terang Alami, Kering Renyah, Kaya Albumin"}',
    '30 Metrik Ton / Bulan',
    '["HACCP Grade A","Health Certificate BKIPM","Halal BPJPH"]',
    '["Singapura","Malaysia","Taiwan","Jepang"]',
    '/images/products/exp-ikan-c-1.png',
    '["/images/products/exp-ikan-c-1.png"]',
    'Ikan gabus rawa segar kaya protein dan albumin tinggi, dibelah butterfly dan dikeringkan hingga garing sempurna untuk pasar ekspor Asia Tenggara.',
    12.5, 198000, 500, 'published', true, false,
    'Sun-Dried Snakehead Fish Fillet | Dried Seafood Global',
    'Ikan asin gabus butterfly cut kaya albumin kualitas ekspor.'
  )
on conflict (id) do nothing;

insert into public.articles (
  id, title, slug, excerpt, content, category, author, author_name, author_role, author_avatar,
  image_url, cover_image, tags, read_time, published_at, published_at_label, status, featured, seo_keywords
) values
  (
    'blog-1',
    'Standar Mutu Ekspor Ikan Teri Nasi & Teri Medan ke Pasar Asia Timur & ASEAN',
    'standar-mutu-ekspor-teri-nasi-teri-medan',
    'Kriteria ketat kadar air < 12%, warna putih bersih alami tanpa pemutih, dan protokol sortasi bertingkat untuk menembus pasar ritel premium di Taiwan, Hong Kong, dan Singapura.',
    E'Ikan teri nasi (Stolephorus commersonii) dan teri Medan merupakan salah satu komoditas perikanan kering khas Indonesia yang memiliki permintaan sangat tinggi di pasar internasional.\n\n### 1. Seleksi Bahan Baku Segar\nIkan teri langsung diproses dalam waktu kurang dari 3 jam setelah mendarat di pelabuhan perikanan.\n\n### 2. Pengeringan Solar Dome Higienis\nDengan sistem Solar Dome Dryer, suhu dan sirkulasi udara terkontrol sempurna tanpa risiko pencemaran debu atau lalat.\n\n### 3. Jaminan Bebas Formalin & Uji Histamin\nSetiap lot produksi diuji di laboratorium terakreditasi ISO 17025 dengan jaminan nol kandungan formalin maupun boraks.',
    'ekspor-pasar',
    'Dr. Rina Kusuma, S.Pi.',
    'Dr. Rina Kusuma, S.Pi.',
    'Head of QA & Quarantine Compliance',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    '/images/blog/standar-mutu-teri-nasi.png',
    '/images/blog/standar-mutu-teri-nasi.png',
    '["Teri Nasi Super","Ekspor Ikan Kering","Standar Mutu","HACCP Grade A"]',
    '5 menit baca',
    '2026-02-28T08:00:00Z',
    '28 Februari 2026',
    'published',
    true,
    '["teri nasi indonesia","ikan teri medan","standar karantina ikan","dried anchovy supplier"]'
  ),
  (
    'blog-2',
    'Panduan Karantina Ikan KKP & Pengurusan Health Certificate (HC) Ekspor',
    'panduan-karantina-ikan-health-certificate-ekspor',
    'Langkah taktis pengurusan dokumen resmi Badan Karantina Ikan KKP (BKIPM), pengujian organoleptik, dan penerbitan Certificate of Origin untuk tarif preferensi 0%.',
    E'Menghadapi regulasi ketat kepabeanan internasional, kelengkapan sertifikat karantina perikanan adalah syarat mutlak agar barang tidak tertahan di pelabuhan masuk.\n\n### Dokumen Kunci yang Wajib Dimiliki:\n* **Health Certificate (HC) BKIPM:** Membuktikan produk ikan kering aman dari cemaran mikroba berbahaya.\n* **Certificate of Analysis (COA):** Hasil uji lab independen atas parameter kadar air dan histamin.\n* **COO Form E & Form D:** Fasilitas bea masuk nol persen bagi importir Tiongkok dan ASEAN.',
    'regulasi-sertifikasi',
    'Ir. H. Bambang Priyono',
    'Ir. H. Bambang Priyono',
    'CEO & Founder',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    '/images/blog/panduan-karantina-ikan.png',
    '/images/blog/panduan-karantina-ikan.png',
    '["Health Certificate","BKIPM KKP","Dokumen Ekspor","Kepatuhan Regulasi"]',
    '6 menit baca',
    '2026-02-15T08:00:00Z',
    '15 Februari 2026',
    'published',
    false,
    '["health certificate ikan","karantina perikanan","ekspor hasil laut","Form E Tiongkok"]'
  ),
  (
    'blog-3',
    'Gelembung Ikan (Fish Maw) Indonesia: Nilai Ekonomis dan Standar Grading Ekspor',
    'gelembung-ikan-fish-maw-indonesia-grading-ekspor',
    'Mengenal komoditas laut eksklusif bernilai tinggi, karakteristik Fish Maw Gulama dan Kakap, serta metode pengeringan alami untuk menjaga kandungan kolagen.',
    E'Gelembung renang ikan (Fish Maw) merupakan komoditas laut kering premium dengan nilai jual tinggi di pasar Tiongkok Raya dan Asia Timur.\n\nKualitas Fish Maw dinilai berdasarkan ketebalan dinding, kejernihan serat saat diterawang cahaya, dan ketiadaan bintik darah.',
    'kualitas-higienitas',
    'Kenneth Chen',
    'Kenneth Chen',
    'Director of Asian Seafood Trade',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    '/images/blog/gelembung-ikan-fish-maw.png',
    '/images/blog/gelembung-ikan-fish-maw.png',
    '["Fish Maw","Gelembung Ikan","Komoditas Mewah","Perdagangan Asia"]',
    '4 menit baca',
    '2026-02-04T08:00:00Z',
    '04 Februari 2026',
    'published',
    false,
    '["supplier fish maw","gelembung ikan ekspor","fish maw indonesia","isinglass"]'
  ),
  (
    'blog-4',
    'Pemberdayaan Nelayan Tradisional & Standar Keberlanjutan Hasil Laut Kering',
    'pemberdayaan-nelayan-dan-keberlanjutan-seafood',
    'Komitmen kemitraan rantai pasok maritim yang adil bersama ribuan keluarga nelayan tangkap di pesisir Sumatera, Jawa, dan Sulawesi.',
    E'Keberlanjutan pasokan ikan kering bermutu tinggi berakar dari kesejahteraan para nelayan mitra. Kami memberikan edukasi pengolahan higienis di atas perahu, garam laut murni bersertifikat, dan kepastian harga beli stabil.',
    'nelayan-keberlanjutan',
    'Hendra Tanudjaja, S.T.',
    'Hendra Tanudjaja, S.T.',
    'Director of Marine Logistics',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
    '/images/blog/pemberdayaan-nelayan-dan-keberlanjutan-seafood.png',
    '/images/blog/pemberdayaan-nelayan-dan-keberlanjutan-seafood.png',
    '["Pemberdayaan Nelayan","Fair Trade","Keberlanjutan","Pesisir Indonesia"]',
    '5 menit baca',
    '2026-01-22T08:00:00Z',
    '22 Januari 2026',
    'published',
    false,
    '["nelayan indonesia","rantai pasok ikan","sustainable seafood","tanggung jawab sosial"]'
  )
on conflict (id) do nothing;

insert into public.article_comments (id, article_id, name, email, comment, status, created_at, created_label)
values (
  'c-1',
  'blog-1',
  'Lawrence Wong (Procurement Manager - Sing Lun Seafood)',
  'wong@singlunmarine.com',
  'Kualitas teri nasi dari Dried Seafood Global sangat luar biasa. Putih bersih, renyah saat digoreng, dan packaging vakumnya sangat rapi untuk etalase supermarket kami di Jurong.',
  'approved',
  '2026-03-01T08:00:00Z',
  '01 Maret 2026'
) on conflict (id) do nothing;

insert into public.gallery (
  id, title, category, image_url, location, date, description, tags, sort_order, is_published
) values
  ('gal-1', 'Sentra Pengeringan & Sortasi Teri Nasi Super Pilihan', 'processing', '/images/gallery/surtir-teri-nasi-super.png', 'Sentra Pengolahan Muara Baru & Belawan', '15 Agustus 2025', 'Proses pemilihan dan sortasi ikan teri nasi putih super grade tanpa bahan pengawet kimia dengan penjemuran higienis di atas rak stainless steel mesh.', '["Teri Nasi Super","Higiene Pangan","Sortasi Manual","Grade A"]'::jsonb, 1, true),
  ('gal-2', 'Fasilitas Dehumidified Storage Berstandar HACCP KKP', 'storage', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80', 'Kawasan Industri Perikanan Marunda, Jakarta Utara', '10 Juli 2025', 'Gudang penyimpanan kering berkelembaban terkontrol (RH < 55%) seluas 18.500 m² yang melindungi produk dari jamur dan menjaga aroma khas hasil laut.', '["Dehumidified Storage","HACCP Grade A","Bebas Hama","Steril"]'::jsonb, 2, true),
  ('gal-3', 'Grading Gelembung Ikan (Fish Maw) & Teripang Kering Super', 'commodities', '/images/gallery/grading-fish-maw.png', 'Fasilitas Ekspor Premium Muara Baru, Jakarta', '02 Mei 2025', 'Pemeriksaan ketebalan, kejernihan, dan kadar air gelembung ikan (fish maw) kelas premium untuk pasar restoran mewah dan pengobatan tradisional Hong Kong.', '["Fish Maw","Gelembung Ikan","Luxury Seafood","Hong Kong Trade"]'::jsonb, 3, true),
  ('gal-4', 'Pemuatan Kontainer Ekspor Ikan Asin Jambal Roti & Tenggiri', 'shipping', 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80', 'Terminal Petikemas Tanjung Priok Jakarta', '28 Juni 2025', 'Pemuatan 1 x 40ft High Cube Container berisi ikan asin jambal roti dan tenggiri kering dengan moisture absorber desiccant untuk tujuan Los Angeles, USA.', '["Ekspor FCL","Tanjung Priok","Moisture Absorber","USA Trade"]'::jsonb, 4, true),
  ('gal-5', 'Ruang Pengemasan Higienis Vacuum Seal & Retail Pouch', 'storage', 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80', 'Sentra Produksi & Pengemasan Marunda', '18 April 2025', 'Area pengemasan steril kedap udara dengan mesin continuous band sealer dan automatic vacuum packaging untuk pesanan private label supermarket diaspora.', '["Vacuum Packaging","Private Label","Kemasan Ritel","Food Grade"]'::jsonb, 5, true),
  ('gal-6', 'Uji Laboratorium Bebas Formalin & Uji Histamin Karantina', 'storage', '/images/gallery/lab-testing-formalin.png', 'Laboratorium Mutu Terpadu Dried Seafood Global', '04 September 2025', 'Pengujian ketat setiap batch untuk menjamin 0% formalin, kadar air < 14%, serta kadar garam yang presisi sebelum penerbitan Health Certificate resmi.', '["Lab Testing","Zero Formalin","BKIPM KKP","Health Certificate"]'::jsonb, 6, true),
  ('gal-7', 'Teknologi Pengeringan Solar Dome Dryer Higienis', 'processing', '/images/gallery/solar-dome-dryer.png', 'Sentra Nelayan Binaan Pantura Jawa Tengah', '12 Januari 2026', 'Kubah pengering bertenaga surya tertutup yang melindungi ikan teri dan cumi dari debu, lalat, dan kontaminasi udara luar dengan sirkulasi panas merata.', '["Solar Dome","Higiene Pengeringan","Bebas Lalat","Pemberdayaan Nelayan"]'::jsonb, 7, true),
  ('gal-8', 'Pengiriman Kargo Udara Kilat Prioritas ke Bandara Internasional', 'shipping', 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=80', 'Area Kargo Bandara Soekarno-Hatta (CGK)', '20 Februari 2026', 'Pemberangkatan kargo udara berpendingin dan segel tamper-evident untuk komoditas fish maw dan ebi kualitas super ke Changi Singapura dan Hong Kong.', '["Air Cargo","Express Transit","Fish Maw","Seafood Ekspor"]'::jsonb, 8, true),
  ('gal-9', 'Kemitraan Nelayan Pesisir Tangkap Ramah Lingkungan', 'sustainability', '/images/gallery/nelayan-tangkap-ramah-lingkungan.png', 'Sentra Nelayan Pesisir Pangandaran & Cilacap', '18 Oktober 2025', 'Pemberdayaan 1.200+ nelayan tradisional dengan kapal tangkap ramah lingkungan, jaring non-trawl, dan jaminan pembelian hasil tangkap ikan segar dengan harga adil.', '["Fair Trade","Nelayan Tradisional","Non-Trawl","ESG Fisheries"]'::jsonb, 9, true),
  ('gal-10', 'Sortasi & Pembersihan Cumi Kering Sero Telur Utuh', 'commodities', '/images/gallery/sortasi-cumi-sero.png', 'Sentra Pemrosesan Cumi Muara Angke, Jakarta', '05 November 2025', 'Pembersihan manual cumi sero telur dengan air garam laut murni sebelum penjemuran pada dome tertutup untuk menjaga warna putih kemerahan alami.', '["Cumi Sero","Squid Trade","Alami Tanpa Pemutih","Grade AAA"]'::jsonb, 10, true),
  ('gal-11', 'Inspeksi Petugas Karantina Ikan BKIPM KKP untuk Health Certificate', 'processing', '/images/gallery/inspeksi-karantina-bkipm.png', 'Stasiun Karantina Ikan Pengendalian Mutu (SKIPM) Tanjung Priok', '14 Desember 2025', 'Pemeriksaan fisik dan organoleptik oleh inspektur karantina resmi KKP untuk memastikan kepatuhan standar SPS negara tujuan.', '["Inspeksi Karantina","Health Certificate","KKP RI","SPS Standards"]'::jsonb, 11, true),
  ('gal-12', 'Program Kemitraan UMKM Nelayan Perempuan Pengolah Ikan Asin', 'sustainability', '/images/gallery/kemitraan-umkm-nelayan-perempuan.png', 'Koperasi Nelayan Pesisir Belawan, Sumatera Utara', '22 Januari 2026', 'Pelatihan standar sanitasi, penggunaan Solar Dome, dan teknik pembelahan ikan asin peda & jambal yang higienis.', '["Pemberdayaan Perempuan","Koperasi Nelayan","Pelatihan Higiene","Dampak Sosial"]'::jsonb, 12, true)
on conflict (id) do nothing;
