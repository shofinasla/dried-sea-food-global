import type { SupabaseClient } from '@supabase/supabase-js';
import type {
  BlogComment,
  BlogPost,
  ContactInquiry,
  ExportCommodity,
  GalleryItem,
  ProductCategory,
  SEOSettings
} from '../src/types';

export type CommoditySpecification = NonNullable<ExportCommodity['specification']>;

export class CategoryOperationError extends Error {
  status: number;
  code: string;
  productCount?: number;

  constructor(message: string, status = 400, code = 'CATEGORY_ERROR', productCount?: number) {
    super(message);
    this.name = 'CategoryOperationError';
    this.status = status;
    this.code = code;
    this.productCount = productCount;
  }
}

// Legacy alias lookup ONLY used as fallback to map historical string inputs to canonical Supabase IDs
const LEGACY_CATEGORY_ALIASES: Record<string, { id: string; slug: string; name: string }> = {
  'cat-teri': { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' },
  'ikan-teri-bilis': { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' },
  'ikan-teri-bilis-kering': { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' },
  'teri-nasi': { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' },
  'ikan teri & bilis kering': { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' },
  'cat-ikan-asin': { id: 'cat-ikan-asin', slug: 'ikan-asin', name: 'Ikan Asin Olahan Tradisional' },
  'ikan-asin-olahan-tradisional': { id: 'cat-ikan-asin', slug: 'ikan-asin', name: 'Ikan Asin Olahan Tradisional' },
  'ikan-asin': { id: 'cat-ikan-asin', slug: 'ikan-asin', name: 'Ikan Asin Olahan Tradisional' },
  'ikan asin olahan tradisional': { id: 'cat-ikan-asin', slug: 'ikan-asin', name: 'Ikan Asin Olahan Tradisional' },
  'cat-cumi': { id: 'cat-cumi', slug: 'cumi-sotong', name: 'Cumi & Sotong Kering' },
  'cumi-sotong': { id: 'cat-cumi', slug: 'cumi-sotong', name: 'Cumi & Sotong Kering' },
  'cumi-sotong-kering': { id: 'cat-cumi', slug: 'cumi-sotong', name: 'Cumi & Sotong Kering' },
  'cumi-kering': { id: 'cat-cumi', slug: 'cumi-sotong', name: 'Cumi & Sotong Kering' },
  'cumi & sotong kering': { id: 'cat-cumi', slug: 'cumi-sotong', name: 'Cumi & Sotong Kering' },
  'cat-fish-maw': { id: 'cat-fish-maw', slug: 'fish-maw', name: 'Gelembung Ikan / Fish Maw' },
  'gelembung-ikan-fish-maw': { id: 'cat-fish-maw', slug: 'fish-maw', name: 'Gelembung Ikan / Fish Maw' },
  'fish-maw': { id: 'cat-fish-maw', slug: 'fish-maw', name: 'Gelembung Ikan / Fish Maw' },
  'gelembung ikan / fish maw': { id: 'cat-fish-maw', slug: 'fish-maw', name: 'Gelembung Ikan / Fish Maw' },
  'cat-teripang': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'cat-eksklusif': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'teripang': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'teripang-hasil-laut-eksklusif': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'olahan-laut': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'teripang & hasil laut eksklusif': { id: 'cat-teripang', slug: 'teripang', name: 'Teripang & Hasil Laut Eksklusif' },
  'cat-olahan': { id: 'cat-olahan', slug: 'hasil-laut-pangan', name: 'Hasil Laut & Pangan' },
  'cat-pangan': { id: 'cat-olahan', slug: 'hasil-laut-pangan', name: 'Hasil Laut & Pangan' },
  'hasil-laut-pangan': { id: 'cat-olahan', slug: 'hasil-laut-pangan', name: 'Hasil Laut & Pangan' },
  'hasil laut & pangan': { id: 'cat-olahan', slug: 'hasil-laut-pangan', name: 'Hasil Laut & Pangan' }
};

export function normalizeProductCategory(rawCategory?: string | null): { id: string; slug: string; name: string } {
  const value = String(rawCategory || '').trim();
  if (!value) {
    return { id: 'cat-teri', slug: 'ikan-teri-bilis', name: 'Ikan Teri & Bilis Kering' };
  }
  const key = value.toLowerCase();
  if (LEGACY_CATEGORY_ALIASES[key]) {
    return LEGACY_CATEGORY_ALIASES[key];
  }
  const generatedSlug = slugify(value);
  return {
    id: `cat-${generatedSlug}`,
    slug: generatedSlug,
    name: value
  };
}

function safeJsonParse<T>(raw: unknown, fallback: T): T {
  if (raw === null || raw === undefined) return fallback;
  if (typeof raw !== 'string') return raw as T;
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    return fallback;
  }
}

function parseStringArray(raw: unknown, fallback: string[] = []): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return fallback;
    if (trimmed.startsWith('[')) {
      const parsed = safeJsonParse<unknown[]>(trimmed, []);
      if (Array.isArray(parsed)) {
        return parsed.map((item) => String(item).trim()).filter(Boolean);
      }
    }
    return trimmed
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return fallback;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function parseDateToIso(value?: string | null): string {
  if (!value) return new Date().toISOString();
  const direct = Date.parse(value);
  if (!Number.isNaN(direct)) {
    return new Date(direct).toISOString();
  }
  return new Date().toISOString();
}

function formatIndonesianDate(iso?: string | null): string {
  if (!iso) {
    return new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' });
  }
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return String(iso);
  return new Date(parsed).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

export function extractStoragePathFromUrl(url: string | undefined | null, bucket: string): string | null {
  if (!url || typeof url !== 'string') return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  const pathPart = url.slice(idx + marker.length).split('?')[0];
  return pathPart ? decodeURIComponent(pathPart) : null;
}

function base64ToUint8Array(base64: string): Uint8Array {
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(base64, 'base64'));
  }
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

const ALLOWED_IMAGE_MIME_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/svg+xml': 'svg',
  'image/avif': 'avif'
};

export async function uploadMediaToSupabaseStorage(
  supabase: SupabaseClient,
  bucket: string,
  input: { dataUrl: string; filename?: string; folder?: string }
): Promise<{
  url: string;
  storagePath: string;
  bucket: string;
  filename: string;
  contentType: string;
  sizeBytes: number;
}> {
  const { dataUrl, filename, folder = 'uploads' } = input;
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) {
    throw new Error('Format data gambar harus berupa Data URL base64 yang valid.');
  }

  const contentType = match[1].toLowerCase().trim();
  const extFromMime = ALLOWED_IMAGE_MIME_TYPES[contentType];
  if (!extFromMime) {
    throw new Error(`Tipe file tidak diizinkan (${contentType}). Gunakan JPG, PNG, WebP, GIF, AVIF, atau SVG.`);
  }

  const bytes = base64ToUint8Array(match[2]);
  const maxBytes = 10 * 1024 * 1024;
  if (bytes.byteLength === 0 || bytes.byteLength > maxBytes) {
    throw new Error('Ukuran file tidak valid atau melebihi batas maksimal 10MB.');
  }

  const rawName = (filename || `image-${Date.now()}.${extFromMime}`).replace(/[^a-zA-Z0-9._-]/g, '_');
  const safeFolder = folder.replace(/[^a-zA-Z0-9/_-]/g, '').replace(/^\/|\/$/g, '') || 'uploads';
  const uniquePrefix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const storagePath = `${safeFolder}/${uniquePrefix}-${rawName}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(storagePath, bytes, {
      contentType,
      upsert: false,
      cacheControl: '3600'
    });

  if (uploadError) {
    throw new Error(`Gagal mengunggah file ke Supabase Storage: ${uploadError.message}`);
  }

  const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(storagePath);
  if (!publicUrlData?.publicUrl) {
    throw new Error('Gagal mendapatkan Public URL dari Supabase Storage.');
  }

  return {
    url: publicUrlData.publicUrl,
    storagePath,
    bucket,
    filename: rawName,
    contentType,
    sizeBytes: bytes.byteLength
  };
}

async function cleanupOrphanStoragePaths(
  supabase: SupabaseClient,
  bucket: string,
  candidatePaths: (string | null | undefined)[]
): Promise<void> {
  const uniquePaths = Array.from(
    new Set(
      candidatePaths
        .map((p) => (p ? p.trim() : ''))
        .filter(Boolean)
    )
  );
  if (uniquePaths.length === 0) return;

  for (const path of uniquePaths) {
    try {
      const [{ count: galCount }, { count: prodCount }, { count: artCount }, catRes] = await Promise.all([
        supabase
          .from('gallery')
          .select('id', { count: 'exact', head: true })
          .or(`storage_path.eq.${path},image_url.ilike.%${path}%`),
        supabase
          .from('products')
          .select('id', { count: 'exact', head: true })
          .or(`storage_path.eq.${path},image_url.ilike.%${path}%`),
        supabase
          .from('articles')
          .select('id', { count: 'exact', head: true })
          .or(`storage_path.eq.${path},cover_image.ilike.%${path}%,image_url.ilike.%${path}%`),
        supabase
          .from('product_categories')
          .select('id', { count: 'exact', head: true })
          .or(`storage_path.eq.${path},image_url.ilike.%${path}%`)
      ]);

      const catCount = catRes.error ? 0 : (catRes.count || 0);
      const totalRefs = (galCount || 0) + (prodCount || 0) + (artCount || 0) + catCount;
      if (totalRefs === 0) {
        await supabase.storage.from(bucket).remove([path]);
      }
    } catch (err) {
      console.warn(`Orphan storage cleanup skipped for "${path}":`, err);
    }
  }
}

// -------------------------------------------------------------------
// PRODUCT CATEGORIES REPOSITORY (SUPABASE SINGLE SOURCE OF TRUTH)
// -------------------------------------------------------------------
function rowToProductCategory(row: any, productCount?: number): ProductCategory {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameEn: row.name_en || undefined,
    nameAr: row.name_ar || undefined,
    description: row.description || undefined,
    descriptionEn: row.description_en || undefined,
    descriptionAr: row.description_ar || undefined,
    imageUrl: row.image_url || undefined,
    storagePath: row.storage_path || undefined,
    sortOrder: Number(row.sort_order ?? 0),
    isActive: row.is_active !== false,
    seoTitle: row.seo_title || undefined,
    seoDescription: row.seo_description || undefined,
    productCount,
    createdAt: row.created_at || undefined,
    updatedAt: row.updated_at || undefined
  };
}

function isValidCategorySlug(slug: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function doesProductBelongToCategory(productRow: any, cat: ProductCategory): boolean {
  const prodCatId = String(productRow.category_id || '').trim();
  const prodCatText = String(productRow.category || '').trim().toLowerCase();

  if (prodCatId && prodCatId === cat.id) return true;
  if (prodCatId === 'cat-eksklusif' && cat.id === 'cat-teripang') return true;
  if (prodCatId === 'cat-pangan' && cat.id === 'cat-olahan') return true;

  if (prodCatText) {
    if (prodCatText === cat.name.trim().toLowerCase()) return true;
    if (cat.nameEn && prodCatText === cat.nameEn.trim().toLowerCase()) return true;
    if (cat.nameAr && prodCatText === cat.nameAr.trim().toLowerCase()) return true;
    if (prodCatText === cat.slug.trim().toLowerCase()) return true;
    const alias = LEGACY_CATEGORY_ALIASES[prodCatText];
    if (alias && alias.id === cat.id) return true;
  }

  return false;
}

function isMissingExtendedCategoryColumnError(error: any): boolean {
  const msg = String(error?.message || '').toLowerCase();
  const code = String(error?.code || '');
  return (
    code === 'PGRST204' ||
    code === '42703' ||
    msg.includes('description_en') ||
    msg.includes('description_ar') ||
    msg.includes('image_url') ||
    msg.includes('storage_path') ||
    msg.includes('seo_title') ||
    msg.includes('seo_description')
  );
}

export async function getProductCategories(
  supabase: SupabaseClient,
  options: { includeInactive?: boolean; withCounts?: boolean } = {}
): Promise<ProductCategory[]> {
  let query = supabase
    .from('product_categories')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('name', { ascending: true });

  if (!options.includeInactive) {
    query = query.eq('is_active', true);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Gagal memuat kategori produk: ${error.message}`);
  }

  const baseCategories = (data || []).map((row: any) => rowToProductCategory(row));

  if (!options.withCounts) {
    return baseCategories;
  }

  let prodQuery = supabase
    .from('products')
    .select('id, category_id, category, status, is_published');

  if (!options.includeInactive) {
    prodQuery = prodQuery.eq('is_published', true).not('status', 'in', '(draft,archived)');
  }

  const { data: productRows, error: prodError } = await prodQuery;
  if (prodError) {
    throw new Error(`Gagal menghitung relasi produk kategori: ${prodError.message}`);
  }

  return baseCategories.map((cat) => {
    const count = (productRows || []).filter((p: any) => doesProductBelongToCategory(p, cat)).length;
    return {
      ...cat,
      productCount: count
    };
  });
}

