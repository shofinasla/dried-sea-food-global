-- ============================================================
-- OPTIMIZE PRODUCT CATEGORY MANAGEMENT (Additive & Idempotent)
-- Dried Seafood Global - Supabase-First Architecture
-- ============================================================
-- Aman dijalankan berulang kali di Supabase SQL Editor.
-- Tidak menghapus tabel, tidak menghapus data, dan mempertahankan
-- seluruh ID & slug kategori yang sudah digunakan.
-- ============================================================

begin;

-- 1. Pastikan kolom wajib dan kolom tambahan tersedia pada public.product_categories
alter table public.product_categories
  add column if not exists description text,
  add column if not exists description_en text,
  add column if not exists description_ar text,
  add column if not exists image_url text,
  add column if not exists storage_path text,
  add column if not exists sort_order integer not null default 0,
  add column if not exists is_active boolean not null default true,
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists created_at timestamptz not null default now(),
  add column if not exists updated_at timestamptz not null default now();

-- 2. Pastikan indeks unik slug (case-insensitive) & indeks performa tersedia
create unique index if not exists idx_product_categories_slug_lower
  on public.product_categories (lower(slug));

create index if not exists idx_product_categories_active_order
  on public.product_categories (is_active, sort_order asc, name asc);

-- 3. Lengkapi deskripsi & metadata SEO awal pada 6 kategori existing
--    HANYA mengisi kolom yang masih NULL / kosong agar tidak menimpa data kustom.
update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Ikan teri nasi, teri medan, dan bilis kering pilihan diproses higienis dengan pengeringan solar dome, kadar garam terkontrol, dan bebas formalin.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Export-grade dried whitebait, Medan anchovies, and silver anchovies processed in enclosed solar domes with controlled salinity and 0% formalin.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'أنشوجة بيضاء وأنشوجة ميدان مجففة للتصدير معالجة بتقنية القباب الشمسية المغلقة بنسبة ملوحة مضبوطة وخالية تماماً من الفورمالين.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Dried Anchovy & Whitebait Export Supplier | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'Certified Indonesian dried whitebait (Teri Nasi & Medan Anchovy) for B2B wholesale import, HACCP Grade A & BKIPM quarantine cleared.')
where id = 'cat-teri';

update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Ikan asin jambal roti, tenggiri papan, dan ikan gabus olahan tradisional Nusantara dengan garam murni food-grade dan standar karantina ekspor.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Traditional Indonesian salted fish fillets including Jambal Roti, Spanish mackerel, and dried snakehead cured with pure food-grade sea salt.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'أسماك مملحة إندونيسية تقليدية فاخرة تشمل جامبال روتي والكنعد وفيليه غابوس المعالجة بملح البحر النقي.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Indonesian Traditional Salted Fish Exporter | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'Wholesale export supply of Indonesian Jambal Roti salted threadfin, salted Spanish mackerel, and dried snakehead fish fillets.')
where id = 'cat-ikan-asin';

update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Cumi sero, sotong kering, dan baby cuttlefish jemur alami dengan rasa manis umami laut tanpa bahan kimia atau pemutih.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Naturally sun-dried squid, baby cuttlefish, and coastal squid sero retaining natural marine sweetness without chemical bleaches.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'حبار سيرو وسيبيا مجففة بالشمس طبيعياً بنكهة بحرية حلوة أصلية وخالية من المبيضات الكيميائية.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Sun-Dried Squid & Cuttlefish Wholesale | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'Direct Indonesian supplier of Grade A sun-dried squid, Loligo baby cuttlefish, and vacuum-packed dried calamari for global buyers.')
where id = 'cat-cumi';

update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Gelembung ikan (fish maw) gulama dan kakap berkualitas imperial kaya kolagen alami, disortir manual untuk pasar hotel & restoran mewah.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Imperial-grade dried croaker and gulama fish maw rich in natural bio-collagen, hand-sorted piece by piece for luxury culinary buyers.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'حويصلات الأسماك الفاخرة المجففة الغنية بالكولاجين الطبيعي والمفروزة يدوياً لتلبية طلبات الفنادق والمطاعم العالمية.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Premium Dried Fish Maw Supplier Indonesia | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'High-collagen dried gulama and croaker fish maw sorted to imperial grade with complete CITES and BKIPM export documentation.')
where id = 'cat-fish-maw';

update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Teripang pasir, teripang susu, dan komoditas laut eksklusif hasil tangkap berkelanjutan dengan rasio rehidrasi tinggi.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Wild-harvested dried sandfish sea cucumber and exclusive marine delicacies cured for superior rehydration expansion ratio.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'خيار البحر البري المجفف والأصناف البحرية النادرة المعالجة بعناية لنسبة تمدد فائقة عند إعادة الترطيب.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Dried Sea Cucumber & Exclusive Seafood | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'Export-grade Indonesian dried sea cucumber (sandfish and teatfish) and specialty dried marine commodities for international distributors.')
where id = 'cat-teripang';

