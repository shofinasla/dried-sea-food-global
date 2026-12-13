import { useState, FormEvent, ChangeEvent, useMemo } from 'react';
import {
  FolderTree,
  Plus,
  Search,
  Edit3,
  Trash2,
  Check,
  X,
  Upload,
  Image as ImageIcon,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Globe2,
  Eye,
  EyeOff,
  Lock
} from 'lucide-react';
import { ProductCategory } from '../../types';
import { adminFetch } from '../../utils/adminAuth';

interface AdminCategoriesTabProps {
  categories: ProductCategory[];
  onRefresh: () => void;
}

function slugifyInput(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export default function AdminCategoriesTab({ categories, onRefresh }: AdminCategoriesTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductCategory | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProductCategory | null>(null);

  const [saving, setSaving] = useState(false);
  const [reorderingId, setReorderingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Modal Form states
  const [formName, setFormName] = useState('');
  const [formNameEn, setFormNameEn] = useState('');
  const [formNameAr, setFormNameAr] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [slugTouched, setSlugTouched] = useState(false);
  const [formDescription, setFormDescription] = useState('');
  const [formDescriptionEn, setFormDescriptionEn] = useState('');
  const [formDescriptionAr, setFormDescriptionAr] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formStoragePath, setFormStoragePath] = useState('');
  const [formSortOrder, setFormSortOrder] = useState<number>(1);
  const [formIsActive, setFormIsActive] = useState(true);
  const [formSeoTitle, setFormSeoTitle] = useState('');
  const [formSeoDescription, setFormSeoDescription] = useState('');

  const sortedCategories = useMemo(
    () => [...categories].sort((a, b) => Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0) || a.name.localeCompare(b.name)),
    [categories]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedCategories.filter((cat) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && cat.isActive !== false) ||
        (statusFilter === 'inactive' && cat.isActive === false);
      const matchesSearch =
        !q ||
        cat.name.toLowerCase().includes(q) ||
        (cat.nameEn || '').toLowerCase().includes(q) ||
        (cat.nameAr || '').toLowerCase().includes(q) ||
        cat.slug.toLowerCase().includes(q) ||
        cat.id.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [sortedCategories, searchQuery, statusFilter]);

  const totalCount = categories.length;
  const activeCount = categories.filter((c) => c.isActive !== false).length;
  const inactiveCount = totalCount - activeCount;
  const linkedProductsTotal = categories.reduce((sum, c) => sum + Number(c.productCount ?? 0), 0);

  const openAddModal = () => {
    const nextOrder = categories.reduce((max, c) => Math.max(max, Number(c.sortOrder ?? 0)), 0) + 1;
    setEditingItem(null);
    setFormName('');
    setFormNameEn('');
    setFormNameAr('');
    setFormSlug('');
    setSlugTouched(false);
    setFormDescription('');
    setFormDescriptionEn('');
    setFormDescriptionAr('');
    setFormImageUrl('');
    setFormStoragePath('');
    setFormSortOrder(nextOrder);
    setFormIsActive(true);
    setFormSeoTitle('');
    setFormSeoDescription('');
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (cat: ProductCategory) => {
    setEditingItem(cat);
    setFormName(cat.name || '');
    setFormNameEn(cat.nameEn || '');
    setFormNameAr(cat.nameAr || '');
    setFormSlug(cat.slug || '');
    setSlugTouched(true);
    setFormDescription(cat.description || '');
    setFormDescriptionEn(cat.descriptionEn || '');
    setFormDescriptionAr(cat.descriptionAr || '');
    setFormImageUrl(cat.imageUrl || '');
    setFormStoragePath(cat.storagePath || '');
    setFormSortOrder(Number(cat.sortOrder ?? 1));
    setFormIsActive(cat.isActive !== false);
    setFormSeoTitle(cat.seoTitle || '');
    setFormSeoDescription(cat.seoDescription || '');
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setFormName(val);
    if (!editingItem && !slugTouched) {
      setFormSlug(slugifyInput(formNameEn || val));
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('File yang diunggah harus berformat gambar (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Ukuran file gambar maksimal 5 MB.');
      return;
    }

    setUploadingImage(true);
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = String(ev.target?.result || '');
      try {
        const res = await adminFetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl, filename: file.name, folder: 'categories' })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) {
          setFormImageUrl(data.url);
          setFormStoragePath(data.storagePath || '');
          setSuccessMsg('Gambar kategori berhasil diunggah ke Supabase Storage!');
          setTimeout(() => setSuccessMsg(null), 3000);
        } else {
          setErrorMsg(data.error || 'Gagal mengunggah gambar kategori.');
        }
      } catch {
        setErrorMsg('Gagal menghubungi server upload gambar.');
      } finally {
        setUploadingImage(false);
        e.target.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = formName.trim();
    const cleanedSlug = slugifyInput(formSlug || formNameEn || trimmedName);

    if (!trimmedName) {
      setErrorMsg('Nama kategori wajib diisi.');
      return;
    }
    if (!cleanedSlug || !SLUG_REGEX.test(cleanedSlug)) {
      setErrorMsg('Slug URL tidak valid. Gunakan huruf kecil, angka, dan tanda hubung (-).');
      return;
    }

    setSaving(true);
    const payload = {
      name: trimmedName,
      nameEn: formNameEn.trim() || undefined,
      nameAr: formNameAr.trim() || undefined,
      slug: cleanedSlug,
      description: formDescription.trim() || undefined,
      descriptionEn: formDescriptionEn.trim() || undefined,
      descriptionAr: formDescriptionAr.trim() || undefined,
      imageUrl: formImageUrl.trim() || undefined,
      storagePath: formStoragePath.trim() || undefined,
      sortOrder: Number(formSortOrder) || 1,
      isActive: formIsActive,
      seoTitle: formSeoTitle.trim() || undefined,
      seoDescription: formSeoDescription.trim() || undefined
    };

    try {
      const endpoint = editingItem
        ? `/api/admin/categories/${encodeURIComponent(editingItem.id)}`
        : '/api/admin/categories';
      const method = editingItem ? 'PUT' : 'POST';

      const res = await adminFetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Gagal menyimpan kategori produk ke Supabase.');
        setSaving(false);
        return;
      }

      setSuccessMsg(
        editingItem
          ? `Kategori "${trimmedName}" berhasil diperbarui dan disinkronkan.`
          : `Kategori baru "${trimmedName}" berhasil ditambahkan ke Supabase.`
      );
      setIsModalOpen(false);
      onRefresh();
      setTimeout(() => setSuccessMsg(null), 3500);
    } catch {
      setErrorMsg('Terjadi kesalahan jaringan saat menyimpan kategori.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleActive = async (cat: ProductCategory) => {
    setTogglingId(cat.id);
    setErrorMsg(null);
    try {
      const nextActive = cat.isActive === false;
      const res = await adminFetch(`/api/admin/categories/${encodeURIComponent(cat.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: nextActive })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Gagal mengubah status aktif kategori.');
      } else {
        setSuccessMsg(`Kategori "${cat.name}" ${nextActive ? 'diaktifkan' : 'dinonaktifkan'}.`);
        onRefresh();
        setTimeout(() => setSuccessMsg(null), 2500);
      }
    } catch {
      setErrorMsg('Gagal mengubah status kategori.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleMoveOrder = async (catId: string, direction: -1 | 1) => {
    const idx = sortedCategories.findIndex((c) => c.id === catId);
    const targetIdx = idx + direction;
    if (idx === -1 || targetIdx < 0 || targetIdx >= sortedCategories.length) return;

    const reordered = [...sortedCategories];
    const [moved] = reordered.splice(idx, 1);
    reordered.splice(targetIdx, 0, moved);
    const orderedIds = reordered.map((c) => c.id);

    setReorderingId(catId);
    setErrorMsg(null);
    try {
      const res = await adminFetch('/api/admin/categories/reorder', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderedIds })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Gagal memperbarui urutan kategori.');
      } else {
        onRefresh();
      }
    } catch {
      setErrorMsg('Gagal memperbarui urutan kategori.');
    } finally {
      setReorderingId(null);
    }
  };

  const handleDelete = async (cat: ProductCategory) => {
    setErrorMsg(null);
    try {
      const res = await adminFetch(`/api/admin/categories/${encodeURIComponent(cat.id)}`, {
        method: 'DELETE'
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setSuccessMsg(`Kategori "${cat.name}" berhasil dihapus dari Supabase.`);
        setDeleteTarget(null);
        onRefresh();
        setTimeout(() => setSuccessMsg(null), 3000);
      } else {
        setErrorMsg(data.error || 'Gagal menghapus kategori.');
        setDeleteTarget(null);
      }
    } catch {
      setErrorMsg('Gagal menghubungi server untuk menghapus kategori.');
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <FolderTree className="w-5 h-5 text-teal-400" />
            <span>Manajemen Kategori Produk</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Sumber data tunggal (Single Source of Truth) dari tabel <span className="font-mono text-teal-300">product_categories</span> di Supabase untuk navigasi, filter katalog, dan URL SEO.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Kategori Baru</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] font-semibold text-slate-400">Total Kategori</div>
          <div className="text-2xl font-black text-white tabular-nums mt-1">{totalCount}</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] font-semibold text-slate-400">Kategori Aktif</div>
          <div className="text-2xl font-black text-emerald-400 tabular-nums mt-1">{activeCount}</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] font-semibold text-slate-400">Nonaktif (Disembunyikan)</div>
          <div className="text-2xl font-black text-amber-400 tabular-nums mt-1">{inactiveCount}</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4">
          <div className="text-[11px] font-semibold text-slate-400">Total Relasi Produk</div>
          <div className="text-2xl font-black text-teal-400 tabular-nums mt-1">{linkedProductsTotal}</div>
        </div>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2 font-medium">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-400 hover:text-emerald-200 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-rose-400 hover:text-rose-200 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Search & Status Filters */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama kategori, slug, atau ID..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-teal-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full md:w-auto">
          {(
            [
              { id: 'all', label: `Semua (${totalCount})` },
              { id: 'active', label: `Aktif (${activeCount})` },
              { id: 'inactive', label: `Nonaktif (${inactiveCount})` }
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-teal-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 w-24">Urutan</th>
                <th className="py-3.5 px-4">Kategori & Multibahasa</th>
                <th className="py-3.5 px-4">Slug SEO URL</th>
                <th className="py-3.5 px-4">Relasi Produk</th>
                <th className="py-3.5 px-4">SEO Meta</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredCategories.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-slate-500">
                    Tidak ada kategori produk yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredCategories.map((cat) => {
                  const globalIdx = sortedCategories.findIndex((c) => c.id === cat.id);
                  const productCount = Number(cat.productCount ?? 0);
                  const hasSeo = Boolean(cat.seoTitle && cat.seoDescription);
                  const isActive = cat.isActive !== false;

                  return (
                    <tr key={cat.id} className="hover:bg-slate-800/40 transition-colors">
                      {/* Sort Order + Reorder Arrows */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="w-6 text-center font-mono font-bold text-slate-200 tabular-nums">
                            #{cat.sortOrder}
                          </span>
                          <div className="flex flex-col gap-0.5">
                            <button
                              type="button"
                              disabled={globalIdx <= 0 || reorderingId === cat.id}
                              onClick={() => handleMoveOrder(cat.id, -1)}
                              title="Naikkan urutan"
                              className="p-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={globalIdx >= sortedCategories.length - 1 || reorderingId === cat.id}
                              onClick={() => handleMoveOrder(cat.id, 1)}
                              title="Turunkan urutan"
                              className="p-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </td>

                      {/* Thumbnail + Name + EN/AR */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          {cat.imageUrl ? (
                            <img
                              src={cat.imageUrl}
                              alt={cat.name}
                              referrerPolicy="no-referrer"
                              className="w-11 h-11 rounded-xl object-cover bg-slate-800 border border-slate-700 shrink-0"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-teal-400 shrink-0">
                              <FolderTree className="w-5 h-5" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="font-bold text-white text-sm truncate">{cat.name}</div>
                            {cat.nameEn && (
                              <div className="text-[11px] text-slate-400 truncate">EN: {cat.nameEn}</div>
                            )}
                            <div className="text-[10px] text-slate-500 font-mono truncate">ID: {cat.id}</div>
                          </div>
                        </div>
                      </td>

                      {/* Slug */}
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-teal-300 inline-block">
                          /products/category/{cat.slug}
                        </span>
                      </td>

                      {/* Product Count */}
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold tabular-nums border ${
                            productCount > 0
                              ? 'bg-teal-500/10 border-teal-500/30 text-teal-300'
                              : 'bg-slate-800 border-slate-700 text-slate-400'
                          }`}
                        >
                          {productCount} Produk
                        </span>
                      </td>

                      {/* SEO Indicator */}
                      <td className="py-3.5 px-4">
                        {hasSeo ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                            <Globe2 className="w-3.5 h-3.5" />
                            <span>Lengkap</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                            <Globe2 className="w-3.5 h-3.5" />
                            <span>Default</span>
                          </span>
                        )}
                      </td>

                      {/* Active Status Quick Toggle */}
                      <td className="py-3.5 px-4">
                        <button
                          type="button"
                          disabled={togglingId === cat.id}
                          onClick={() => handleQuickToggleActive(cat)}
                          title={isActive ? 'Klik untuk menonaktifkan' : 'Klik untuk mengaktifkan'}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                              : 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                          }`}
                        >
                          {isActive ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                          <span>{isActive ? 'Aktif' : 'Nonaktif'}</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEditModal(cat)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-teal-300 hover:text-white transition-colors cursor-pointer"
                            title="Edit Kategori"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(cat)}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              productCount > 0
                                ? 'bg-slate-800/70 text-slate-500 hover:bg-slate-800 hover:text-amber-300'
                                : 'bg-slate-800 hover:bg-rose-900/60 text-rose-400 hover:text-rose-200'
                            }`}
                            title={
                              productCount > 0
                                ? `Dilindungi (${productCount} produk masih terhubung)`
                                : 'Hapus Kategori'
                            }
                          >
                            {productCount > 0 ? <Lock className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-6">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <FolderTree className="w-5 h-5 text-teal-400" />
                <span>{editingItem ? 'Edit Kategori Produk' : 'Tambah Kategori Produk Baru'}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Perubahan akan langsung tersinkronisasi dengan katalog publik, menu navigasi, dan sitemap SEO.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Names */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Kategori (ID) *
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Contoh: Ikan Teri & Bilis Kering"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Kategori (EN)
                  </label>
                  <input
                    type="text"
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    placeholder="Dried Anchovy & Whitebait"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Nama Kategori (AR)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={formNameAr}
                    onChange={(e) => setFormNameAr(e.target.value)}
                    placeholder="الأنشوجة المجففة"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Row 2: Slug & Sort Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Slug URL Kategori * <span className="text-slate-500 font-normal">(/products/category/...)</span>
                  </label>
                  <input
                    type="text"
                    value={formSlug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setFormSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'));
                    }}
                    placeholder="ikan-teri-bilis"
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-teal-300 text-xs font-mono focus:outline-none focus:border-teal-500"
                  />
                  {editingItem && formSlug !== editingItem.slug && (
                    <p className="text-[11px] text-amber-400 mt-1">
                      Perhatian: Mengubah slug kategori lama akan mengubah URL publik yang mungkin sudah terindeks mesin pencari.
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Urutan Tampil
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={formSortOrder}
                    onChange={(e) => setFormSortOrder(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Deskripsi Kategori (Indonesia)
                  </label>
                  <textarea
                    rows={2}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Deskripsi singkat kategori untuk halaman katalog..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Deskripsi Kategori (English)
                  </label>
                  <textarea
                    rows={2}
                    value={formDescriptionEn}
                    onChange={(e) => setFormDescriptionEn(e.target.value)}
                    placeholder="Short category description for international buyers..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Deskripsi Kategori (Arabic - Opsional)
                </label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={formDescriptionAr}
                  onChange={(e) => setFormDescriptionAr(e.target.value)}
                  placeholder="وصف الفئة باللغة العربية..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Image Upload to Supabase Storage */}
              <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-2.5">
                <label className="block text-xs font-bold text-white flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-teal-400" />
                  <span>Gambar Banner / Thumbnail Kategori (Supabase Storage)</span>
                </label>
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={formImageUrl}
                    onChange={(e) => {
                      setFormImageUrl(e.target.value);
                      if (!e.target.value.trim()) setFormStoragePath('');
                    }}
                    placeholder="https://... atau unggah gambar dari perangkat"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono focus:outline-none focus:border-teal-500"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-teal-300 text-xs font-semibold cursor-pointer flex items-center gap-1.5 shrink-0 transition-colors">
                    <Upload className="w-4 h-4" />
                    <span>{uploadingImage ? 'Mengunggah...' : 'Unggah Gambar'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  {formImageUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormImageUrl('');
                        setFormStoragePath('');
                      }}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/50 text-slate-400 hover:text-rose-200 cursor-pointer"
                      title="Hapus gambar"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {formImageUrl && (
                  <div className="flex items-center gap-3 pt-1">
                    <img
                      src={formImageUrl}
                      alt="Preview kategori"
                      referrerPolicy="no-referrer"
                      className="w-16 h-12 rounded-lg object-cover border border-slate-700 bg-slate-800"
                    />
                    <div className="text-[11px] text-slate-400 truncate">
                      {formStoragePath ? `Storage Path: ${formStoragePath}` : 'Gambar siap digunakan pada banner kategori.'}
                    </div>
                  </div>
                )}
              </div>

              {/* SEO Metadata */}
              <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Globe2 className="w-4 h-4 text-teal-400" />
                  <span>SEO Metadata Khusus Kategori</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-300">SEO Meta Title</label>
                    <span className={`text-[10px] font-mono tabular-nums ${formSeoTitle.length > 65 ? 'text-amber-400' : 'text-slate-500'}`}>
                      {formSeoTitle.length}/65
                    </span>
                  </div>
                  <input
                    type="text"
                    value={formSeoTitle}
                    onChange={(e) => setFormSeoTitle(e.target.value)}
                    placeholder="Contoh: Indonesian Dried Anchovy Export Supplier | Dried Seafood Global"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-semibold text-slate-300">SEO Meta Description</label>
                    <span className={`text-[10px] font-mono tabular-nums ${formSeoDescription.length > 165 ? 'text-amber-400' : 'text-slate-500'}`}>
                      {formSeoDescription.length}/160
                    </span>
                  </div>
                  <textarea
                    rows={2}
                    value={formSeoDescription}
                    onChange={(e) => setFormSeoDescription(e.target.value)}
                    placeholder="Ringkasan SEO untuk hasil pencarian Google (maksimal 160 karakter)..."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              {/* Active Switch */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Status Aktif Kategori</div>
                  <div className="text-[11px] text-slate-400">
                    Jika nonaktif, kategori & produk di dalamnya disembunyikan dari pengunjung publik.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormIsActive(!formIsActive)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    formIsActive ? 'bg-teal-500' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      formIsActive ? 'left-7' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              {/* Footer Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white text-xs font-bold shadow-lg shadow-teal-500/20 cursor-pointer disabled:opacity-50 flex items-center gap-2"
                >
                  {saving ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>{editingItem ? 'Simpan Perubahan' : 'Simpan Kategori'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GUARDED DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full p-6 shadow-2xl text-center">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 border ${
                Number(deleteTarget.productCount ?? 0) > 0
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                  : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
              }`}
            >
              {Number(deleteTarget.productCount ?? 0) > 0 ? (
                <Lock className="w-6 h-6" />
              ) : (
                <Trash2 className="w-6 h-6" />
              )}
            </div>

            <h3 className="text-base font-bold text-white mb-2">
              {Number(deleteTarget.productCount ?? 0) > 0
                ? 'Kategori Dilindungi Relasi Produk'
                : 'Hapus Kategori Produk?'}
            </h3>

            {Number(deleteTarget.productCount ?? 0) > 0 ? (
              <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                Kategori <strong className="text-white">{deleteTarget.name}</strong> masih memiliki{' '}
                <strong className="text-amber-400">{deleteTarget.productCount} produk terhubung</strong>.
                Pindahkan atau ubah kategori produk tersebut terlebih dahulu sebelum menghapus kategori ini, atau nonaktifkan status kategori sebagai gantinya.
              </p>
            ) : (
              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Kategori <strong className="text-white">{deleteTarget.name}</strong> ({deleteTarget.slug}) akan dihapus permanen dari database Supabase.
              </p>
            )}

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
              >
                {Number(deleteTarget.productCount ?? 0) > 0 ? 'Mengerti' : 'Batal'}
              </button>
              {Number(deleteTarget.productCount ?? 0) === 0 && (
                <button
                  onClick={() => handleDelete(deleteTarget)}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
                >
                  Ya, Hapus Kategori
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