export async function getProductCategoryByIdOrSlug(
  supabase: SupabaseClient,
  idOrSlug: string,
  includeInactive: boolean = false
): Promise<ProductCategory | null> {
  const categories = await getProductCategories(supabase, {
    includeInactive,
    withCounts: true
  });
  const target = idOrSlug.trim().toLowerCase();
  return (
    categories.find(
      (c) =>
        c.id.toLowerCase() === target ||
        c.slug.toLowerCase() === target ||
        c.name.toLowerCase() === target
    ) || null
  );
}

export async function resolveProductCategoryFromDb(
  supabase: SupabaseClient,
  rawCategoryOrId?: string | null,
  rawCategoryId?: string | null
): Promise<ProductCategory> {
  const categories = await getProductCategories(supabase, { includeInactive: true });

  const normalizedId = String(rawCategoryId || '').trim();
  const normalizedInput = String(rawCategoryOrId || '').trim();
  const mappedAliasId =
    LEGACY_CATEGORY_ALIASES[normalizedId.toLowerCase()]?.id ||
    LEGACY_CATEGORY_ALIASES[normalizedInput.toLowerCase()]?.id;

  const matched =
    categories.find((c) => normalizedId && c.id === normalizedId) ||
    categories.find((c) => mappedAliasId && c.id === mappedAliasId) ||
    categories.find(
      (c) =>
        normalizedInput &&
        (c.id.toLowerCase() === normalizedInput.toLowerCase() ||
          c.slug.toLowerCase() === normalizedInput.toLowerCase() ||
          c.name.toLowerCase() === normalizedInput.toLowerCase() ||
          (c.nameEn && c.nameEn.toLowerCase() === normalizedInput.toLowerCase()) ||
          (c.nameAr && c.nameAr.toLowerCase() === normalizedInput.toLowerCase()) ||
          slugify(c.name) === slugify(normalizedInput))
    );

  if (matched) {
    return matched;
  }

  if (categories.length > 0 && !normalizedInput && !normalizedId) {
    return categories[0];
  }

  throw new CategoryOperationError(
    `Kategori "${normalizedInput || normalizedId}" tidak ditemukan di database Supabase. Tambahkan kategori di menu Kategori Produk terlebih dahulu.`,
    400,
    'CATEGORY_NOT_FOUND'
  );
}

export async function createProductCategory(
  supabase: SupabaseClient,
  input: Partial<ProductCategory>
): Promise<ProductCategory> {
  const name = String(input.name || '').trim();
  if (!name) {
    throw new CategoryOperationError('Nama kategori wajib diisi.', 400, 'INVALID_CATEGORY_NAME');
  }

  const rawSlug = String(input.slug || input.nameEn || name).trim();
  const slug = slugify(rawSlug);
  if (!slug || !isValidCategorySlug(slug)) {
    throw new CategoryOperationError(
      'Slug kategori hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).',
      400,
      'INVALID_CATEGORY_SLUG'
    );
  }

  const existingAll = await getProductCategories(supabase, { includeInactive: true });

  if (existingAll.some((c) => c.slug.toLowerCase() === slug.toLowerCase())) {
    throw new CategoryOperationError(
      `Slug kategori "${slug}" sudah digunakan. Gunakan slug yang unik.`,
      409,
      'DUPLICATE_CATEGORY_SLUG'
    );
  }
  if (existingAll.some((c) => c.name.trim().toLowerCase() === name.toLowerCase())) {
    throw new CategoryOperationError(
      `Nama kategori "${name}" sudah terdaftar di database.`,
      409,
      'DUPLICATE_CATEGORY_NAME'
    );
  }

  let newId = input.id && String(input.id).trim() ? String(input.id).trim() : `cat-${slug}`;
  if (existingAll.some((c) => c.id === newId)) {
    newId = `cat-${slug}-${Date.now().toString(36).slice(-4)}`;
  }

  const maxSort = existingAll.reduce((max, c) => Math.max(max, Number(c.sortOrder || 0)), 0);
  const now = new Date().toISOString();

  const basePayload: Record<string, any> = {
    id: newId,
    slug,
    name,
    name_en: input.nameEn ? String(input.nameEn).trim() : null,
    name_ar: input.nameAr ? String(input.nameAr).trim() : null,
    description: input.description ? String(input.description).trim() : null,
    sort_order: input.sortOrder != null && !Number.isNaN(Number(input.sortOrder)) ? Number(input.sortOrder) : maxSort + 1,
    is_active: input.isActive !== false,
    created_at: now,
    updated_at: now
  };

  const extendedPayload: Record<string, any> = {
    ...basePayload,
    description_en: input.descriptionEn ? String(input.descriptionEn).trim() : null,
    description_ar: input.descriptionAr ? String(input.descriptionAr).trim() : null,
    image_url: input.imageUrl ? String(input.imageUrl).trim() : null,
    storage_path:
      input.storagePath ||
      extractStoragePathFromUrl(input.imageUrl, 'gallery') ||
      null,
    seo_title: input.seoTitle ? String(input.seoTitle).trim() : null,
    seo_description: input.seoDescription ? String(input.seoDescription).trim() : null
  };

  const hasExtendedValues = Boolean(
    extendedPayload.description_en ||
      extendedPayload.description_ar ||
      extendedPayload.image_url ||
      extendedPayload.storage_path ||
      extendedPayload.seo_title ||
      extendedPayload.seo_description
  );

  const { data, error } = await supabase
    .from('product_categories')
    .insert([extendedPayload])
    .select('*')
    .single();

  if (error) {
    if (isMissingExtendedCategoryColumnError(error)) {
      if (hasExtendedValues) {
        throw new CategoryOperationError(
          'Kolom tambahan kategori (image_url, seo_title, description_en) belum diterapkan di Supabase. Jalankan migrasi SQL 20261213000100_optimize_product_categories.sql di Supabase SQL Editor.',
          400,
          'MIGRATION_REQUIRED'
        );
      }
      const { data: baseData, error: baseError } = await supabase
        .from('product_categories')
        .insert([basePayload])
        .select('*')
        .single();
      if (baseError) {
        throw new Error(`Gagal membuat kategori produk di Supabase: ${baseError.message}`);
      }
      return rowToProductCategory(baseData, 0);
    }
    throw new Error(`Gagal membuat kategori produk di Supabase: ${error.message}`);
  }

  return rowToProductCategory(data, 0);
}