update public.product_categories
set
  description = coalesce(nullif(trim(description), ''), 'Udang ebi kering, rebon, dan aneka hasil laut olahan pangan siap kemas ritel maupun curah industri makanan.'),
  description_en = coalesce(nullif(trim(description_en), ''), 'Sun-dried red prawns (Ebi), krill, and value-added marine food ingredients packed for retail shelves and food manufacturers.'),
  description_ar = coalesce(nullif(trim(description_ar), ''), 'روبيان إيبي مجفف ومكونات مأكولات بحرية متنوعة معبأة للتجزئة ومصانع الأغذية العالمية.'),
  seo_title = coalesce(nullif(trim(seo_title), ''), 'Dried Prawns & Marine Food Products | Dried Seafood Global'),
  seo_description = coalesce(nullif(trim(seo_description), ''), 'Indonesian sun-dried prawns (Ebi Super) and shelf-stable marine food commodities with international food safety certification.')
where id = 'cat-olahan';

-- 4. Sinkronisasi relasi public.products.category_id dengan public.product_categories.id
alter table public.products
  add column if not exists category_id text;

update public.products p
set category_id = case
  when lower(trim(coalesce(p.category_id, ''))) = 'cat-eksklusif' then 'cat-teripang'
  when lower(trim(coalesce(p.category_id, ''))) = 'cat-pangan' then 'cat-olahan'
  when exists (
    select 1 from public.product_categories pc where pc.id = p.category_id
  ) then p.category_id
  else (
    select pc.id
    from public.product_categories pc
    where lower(trim(pc.name)) = lower(trim(coalesce(p.category, '')))
       or lower(trim(coalesce(pc.name_en, ''))) = lower(trim(coalesce(p.category, '')))
       or lower(trim(pc.slug)) = lower(trim(coalesce(p.category, '')))
       or (lower(trim(coalesce(p.category, ''))) in ('ikan-teri-bilis-kering', 'teri-nasi') and pc.id = 'cat-teri')
       or (lower(trim(coalesce(p.category, ''))) in ('ikan-asin-olahan-tradisional', 'ikan-asin') and pc.id = 'cat-ikan-asin')
       or (lower(trim(coalesce(p.category, ''))) in ('cumi-sotong-kering', 'cumi-kering') and pc.id = 'cat-cumi')
       or (lower(trim(coalesce(p.category, ''))) in ('gelembung-ikan-fish-maw', 'fish-maw') and pc.id = 'cat-fish-maw')
       or (lower(trim(coalesce(p.category, ''))) in ('teripang-hasil-laut-eksklusif', 'olahan-laut', 'teripang') and pc.id = 'cat-teripang')
       or (lower(trim(coalesce(p.category, ''))) in ('hasil-laut-pangan', 'udang & ebi kering', 'dried prawns & seafood') and pc.id = 'cat-olahan')
    limit 1
  )
end
where p.category_id is null
   or trim(p.category_id) = ''
   or p.category_id in ('cat-eksklusif', 'cat-pangan')
   or not exists (select 1 from public.product_categories pc where pc.id = p.category_id);

-- Pastikan kolom teks products.category selaras dengan nama kanonis di product_categories
update public.products p
set category = pc.name
from public.product_categories pc
where p.category_id = pc.id
  and coalesce(p.category, '') <> pc.name;

create index if not exists idx_products_category_id
  on public.products (category_id);

-- Tambahkan foreign key hanya jika seluruh products.category_id valid atau null
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'fk_products_category_id'
      and conrelid = 'public.products'::regclass
  ) then
    if not exists (
      select 1
      from public.products p
      where p.category_id is not null
        and not exists (
          select 1 from public.product_categories pc where pc.id = p.category_id
        )
    ) then
      alter table public.products
        add constraint fk_products_category_id
        foreign key (category_id)
        references public.product_categories(id)
        on update cascade
        on delete restrict;
    end if;
  end if;
end $$;

-- 5. Pastikan trigger updated_at & RLS policy product_categories tetap aktif
drop trigger if exists product_categories_set_updated_at on public.product_categories;
create trigger product_categories_set_updated_at
before update on public.product_categories
for each row execute function public.set_updated_at();

alter table public.product_categories enable row level security;

drop policy if exists "Public read active product categories" on public.product_categories;
create policy "Public read active product categories"
  on public.product_categories for select
  using (is_active = true);

drop policy if exists "Admin full access product categories" on public.product_categories;
create policy "Admin full access product categories"
  on public.product_categories for all
  using (public.is_admin())
  with check (public.is_admin());

commit;