export async function updateProductCategory(
  supabase: SupabaseClient,
  id: string,
  updates: Partial<ProductCategory>,
  bucket: string = 'gallery'
): Promise<ProductCategory | null> {
  const existingAll = await getProductCategories(supabase, { includeInactive: true, withCounts: true });
  const existing = existingAll.find((c) => c.id === id);
  if (!existing) return null;

  const nextName = updates.name !== undefined ? String(updates.name).trim() : existing.name;
  if (!nextName) {
    throw new CategoryOperationError('Nama kategori tidak boleh kosong.', 400, 'INVALID_CATEGORY_NAME');
  }

  const nextSlug =
    updates.slug !== undefined ? slugify(String(updates.slug).trim()) : existing.slug;
  if (!nextSlug || !isValidCategorySlug(nextSlug)) {
    throw new CategoryOperationError(
      'Slug kategori hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).',
      400,
      'INVALID_CATEGORY_SLUG'
    );
  }

  if (existingAll.some((c) => c.id !== id && c.slug.toLowerCase() === nextSlug.toLowerCase())) {
    throw new CategoryOperationError(
      `Slug kategori "${nextSlug}" sudah digunakan oleh kategori lain.`,
      409,
      'DUPLICATE_CATEGORY_SLUG'
    );
  }

  if (existingAll.some((c) => c.id !== id && c.name.trim().toLowerCase() === nextName.toLowerCase())) {
    throw new CategoryOperationError(
      `Nama kategori "${nextName}" sudah digunakan oleh kategori lain.`,
      409,
      'DUPLICATE_CATEGORY_NAME'
    );
  }

  const nextImageUrl = updates.imageUrl !== undefined ? (updates.imageUrl?.trim() || null) : (existing.imageUrl || null);
  const nextStoragePath =
    updates.storagePath !== undefined
      ? (updates.storagePath?.trim() || null)
      : nextImageUrl
        ? (extractStoragePathFromUrl(nextImageUrl, bucket) || existing.storagePath || null)
        : null;

  const basePayload: Record<string, any> = {
    slug: nextSlug,
    name: nextName,
    name_en: updates.nameEn !== undefined ? (updates.nameEn?.trim() || null) : (existing.nameEn || null),
    name_ar: updates.nameAr !== undefined ? (updates.nameAr?.trim() || null) : (existing.nameAr || null),
    description: updates.description !== undefined ? (updates.description?.trim() || null) : (existing.description || null),
    sort_order: updates.sortOrder !== undefined ? Number(updates.sortOrder) : existing.sortOrder,
    is_active: updates.isActive !== undefined ? Boolean(updates.isActive) : existing.isActive,
    updated_at: new Date().toISOString()
  };

  const extendedPayload: Record<string, any> = {
    ...basePayload,
    description_en:
      updates.descriptionEn !== undefined
        ? (updates.descriptionEn?.trim() || null)
        : (existing.descriptionEn || null),
    description_ar:
      updates.descriptionAr !== undefined
        ? (updates.descriptionAr?.trim() || null)
        : (existing.descriptionAr || null),
    image_url: nextImageUrl,
    storage_path: nextStoragePath,
    seo_title:
      updates.seoTitle !== undefined ? (updates.seoTitle?.trim() || null) : (existing.seoTitle || null),
    seo_description:
      updates.seoDescription !== undefined
        ? (updates.seoDescription?.trim() || null)
        : (existing.seoDescription || null)
  };

  const triesExtendedWrite =
    updates.descriptionEn !== undefined ||
    updates.descriptionAr !== undefined ||
    updates.imageUrl !== undefined ||
    updates.storagePath !== undefined ||
    updates.seoTitle !== undefined ||
    updates.seoDescription !== undefined;

  let savedRow: any = null;
  const { data, error } = await supabase
    .from('product_categories')
    .update(extendedPayload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    if (isMissingExtendedCategoryColumnError(error)) {
      const hasNonEmptyExtendedUpdate = Boolean(
        (updates.descriptionEn && updates.descriptionEn.trim()) ||
          (updates.descriptionAr && updates.descriptionAr.trim()) ||
          (updates.imageUrl && updates.imageUrl.trim()) ||
          (updates.seoTitle && updates.seoTitle.trim()) ||
          (updates.seoDescription && updates.seoDescription.trim())
      );
      if (triesExtendedWrite && hasNonEmptyExtendedUpdate) {
        throw new CategoryOperationError(
          'Kolom tambahan kategori (image_url, seo_title, description_en) belum diterapkan di Supabase. Jalankan migrasi SQL 20261213000100_optimize_product_categories.sql di Supabase SQL Editor.',
          400,
          'MIGRATION_REQUIRED'
        );
      }
      const { data: baseData, error: baseError } = await supabase
        .from('product_categories')
        .update(basePayload)
        .eq('id', id)
        .select('*')
        .single();
      if (baseError) {
        throw new Error(`Gagal memperbarui kategori di Supabase: ${baseError.message}`);
      }
      savedRow = baseData;
    } else {
      throw new Error(`Gagal memperbarui kategori di Supabase: ${error.message}`);
    }
  } else {
    savedRow = data;
  }

  // Synchronize category text & category_id across linked products when category name changes
  if (nextName !== existing.name) {
    const { data: allProducts } = await supabase
      .from('products')
      .select('id, category, category_id');

    const linkedIds = (allProducts || [])
      .filter((p: any) => doesProductBelongToCategory(p, existing))
      .map((p: any) => p.id);

    if (linkedIds.length > 0) {
      await supabase
        .from('products')
        .update({ category: nextName, category_id: id, updated_at: new Date().toISOString() })
        .in('id', linkedIds);
    }
  }

  if (existing.storagePath && existing.storagePath !== nextStoragePath) {
    await cleanupOrphanStoragePaths(supabase, bucket, [
      existing.storagePath,
      extractStoragePathFromUrl(existing.imageUrl, bucket)
    ]);
  }

  return rowToProductCategory(savedRow, existing.productCount ?? 0);
}

export async function reorderProductCategories(
  supabase: SupabaseClient,
  orderedIds: string[]
): Promise<ProductCategory[]> {
  if (!Array.isArray(orderedIds) || orderedIds.length === 0) {
    throw new CategoryOperationError('Daftar urutan kategori tidak valid.', 400, 'INVALID_ORDER');
  }

  const now = new Date().toISOString();
  await Promise.all(
    orderedIds.map((id, idx) =>
      supabase
        .from('product_categories')
        .update({ sort_order: idx + 1, updated_at: now })
        .eq('id', id)
    )
  );

  return getProductCategories(supabase, { includeInactive: true, withCounts: true });
}

export async function deleteProductCategory(
  supabase: SupabaseClient,
  id: string,
  bucket: string = 'gallery'
): Promise<{ deleted: boolean; productCount: number }> {
  const existingAll = await getProductCategories(supabase, { includeInactive: true, withCounts: true });
  const existing = existingAll.find((c) => c.id === id);
  if (!existing) {
    return { deleted: false, productCount: 0 };
  }

  const linkedCount = existing.productCount ?? 0;
  if (linkedCount > 0) {
    throw new CategoryOperationError(
      `Kategori "${existing.name}" tidak dapat dihapus karena masih memiliki ${linkedCount} produk terkait. Pindahkan atau hapus produk tersebut terlebih dahulu.`,
      409,
      'CATEGORY_HAS_PRODUCTS',
      linkedCount
    );
  }

  const { error: deleteError } = await supabase
    .from('product_categories')
    .delete()
    .eq('id', id);

  if (deleteError) {
    if (String(deleteError.code) === '23503') {
      throw new CategoryOperationError(
        `Kategori "${existing.name}" masih dirujuk oleh produk di database dan tidak dapat dihapus.`,
        409,
        'CATEGORY_HAS_PRODUCTS'
      );
    }
    throw new Error(`Gagal menghapus kategori dari Supabase: ${deleteError.message}`);
  }

  await cleanupOrphanStoragePaths(supabase, bucket, [
    existing.storagePath,
    extractStoragePathFromUrl(existing.imageUrl, bucket)
  ]);

  return { deleted: true, productCount: 0 };
}

// -------------------------------------------------------------------
// PRODUCTS / COMMODITIES REPOSITORY
// -------------------------------------------------------------------
function rowToProduct(row: any, categoryLookup?: ProductCategory[]): ExportCommodity {
  const specObj = safeJsonParse<CommoditySpecification>(
    row.specifications && Object.keys(row.specifications).length > 0 ? row.specifications : row.specification,
    {
      grade: 'Grade AAA',
      moisture: '18% - 22%',
      packaging: row.packaging || 'Master Carton Vacuum Pack',
      moq: row.moq_kg ? `${row.moq_kg} Kg` : '1 Ton',
      shelfLife: '12 Bulan',
      colorTexture: 'Alami Kering'
    }
  );

  const rawStatus = String(row.status || '').trim().toLowerCase();
  const normalizedStatus: 'published' | 'draft' | 'archived' =
    rawStatus === 'draft' || rawStatus === 'archived' || rawStatus === 'published'
      ? rawStatus
      : row.is_published === false
        ? 'draft'
        : 'published';

  const matchedDbCategory = categoryLookup?.find((cat) => doesProductBelongToCategory(row, cat));
  const normalizedCategory = normalizeProductCategory(row.category);

  return {
    id: row.id,
    name: row.name,
    nameAr: row.name_ar || undefined,
    nameZh: row.name_zh || undefined,
    latinName: row.latin_name || undefined,
    indonesianName: row.indonesian_name || row.name,
    slug: row.slug,
    sku: row.sku || undefined,
    category: matchedDbCategory ? matchedDbCategory.name : normalizedCategory.name,
    categoryId: matchedDbCategory ? matchedDbCategory.id : (row.category_id || normalizedCategory.id),
    hsCode: row.hs_code || '',
    origin: row.origin || 'Indonesia',
    originEn: row.origin_en || undefined,
    originAr: row.origin_ar || undefined,
    specification: specObj,
    specifications: specObj,
    packaging: row.packaging || specObj.packaging || undefined,
    supplyCapacity: row.supply_capacity || undefined,
    supplyCapacityEn: row.supply_capacity_en || undefined,
    supplyCapacityAr: row.supply_capacity_ar || undefined,
    certifications: parseStringArray(row.certifications, ['HACCP', 'Health Certificate KKP', 'Halal Indonesia']),
    keyMarkets: parseStringArray(row.key_markets, []),
    imageUrl: row.image_url || '',
    galleryImages: parseStringArray(row.gallery_images, []),
    description: row.description || '',
    descriptionEn: row.description_en || undefined,
    descriptionAr: row.description_ar || undefined,
    shortDescription: row.short_description || undefined,
    priceUSDPerKg: row.price_usd_per_kg != null ? Number(row.price_usd_per_kg) : undefined,
    priceIDRPerKg: row.price_idr_per_kg != null ? Number(row.price_idr_per_kg) : undefined,
    moqKg: row.moq_kg != null ? Number(row.moq_kg) : undefined,
    status: normalizedStatus,
    isPublished: normalizedStatus === 'published',
    featured: Boolean(row.featured),
    metaTitle: row.meta_title || undefined,
    metaDescription: row.meta_description || undefined,
    canonicalUrl: row.canonical_url || undefined,
    ogImageUrl: row.og_image_url || undefined,
    createdAt: row.created_at || undefined,
    updatedAt: row.updated_at || undefined
  };
}

export async function getProducts(
  supabase: SupabaseClient,
  options: {
    category?: string | null;
    search?: string | null;
    status?: string | null;
    includeDrafts?: boolean;
  } = {}
): Promise<ExportCommodity[]> {
  let query = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (!options.includeDrafts) {
    query = query.eq('is_published', true).not('status', 'in', '(draft,archived)');
  } else if (options.status && options.status !== 'all') {
    query = query.eq('status', options.status);
  }

  const [{ data, error }, allCategories] = await Promise.all([
    query,
    getProductCategories(supabase, { includeInactive: true }).catch(() => [] as ProductCategory[])
  ]);
  if (error) {
    throw new Error(`Gagal memuat data produk dari Supabase: ${error.message}`);
  }

  let items = (data || []).map((row: any) => rowToProduct(row, allCategories));

  if (!options.includeDrafts && allCategories.length > 0) {
    const inactiveCategoryIds = new Set(
      allCategories.filter((c) => !c.isActive).map((c) => c.id)
    );
    if (inactiveCategoryIds.size > 0) {
      items = items.filter((item) => !item.categoryId || !inactiveCategoryIds.has(item.categoryId));
    }
  }

  if (options.category && options.category !== 'all') {
    const rawTarget = options.category.trim().toLowerCase();
    const matchedCat = allCategories.find(
      (c) =>
        c.id.toLowerCase() === rawTarget ||
        c.slug.toLowerCase() === rawTarget ||
        c.name.toLowerCase() === rawTarget ||
        (c.nameEn && c.nameEn.toLowerCase() === rawTarget) ||
        slugify(c.name) === slugify(rawTarget)
    );

    if (matchedCat) {
      items = items.filter(
        (item) =>
          item.categoryId === matchedCat.id ||
          item.category.toLowerCase() === matchedCat.name.toLowerCase() ||
          slugify(item.category) === matchedCat.slug
      );
    } else {
      const targetCategory = normalizeProductCategory(options.category).name.toLowerCase();
      items = items.filter(
        (item) =>
          item.category.toLowerCase() === targetCategory ||
          slugify(item.category) === slugify(options.category!)
      );
    }
  }

  if (options.search && options.search.trim()) {
    const q = options.search.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.indonesianName.toLowerCase().includes(q) ||
        (item.nameAr || '').toLowerCase().includes(q) ||
        (item.nameZh || '').toLowerCase().includes(q) ||
        (item.latinName || '').toLowerCase().includes(q) ||
        (item.origin || '').toLowerCase().includes(q) ||
        (item.hsCode || '').toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q) ||
        (item.descriptionEn || '').toLowerCase().includes(q) ||
        (item.descriptionAr || '').toLowerCase().includes(q)
    );
  }

  return items;
}

export async function getProductByIdOrSlug(
  supabase: SupabaseClient,
  idOrSlug: string
): Promise<ExportCommodity | null> {
  const [{ data, error }, allCategories] = await Promise.all([
    supabase
      .from('products')
      .select('*')
      .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
      .limit(1)
      .maybeSingle(),
    getProductCategories(supabase, { includeInactive: true }).catch(() => [] as ProductCategory[])
  ]);

  if (error) {
    throw new Error(`Gagal memuat detail produk dari Supabase: ${error.message}`);
  }

  return data ? rowToProduct(data, allCategories) : null;
}

export async function createProduct(
  supabase: SupabaseClient,
  product: ExportCommodity & { storagePath?: string }
): Promise<ExportCommodity> {
  const now = new Date().toISOString();
  const cat = await resolveProductCategoryFromDb(supabase, product.category, product.categoryId);
  const spec = product.specification || product.specifications || {};
  const status = product.status || (product.isPublished === false ? 'draft' : 'published');
  const isPublished = status === 'published';

  const insertPayload = {
    id: product.id,
    name: product.name,
    name_ar: product.nameAr || null,
    name_zh: product.nameZh || null,
    latin_name: product.latinName || null,
    indonesian_name: product.indonesianName || product.name,
    slug: product.slug || slugify(product.name),
    sku: product.sku || null,
    category: cat.name,
    category_id: cat.id,
    hs_code: product.hsCode || null,
    origin: product.origin || null,
    origin_en: product.originEn || null,
    origin_ar: product.originAr || null,
    specification: JSON.stringify(spec),
    specifications: spec,
    packaging: product.packaging || spec.packaging || null,
    supply_capacity: product.supplyCapacity || null,
    supply_capacity_en: product.supplyCapacityEn || null,
    supply_capacity_ar: product.supplyCapacityAr || null,
    certifications: JSON.stringify(product.certifications || []),
    key_markets: JSON.stringify(product.keyMarkets || []),
    image_url: product.imageUrl || null,
    storage_path: product.storagePath || extractStoragePathFromUrl(product.imageUrl, 'gallery'),
    gallery_images: JSON.stringify(product.galleryImages || []),
    description: product.description || null,
    description_en: product.descriptionEn || null,
    description_ar: product.descriptionAr || null,
    short_description: product.shortDescription || null,
    price_usd_per_kg: product.priceUSDPerKg ?? null,
    price_idr_per_kg: product.priceIDRPerKg ?? null,
    moq_kg: product.moqKg ?? null,
    status,
    is_published: isPublished,
    featured: Boolean(product.featured),
    meta_title: product.metaTitle || null,
    meta_description: product.metaDescription || null,
    canonical_url: product.canonicalUrl || null,
    og_image_url: product.ogImageUrl || null,
    created_at: now,
    updated_at: now
  };

  const { data, error } = await supabase
    .from('products')
    .insert([insertPayload])
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan produk ke Supabase: ${error.message}`);
  }

  return rowToProduct(data);
}

export async function updateProduct(
  supabase: SupabaseClient,
  id: string,
  updates: Partial<ExportCommodity> & { storagePath?: string }
): Promise<ExportCommodity | null> {
  const existing = await getProductByIdOrSlug(supabase, id);
  if (!existing) return null;

  const mergedSpec = {
    ...(existing.specification || {}),
    ...(updates.specification || {}),
    ...(updates.specifications || {})
  };

  const nextCategory =
    updates.category !== undefined || updates.categoryId !== undefined
      ? await resolveProductCategoryFromDb(supabase, updates.category, updates.categoryId)
      : await resolveProductCategoryFromDb(supabase, existing.category, existing.categoryId);
  const nextStatus =
    updates.status !== undefined
      ? updates.status
      : updates.isPublished !== undefined
        ? (updates.isPublished ? 'published' : 'draft')
        : existing.status || 'published';
  const nextIsPublished = nextStatus === 'published';
  const nextImageUrl = updates.imageUrl !== undefined ? updates.imageUrl : existing.imageUrl;

  const updatePayload = {
    name: updates.name !== undefined ? updates.name : existing.name,
    name_ar: updates.nameAr !== undefined ? updates.nameAr : existing.nameAr || null,
    name_zh: updates.nameZh !== undefined ? updates.nameZh : existing.nameZh || null,
    latin_name: updates.latinName !== undefined ? updates.latinName : existing.latinName || null,
    indonesian_name: updates.indonesianName !== undefined ? updates.indonesianName : existing.indonesianName,
    slug: updates.slug !== undefined ? updates.slug : existing.slug,
    sku: updates.sku !== undefined ? updates.sku : existing.sku || null,
    category: nextCategory.name,
    category_id: nextCategory.id,
    hs_code: updates.hsCode !== undefined ? updates.hsCode : existing.hsCode || null,
    origin: updates.origin !== undefined ? updates.origin : existing.origin || null,
    origin_en: updates.originEn !== undefined ? updates.originEn : existing.originEn || null,
    origin_ar: updates.originAr !== undefined ? updates.originAr : existing.originAr || null,
    specification: JSON.stringify(mergedSpec),
    specifications: mergedSpec,
    packaging: updates.packaging !== undefined ? updates.packaging : mergedSpec.packaging || existing.packaging || null,
    supply_capacity: updates.supplyCapacity !== undefined ? updates.supplyCapacity : existing.supplyCapacity || null,
    supply_capacity_en: updates.supplyCapacityEn !== undefined ? updates.supplyCapacityEn : existing.supplyCapacityEn || null,
    supply_capacity_ar: updates.supplyCapacityAr !== undefined ? updates.supplyCapacityAr : existing.supplyCapacityAr || null,
    certifications: JSON.stringify(updates.certifications !== undefined ? updates.certifications : existing.certifications || []),
    key_markets: JSON.stringify(updates.keyMarkets !== undefined ? updates.keyMarkets : existing.keyMarkets || []),
    image_url: nextImageUrl || null,
    storage_path:
      updates.storagePath !== undefined
        ? updates.storagePath
        : extractStoragePathFromUrl(nextImageUrl, 'gallery'),
    gallery_images: JSON.stringify(updates.galleryImages !== undefined ? updates.galleryImages : existing.galleryImages || []),
    description: updates.description !== undefined ? updates.description : existing.description || null,
    description_en: updates.descriptionEn !== undefined ? updates.descriptionEn : existing.descriptionEn || null,
    description_ar: updates.descriptionAr !== undefined ? updates.descriptionAr : existing.descriptionAr || null,
    short_description: updates.shortDescription !== undefined ? updates.shortDescription : existing.shortDescription || null,
    price_usd_per_kg: updates.priceUSDPerKg !== undefined ? updates.priceUSDPerKg : existing.priceUSDPerKg ?? null,
    price_idr_per_kg: updates.priceIDRPerKg !== undefined ? updates.priceIDRPerKg : existing.priceIDRPerKg ?? null,
    moq_kg: updates.moqKg !== undefined ? updates.moqKg : existing.moqKg ?? null,
    status: nextStatus,
    is_published: nextIsPublished,
    featured: updates.featured !== undefined ? Boolean(updates.featured) : Boolean(existing.featured),
    meta_title: updates.metaTitle !== undefined ? updates.metaTitle : existing.metaTitle || null,
    meta_description: updates.metaDescription !== undefined ? updates.metaDescription : existing.metaDescription || null,
    canonical_url: updates.canonicalUrl !== undefined ? updates.canonicalUrl : existing.canonicalUrl || null,
    og_image_url: updates.ogImageUrl !== undefined ? updates.ogImageUrl : existing.ogImageUrl || null,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('products')
    .update(updatePayload)
    .eq('id', existing.id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui produk di Supabase: ${error.message}`);
  }

  return rowToProduct(data);
}

export async function deleteProduct(
  supabase: SupabaseClient,
  id: string,
  bucket: string = 'gallery'
): Promise<boolean> {
  const { data: existing, error: fetchError } = await supabase
    .from('products')
    .select('id, image_url, storage_path')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa produk untuk penghapusan: ${fetchError.message}`);
  }
  if (!existing) return false;

  const { error: deleteError } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Gagal menghapus produk dari Supabase: ${deleteError.message}`);
  }

  await cleanupOrphanStoragePaths(supabase, bucket, [
    existing.storage_path,
    extractStoragePathFromUrl(existing.image_url, bucket)
  ]);

  return true;
}

// -------------------------------------------------------------------
// ARTICLES & COMMENTS REPOSITORY
// -------------------------------------------------------------------
function rowToComment(row: any): BlogComment {
  return {
    id: row.id,
    author: row.name || row.author || 'Pengunjung B2B',
    email: row.email || '',
    content: row.comment || row.content || '',
    createdAt: row.created_label || formatIndonesianDate(row.created_at)
  };
}

function rowToArticle(row: any, comments: BlogComment[] = []): BlogPost {
  return {
    id: row.id,
    title: row.title,
    titleEn: row.title_en || undefined,
    titleAr: row.title_ar || undefined,
    slug: row.slug,
    excerpt: row.excerpt || '',
    excerptEn: row.excerpt_en || undefined,
    excerptAr: row.excerpt_ar || undefined,
    content: row.content || '',
    contentEn: row.content_en || undefined,
    contentAr: row.content_ar || undefined,
    coverImage: row.cover_image || row.image_url || '',
    author: {
      name: row.author_name || row.author || 'Tim Redaksi Dried Seafood Global',
      role: row.author_role || 'Fisheries Trade Intelligence Desk',
      avatar: row.author_avatar || ''
    },
    category: row.category || 'Ekspor & Pasar',
    tags: parseStringArray(row.tags, []),
    readTime: row.read_time || '5 menit baca',
    publishedAt: row.published_at_label || formatIndonesianDate(row.published_at || row.created_at),
    status: row.status === 'draft' ? 'draft' : 'published',
    featured: Boolean(row.featured),
    seoKeywords: parseStringArray(row.seo_keywords, []),
    metaTitle: row.meta_title || undefined,
    metaDescription: row.meta_description || undefined,
    canonicalUrl: row.canonical_url || undefined,
    ogImageUrl: row.og_image_url || undefined,
    comments,
    createdAt: row.created_at || undefined,
    updatedAt: row.updated_at || undefined
  };
}

export async function getArticles(
  supabase: SupabaseClient,
  options: {
    category?: string | null;
    search?: string | null;
    status?: string | null;
    includeDrafts?: boolean;
  } = {}
): Promise<BlogPost[]> {
  let query = supabase
    .from('articles')
    .select('*')
    .order('published_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });

  if (!options.includeDrafts) {
    query = query.eq('status', 'published');
  } else if (options.status && options.status !== 'all') {
    query = query.eq('status', options.status);
  }

  const { data: articleRows, error } = await query;
  if (error) {
    throw new Error(`Gagal memuat artikel dari Supabase: ${error.message}`);
  }

  let rows = articleRows || [];

  if (options.category && options.category !== 'all') {
    const catTarget = options.category.toLowerCase();
    rows = rows.filter(
      (r: any) =>
        String(r.category || '').toLowerCase() === catTarget ||
        slugify(String(r.category || '')) === slugify(catTarget)
    );
  }

  if (options.search && options.search.trim()) {
    const q = options.search.trim().toLowerCase();
    rows = rows.filter(
      (r: any) =>
        String(r.title || '').toLowerCase().includes(q) ||
        String(r.title_en || '').toLowerCase().includes(q) ||
        String(r.title_ar || '').toLowerCase().includes(q) ||
        String(r.excerpt || '').toLowerCase().includes(q) ||
        String(r.excerpt_en || '').toLowerCase().includes(q) ||
        String(r.excerpt_ar || '').toLowerCase().includes(q) ||
        String(r.content || '').toLowerCase().includes(q)
    );
  }

  if (rows.length === 0) return [];

  const articleIds = rows.map((r: any) => r.id);
  const { data: commentRows, error: commentError } = await supabase
    .from('article_comments')
    .select('*')
    .in('article_id', articleIds)
    .order('created_at', { ascending: true });

  if (commentError) {
    throw new Error(`Gagal memuat komentar artikel: ${commentError.message}`);
  }

  const commentsByArticle = new Map<string, BlogComment[]>();
  for (const c of commentRows || []) {
    if (c.status && c.status !== 'approved') continue;
    const list = commentsByArticle.get(c.article_id) || [];
    list.push(rowToComment(c));
    commentsByArticle.set(c.article_id, list);
  }

  return rows.map((row: any) => rowToArticle(row, commentsByArticle.get(row.id) || []));
}

export async function getArticleByIdOrSlug(
  supabase: SupabaseClient,
  idOrSlug: string
): Promise<BlogPost | null> {
  const { data: row, error } = await supabase
    .from('articles')
    .select('*')
    .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat detail artikel: ${error.message}`);
  }
  if (!row) return null;

  const { data: commentRows, error: commentError } = await supabase
    .from('article_comments')
    .select('*')
    .eq('article_id', row.id)
    .order('created_at', { ascending: true });

  if (commentError) {
    throw new Error(`Gagal memuat komentar artikel: ${commentError.message}`);
  }

  const comments = (commentRows || [])
    .filter((c: any) => !c.status || c.status === 'approved')
    .map(rowToComment);

  return rowToArticle(row, comments);
}

export async function createArticle(
  supabase: SupabaseClient,
  post: BlogPost & { storagePath?: string }
): Promise<BlogPost> {
  const now = new Date().toISOString();
  const coverImage = post.coverImage || '';
  const authorName = post.author?.name || 'Tim Redaksi Dried Seafood Global';
  const publishedIso = parseDateToIso(post.publishedAt);
  const publishedLabel = post.publishedAt || formatIndonesianDate(now);

  const insertPayload = {
    id: post.id,
    title: post.title,
    title_en: post.titleEn || null,
    title_ar: post.titleAr || null,
    slug: post.slug || slugify(post.title),
    excerpt: post.excerpt || '',
    excerpt_en: post.excerptEn || null,
    excerpt_ar: post.excerptAr || null,
    content: post.content,
    content_en: post.contentEn || null,
    content_ar: post.contentAr || null,
    image_url: coverImage || null,
    cover_image: coverImage || null,
    storage_path: post.storagePath || extractStoragePathFromUrl(coverImage, 'gallery'),
    author: authorName,
    author_name: authorName,
    author_role: post.author?.role || 'Fisheries & Trade Intelligence Desk',
    author_avatar: post.author?.avatar || null,
    category: post.category || 'Ekspor & Pasar',
    tags: JSON.stringify(post.tags || []),
    read_time: post.readTime || '5 menit baca',
    published_at: publishedIso,
    published_at_label: publishedLabel,
    status: post.status || 'published',
    featured: Boolean(post.featured),
    seo_keywords: JSON.stringify(post.seoKeywords || []),
    meta_title: post.metaTitle || null,
    meta_description: post.metaDescription || null,
    canonical_url: post.canonicalUrl || null,
    og_image_url: post.ogImageUrl || null,
    created_at: now,
    updated_at: now
  };

  const { data, error } = await supabase
    .from('articles')
    .insert([insertPayload])
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal membuat artikel di Supabase: ${error.message}`);
  }

  return rowToArticle(data, []);
}

export async function updateArticle(
  supabase: SupabaseClient,
  id: string,
  updates: Partial<BlogPost> & { storagePath?: string }
): Promise<BlogPost | null> {
  const existing = await getArticleByIdOrSlug(supabase, id);
  if (!existing) return null;

  const nextCoverImage = updates.coverImage !== undefined ? updates.coverImage : existing.coverImage;
  const nextAuthor = {
    ...existing.author,
    ...(updates.author || {})
  };
  const nextPublishedLabel = updates.publishedAt !== undefined ? updates.publishedAt : existing.publishedAt;

  const updatePayload: Record<string, any> = {
    title: updates.title !== undefined ? updates.title : existing.title,
    title_en: updates.titleEn !== undefined ? updates.titleEn : existing.titleEn || null,
    title_ar: updates.titleAr !== undefined ? updates.titleAr : existing.titleAr || null,
    slug: updates.slug !== undefined ? updates.slug : existing.slug,
    excerpt: updates.excerpt !== undefined ? updates.excerpt : existing.excerpt,
    excerpt_en: updates.excerptEn !== undefined ? updates.excerptEn : existing.excerptEn || null,
    excerpt_ar: updates.excerptAr !== undefined ? updates.excerptAr : existing.excerptAr || null,
    content: updates.content !== undefined ? updates.content : existing.content,
    content_en: updates.contentEn !== undefined ? updates.contentEn : existing.contentEn || null,
    content_ar: updates.contentAr !== undefined ? updates.contentAr : existing.contentAr || null,
    image_url: nextCoverImage || null,
    cover_image: nextCoverImage || null,
    storage_path:
      updates.storagePath !== undefined
        ? updates.storagePath
        : extractStoragePathFromUrl(nextCoverImage, 'gallery'),
    author: nextAuthor.name,
    author_name: nextAuthor.name,
    author_role: nextAuthor.role || 'Fisheries Trade Analyst',
    author_avatar: nextAuthor.avatar || null,
    category: updates.category !== undefined ? updates.category : existing.category,
    tags: JSON.stringify(updates.tags !== undefined ? updates.tags : existing.tags || []),
    read_time: updates.readTime !== undefined ? updates.readTime : existing.readTime,
    published_at_label: nextPublishedLabel,
    status: updates.status !== undefined ? updates.status : existing.status || 'published',
    featured: updates.featured !== undefined ? Boolean(updates.featured) : Boolean(existing.featured),
    seo_keywords: JSON.stringify(updates.seoKeywords !== undefined ? updates.seoKeywords : existing.seoKeywords || []),
    meta_title: updates.metaTitle !== undefined ? updates.metaTitle : existing.metaTitle || null,
    meta_description: updates.metaDescription !== undefined ? updates.metaDescription : existing.metaDescription || null,
    canonical_url: updates.canonicalUrl !== undefined ? updates.canonicalUrl : existing.canonicalUrl || null,
    og_image_url: updates.ogImageUrl !== undefined ? updates.ogImageUrl : existing.ogImageUrl || null,
    updated_at: new Date().toISOString()
  };

  if (updates.publishedAt !== undefined) {
    const parsed = Date.parse(updates.publishedAt);
    if (!Number.isNaN(parsed)) {
      updatePayload.published_at = new Date(parsed).toISOString();
    }
  }

  const { data, error } = await supabase
    .from('articles')
    .update(updatePayload)
    .eq('id', existing.id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui artikel di Supabase: ${error.message}`);
  }

  return rowToArticle(data, existing.comments || []);
}

export async function deleteArticle(
  supabase: SupabaseClient,
  id: string,
  bucket: string = 'gallery'
): Promise<boolean> {
  const { data: existing, error: fetchError } = await supabase
    .from('articles')
    .select('id, cover_image, image_url, storage_path')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa artikel untuk penghapusan: ${fetchError.message}`);
  }
  if (!existing) return false;

  await supabase.from('article_comments').delete().eq('article_id', id);

  const { error: deleteError } = await supabase
    .from('articles')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Gagal menghapus artikel dari Supabase: ${deleteError.message}`);
  }

  await cleanupOrphanStoragePaths(supabase, bucket, [
    existing.storage_path,
    extractStoragePathFromUrl(existing.cover_image || existing.image_url, bucket)
  ]);

  return true;
}

export async function addArticleComment(
  supabase: SupabaseClient,
  articleId: string,
  comment: { id: string; author: string; email: string; content: string; createdAt: string }
): Promise<BlogComment> {
  const now = new Date().toISOString();
  const payload = {
    id: comment.id,
    article_id: articleId,
    name: comment.author,
    author: comment.author,
    email: comment.email || null,
    comment: comment.content,
    content: comment.content,
    status: 'approved',
    created_label: comment.createdAt || formatIndonesianDate(now),
    created_at: now
  };

  const { data, error } = await supabase
    .from('article_comments')
    .insert([payload])
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan komentar ke Supabase: ${error.message}`);
  }

  return rowToComment(data);
}

// -------------------------------------------------------------------
// GALLERY REPOSITORY
// -------------------------------------------------------------------
function rowToGalleryItem(row: any): GalleryItem & { isPublished?: boolean; sortOrder?: number; storagePath?: string } {
  return {
    id: row.id,
    title: row.title || 'Dokumentasi Fasilitas',
    titleEn: row.title_en || undefined,
    titleAr: row.title_ar || undefined,
    category: (row.category || 'operations') as GalleryItem['category'],
    imageUrl: row.image_url || '',
    location: row.location || 'Sentra Produksi Jawa Tengah',
    locationEn: row.location_en || undefined,
    locationAr: row.location_ar || undefined,
    date: row.date || formatIndonesianDate(row.created_at),
    description: row.description || '',
    descriptionEn: row.description_en || undefined,
    descriptionAr: row.description_ar || undefined,
    tags: parseStringArray(row.tags, []),
    dimensions: row.dimensions || undefined,
    isPublished: row.is_published !== false,
    sortOrder: Number(row.sort_order ?? 0),
    storagePath: row.storage_path || undefined
  };
}

export async function getGalleryItems(
  supabase: SupabaseClient,
  options: { includeDrafts?: boolean; category?: string | null } = {}
): Promise<Array<GalleryItem & { isPublished?: boolean; sortOrder?: number; storagePath?: string }>> {
  let query = supabase
    .from('gallery')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (!options.includeDrafts) {
    query = query.eq('is_published', true);
  }

  if (options.category && options.category !== 'all') {
    query = query.eq('category', options.category);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(`Gagal memuat data galeri dari Supabase: ${error.message}`);
  }

  return (data || []).map(rowToGalleryItem);
}

export async function createGalleryItem(
  supabase: SupabaseClient,
  item: GalleryItem & { isPublished?: boolean; sortOrder?: number; storagePath?: string }
) {
  const now = new Date().toISOString();
  const payload = {
    id: item.id,
    title: item.title,
    title_en: item.titleEn || null,
    title_ar: item.titleAr || null,
    category: item.category || 'operations',
    image_url: item.imageUrl,
    storage_path: item.storagePath || extractStoragePathFromUrl(item.imageUrl, 'gallery'),
    location: item.location || 'Sentra Produksi Jawa Tengah',
    location_en: item.locationEn || null,
    location_ar: item.locationAr || null,
    date: item.date || formatIndonesianDate(now),
    description: item.description || '',
    description_en: item.descriptionEn || null,
    description_ar: item.descriptionAr || null,
    tags: Array.isArray(item.tags) ? item.tags : parseStringArray(item.tags, []),
    dimensions: item.dimensions || null,
    sort_order: Number(item.sortOrder ?? 0),
    is_published: item.isPublished !== false,
    created_at: now,
    updated_at: now
  };

  const { data, error } = await supabase
    .from('gallery')
    .insert([payload])
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menambahkan item galeri ke Supabase: ${error.message}`);
  }

  return rowToGalleryItem(data);
}

export async function updateGalleryItem(
  supabase: SupabaseClient,
  id: string,
  updates: Partial<GalleryItem> & { isPublished?: boolean; sortOrder?: number; storagePath?: string }
) {
  const { data: existing, error: fetchError } = await supabase
    .from('gallery')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa item galeri: ${fetchError.message}`);
  }
  if (!existing) return null;

  const nextImageUrl = updates.imageUrl !== undefined ? updates.imageUrl : existing.image_url;
  const updatePayload = {
    title: updates.title !== undefined ? updates.title : existing.title,
    title_en: updates.titleEn !== undefined ? updates.titleEn : existing.title_en,
    title_ar: updates.titleAr !== undefined ? updates.titleAr : existing.title_ar,
    category: updates.category !== undefined ? updates.category : existing.category,
    image_url: nextImageUrl,
    storage_path:
      updates.storagePath !== undefined
        ? updates.storagePath
        : extractStoragePathFromUrl(nextImageUrl, 'gallery') || existing.storage_path,
    location: updates.location !== undefined ? updates.location : existing.location,
    location_en: updates.locationEn !== undefined ? updates.locationEn : existing.location_en,
    location_ar: updates.locationAr !== undefined ? updates.locationAr : existing.location_ar,
    date: updates.date !== undefined ? updates.date : existing.date,
    description: updates.description !== undefined ? updates.description : existing.description,
    description_en: updates.descriptionEn !== undefined ? updates.descriptionEn : existing.description_en,
    description_ar: updates.descriptionAr !== undefined ? updates.descriptionAr : existing.description_ar,
    tags:
      updates.tags !== undefined
        ? (Array.isArray(updates.tags) ? updates.tags : parseStringArray(updates.tags, []))
        : existing.tags || [],
    dimensions: updates.dimensions !== undefined ? updates.dimensions : existing.dimensions,
    sort_order: updates.sortOrder !== undefined ? Number(updates.sortOrder) : existing.sort_order,
    is_published: updates.isPublished !== undefined ? Boolean(updates.isPublished) : existing.is_published,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('gallery')
    .update(updatePayload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui item galeri di Supabase: ${error.message}`);
  }

  return rowToGalleryItem(data);
}

export async function deleteGalleryItem(
  supabase: SupabaseClient,
  id: string,
  bucket: string = 'gallery'
): Promise<boolean> {
  const { data: existing, error: fetchError } = await supabase
    .from('gallery')
    .select('id, image_url, storage_path')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa item galeri untuk penghapusan: ${fetchError.message}`);
  }
  if (!existing) return false;

  const { error: deleteError } = await supabase
    .from('gallery')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Gagal menghapus item galeri dari Supabase: ${deleteError.message}`);
  }

  await cleanupOrphanStoragePaths(supabase, bucket, [
    existing.storage_path,
    extractStoragePathFromUrl(existing.image_url, bucket)
  ]);

  return true;
}

// -------------------------------------------------------------------
// INQUIRIES / CONTACT MESSAGES REPOSITORY
// -------------------------------------------------------------------
function normalizeInquiryStatus(status?: string | null): ContactInquiry['status'] {
  const s = String(status || '').trim().toLowerCase();
  if (s === 'reviewed') return 'in_review';
  if (s === 'responded') return 'quoted';
  if (s === 'in_review' || s === 'quoted' || s === 'closed' || s === 'archived' || s === 'new') {
    return s;
  }
  return 'new';
}

function rowToInquiry(row: any): ContactInquiry {
  return {
    id: row.id,
    name: row.name || row.contact_person || '',
    contactPerson: row.contact_person || row.name || undefined,
    email: row.email || '',
    phone: row.phone || row.whatsapp || '-',
    companyName: row.company_name || row.company || '-',
    inquiryType: row.inquiry_type || 'Permintaan Penawaran (RFQ)',
    commodity: row.commodity || row.product || undefined,
    destinationCountry: row.destination_country || row.country || undefined,
    originCountry: row.origin_country || 'ID',
    estimatedWeight: row.estimated_weight != null ? Number(row.estimated_weight) : undefined,
    volumeTons: row.volume_tons != null ? Number(row.volume_tons) : undefined,
    shippingTerms: row.shipping_terms || undefined,
    notes: row.notes || undefined,
    message: row.message || '',
    status: normalizeInquiryStatus(row.status),
    replyNotes: row.reply_notes || undefined,
    ipLocation: row.ip_location || undefined,
    sslEncrypted: row.ssl_encrypted !== false,
    submittedAt: row.submitted_at || row.created_at,
    createdAt: row.created_at
  };
}

export async function getInquiries(supabase: SupabaseClient): Promise<ContactInquiry[]> {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Gagal memuat daftar inquiry dari Supabase: ${error.message}`);
  }

  return (data || []).map(rowToInquiry);
}

export async function getInquiryById(supabase: SupabaseClient, id: string): Promise<ContactInquiry | null> {
  const { data, error } = await supabase
    .from('inquiries')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat detail inquiry: ${error.message}`);
  }

  return data ? rowToInquiry(data) : null;
}

export async function createInquiry(supabase: SupabaseClient, inquiry: ContactInquiry): Promise<ContactInquiry> {
  const now = new Date().toISOString();
  const payload = {
    id: inquiry.id,
    name: inquiry.name,
    contact_person: inquiry.contactPerson || inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone && inquiry.phone !== '-' ? inquiry.phone : null,
    whatsapp: inquiry.phone && inquiry.phone !== '-' ? inquiry.phone : null,
    company: inquiry.companyName && inquiry.companyName !== '-' ? inquiry.companyName : null,
    company_name: inquiry.companyName && inquiry.companyName !== '-' ? inquiry.companyName : null,
    inquiry_type: inquiry.inquiryType || 'Permintaan Penawaran (RFQ)',
    product: inquiry.commodity || null,
    commodity: inquiry.commodity || null,
    country: inquiry.destinationCountry || null,
    destination_country: inquiry.destinationCountry || null,
    origin_country: inquiry.originCountry || 'ID',
    estimated_weight: inquiry.estimatedWeight ?? null,
    volume_tons: inquiry.volumeTons ?? null,
    quantity: inquiry.estimatedWeight ? `${inquiry.estimatedWeight} kg` : null,
    shipping_terms: inquiry.shippingTerms || null,
    notes: inquiry.notes || null,
    message: inquiry.message,
    source: 'website_rfq',
    status: normalizeInquiryStatus(inquiry.status),
    reply_notes: inquiry.replyNotes || null,
    ip_location: inquiry.ipLocation || 'Secured Client Endpoint (TLS 1.3)',
    ssl_encrypted: inquiry.sslEncrypted !== false,
    submitted_at: inquiry.submittedAt || now,
    created_at: now,
    updated_at: now
  };

  const { data, error } = await supabase
    .from('inquiries')
    .insert([payload])
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan inquiry ke Supabase: ${error.message}`);
  }

  return rowToInquiry(data);
}

export async function updateInquiryStatus(
  supabase: SupabaseClient,
  id: string,
  update: { status?: string; replyNotes?: string }
): Promise<ContactInquiry | null> {
  const existing = await getInquiryById(supabase, id);
  if (!existing) return null;

  const updatePayload: Record<string, any> = {
    updated_at: new Date().toISOString()
  };

  if (update.status !== undefined) {
    updatePayload.status = normalizeInquiryStatus(update.status);
  }
  if (update.replyNotes !== undefined) {
    updatePayload.reply_notes = update.replyNotes;
  }

  const { data, error } = await supabase
    .from('inquiries')
    .update(updatePayload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal memperbarui inquiry di Supabase: ${error.message}`);
  }

  return rowToInquiry(data);
}

export async function deleteInquiry(supabase: SupabaseClient, id: string): Promise<boolean> {
  const { data: existing, error: fetchError } = await supabase
    .from('inquiries')
    .select('id')
    .eq('id', id)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Gagal memeriksa inquiry: ${fetchError.message}`);
  }
  if (!existing) return false;

  const { error: deleteError } = await supabase
    .from('inquiries')
    .delete()
    .eq('id', id);

  if (deleteError) {
    throw new Error(`Gagal menghapus inquiry dari Supabase: ${deleteError.message}`);
  }

  return true;
}

// -------------------------------------------------------------------
// SEO SETTINGS REPOSITORY
// -------------------------------------------------------------------
const EMPTY_SEO_DEFAULTS: SEOSettings = {
  metaTitle: 'Dried Seafood Global | Premium Indonesian Dried Seafood Exporter',
  siteTitle: 'Dried Seafood Global | PT Samdura Bara Persada',
  metaDescription: 'Direct Indonesian exporter of Grade AAA dried anchovies, salted fish, sun-dried squid, and fish maw. HACCP & BKIPM certified. Request a wholesale B2B quote.',
  keywords: ['dried seafood global', 'indonesian dried seafood exporter', 'ikan asin ekspor indonesia'],
  focusKeywords: ['dried seafood global', 'indonesian dried seafood exporter', 'ikan asin ekspor indonesia'],
  canonicalUrl: 'https://www.driedseafoodglobal.com/',
  ogImageUrl: 'https://www.driedseafoodglobal.com/images/hero/tempat-penjemuran-ikan.png',
  author: 'PT Samdura Bara Persada',
  structuredDataType: 'Corporation',
  robotsIndex: true,
  robotsFollow: true,
  sitemapCount: 24,
  sslGrade: 'A+'
};

function rowToSeoSettings(row: any): SEOSettings {
  const parsedKeywords = parseStringArray(row.keywords, []);
  const parsedFocus = parseStringArray(row.focus_keywords, parsedKeywords);

  const structuredType =
    row.structured_data_type === 'Organization' ||
    row.structured_data_type === 'LogisticsService' ||
    row.structured_data_type === 'Corporation'
      ? row.structured_data_type
      : 'Corporation';

  return {
    metaTitle: row.meta_title || EMPTY_SEO_DEFAULTS.metaTitle,
    siteTitle: row.site_title || row.site_name || EMPTY_SEO_DEFAULTS.siteTitle,
    metaDescription: row.meta_description || EMPTY_SEO_DEFAULTS.metaDescription,
    keywords: parsedKeywords.length > 0 ? parsedKeywords : parsedFocus,
    focusKeywords: parsedFocus.length > 0 ? parsedFocus : parsedKeywords,
    canonicalUrl: row.canonical_url || row.site_url || EMPTY_SEO_DEFAULTS.canonicalUrl,
    ogImageUrl: row.og_image_url || EMPTY_SEO_DEFAULTS.ogImageUrl,
    author: row.author || EMPTY_SEO_DEFAULTS.author,
    structuredDataType: structuredType,
    robotsIndex: row.robots_index !== false,
    robotsFollow: row.robots_follow !== false,
    sitemapCount: Number(row.sitemap_count ?? 24),
    sslGrade: row.ssl_grade === 'A' ? 'A' : 'A+',
    googleSearchConsoleKey: row.google_search_console_key || row.google_verification || undefined,
    googleAnalyticsId: row.google_analytics_id || undefined,
    googleTagManagerId: row.google_tag_manager_id || undefined,
    googleMerchantCenterId: row.google_merchant_center_id || undefined,
    googleBusinessProfileUrl: row.google_business_profile_url || undefined
  };
}

export async function getSeoSettings(supabase: SupabaseClient): Promise<SEOSettings> {
  const { data, error } = await supabase
    .from('seo_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat konfigurasi SEO dari Supabase: ${error.message}`);
  }

  return data ? rowToSeoSettings(data) : EMPTY_SEO_DEFAULTS;
}

export async function saveSeoSettings(
  supabase: SupabaseClient,
  settings: Partial<SEOSettings>
): Promise<SEOSettings> {
  const current = await getSeoSettings(supabase);
  const merged: SEOSettings = {
    ...current,
    ...settings
  };

  const keywordsArr = merged.keywords && merged.keywords.length > 0 ? merged.keywords : merged.focusKeywords || [];
  const focusArr = merged.focusKeywords && merged.focusKeywords.length > 0 ? merged.focusKeywords : keywordsArr;

  const payload = {
    id: 'default',
    site_name: merged.siteTitle || 'Dried Seafood Global',
    site_title: merged.siteTitle || 'Dried Seafood Global',
    site_url: merged.canonicalUrl || 'https://www.driedseafoodglobal.com/',
    canonical_url: merged.canonicalUrl || 'https://www.driedseafoodglobal.com/',
    meta_title: merged.metaTitle,
    meta_description: merged.metaDescription,
    keywords: JSON.stringify(keywordsArr),
    focus_keywords: JSON.stringify(focusArr),
    og_image_url: merged.ogImageUrl || null,
    author: merged.author || 'PT Samdura Bara Persada',
    structured_data_type: merged.structuredDataType || 'Corporation',
    robots_index: merged.robotsIndex !== false,
    robots_follow: merged.robotsFollow !== false,
    sitemap_count: Number(merged.sitemapCount || 24),
    ssl_grade: merged.sslGrade || 'A+',
    google_verification: merged.googleSearchConsoleKey || null,
    google_search_console_key: merged.googleSearchConsoleKey || null,
    google_analytics_id: merged.googleAnalyticsId || null,
    google_tag_manager_id: merged.googleTagManagerId || null,
    google_merchant_center_id: merged.googleMerchantCenterId || null,
    google_business_profile_url: merged.googleBusinessProfileUrl || null,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('seo_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan konfigurasi SEO ke Supabase: ${error.message}`);
  }

  return rowToSeoSettings(data);
}

// -------------------------------------------------------------------
// WEBSITE SETTINGS & SITE CONTENT REPOSITORY
// -------------------------------------------------------------------
export async function getWebsiteSettings(supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('website_settings')
    .select('*')
    .eq('id', 'default')
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal memuat website_settings dari Supabase: ${error.message}`);
  }

  return data || null;
}

export async function saveWebsiteSettings(supabase: SupabaseClient, updates: Record<string, any>) {
  const payload = {
    id: 'default',
    ...updates,
    updated_at: new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('website_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('*')
    .single();

  if (error) {
    throw new Error(`Gagal menyimpan website_settings ke Supabase: ${error.message}`);
  }

  return data;
}

export async function getSiteContent(supabase: SupabaseClient) {
  const [
    websiteSettingsRes,
    categoriesRes,
    servicesRes,
    partnersRes,
    testimonialsRes,
    teamRes,
    faqsRes,
    analyticsRes
  ] = await Promise.all([
    supabase.from('website_settings').select('*').eq('id', 'default').maybeSingle(),
    supabase.from('product_categories').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
    supabase.from('services').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
    supabase.from('partners').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
    supabase.from('testimonials').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
    supabase.from('team_members').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
    supabase.from('faqs').select('*').eq('is_published', true).order('sort_order', { ascending: true }),
    supabase.from('analytics_settings').select('*').eq('id', 'default').maybeSingle()
  ]);

  return {
    websiteSettings: websiteSettingsRes.data || null,
    categories: categoriesRes.data || [],
    services: servicesRes.data || [],
    partners: partnersRes.data || [],
    testimonials: testimonialsRes.data || [],
    teamMembers: teamRes.data || [],
    faqs: faqsRes.data || [],
    analyticsSettings: analyticsRes.data || null
  };
}
