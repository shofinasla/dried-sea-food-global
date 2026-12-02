import { useState, FormEvent, ChangeEvent } from 'react';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit3,
  Upload,
  Check,
  X,
  AlertCircle,
  MapPin,
  Database,
  EyeOff
} from 'lucide-react';
import { GalleryItem } from '../../types';
import { adminFetch } from '../../utils/adminAuth';

interface AdminGalleryTabProps {
  galleryItems: GalleryItem[];
  onRefresh: () => void;
}

export default function AdminGalleryTab({ galleryItems, onRefresh }: AdminGalleryTabProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<GalleryItem['category']>('processing');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formStoragePath, setFormStoragePath] = useState('');
  const [formLocation, setFormLocation] = useState('Hub Semarang, Jawa Tengah');
  const [formDescription, setFormDescription] = useState('');
  const [formTags, setFormTags] = useState('Solar Dome, Higienis, Ekspor');
  const [formIsPublished, setFormIsPublished] = useState(true);

  const openAddModal = () => {
    setEditingItem(null);
    setFormTitle('');
    setFormCategory('processing');
    setFormImageUrl('');
    setFormStoragePath('');
    setFormLocation('Hub Semarang, Jawa Tengah');
    setFormDescription('');
    setFormTags('Solar Dome, Higienis, Ekspor');
    setFormIsPublished(true);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setEditingItem(item);
    setFormTitle(item.title || '');
    setFormCategory(item.category || 'processing');
    setFormImageUrl(item.imageUrl || '');
    setFormStoragePath(item.storagePath || '');
    setFormLocation(item.location || 'Hub Semarang, Jawa Tengah');
    setFormDescription(item.description || '');
    setFormTags(Array.isArray(item.tags) ? item.tags.join(', ') : '');
    setFormIsPublished(item.isPublished !== false);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleImageFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('File harus berupa gambar (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Ukuran file maksimal 10 MB.');
      return;
    }

    setUploadingImage(true);
    setErrorMsg(null);

    const reader = new FileReader();
    reader.onload = async (event) => {
      const dataUrl = event.target?.result as string;
      try {
        const response = await adminFetch('/api/admin/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl, filename: file.name, folder: 'gallery' })
        });
        const data = await response.json().catch(() => ({}));
        if (response.ok && data.success) {
          setFormImageUrl(data.url);
          setFormStoragePath(data.storagePath || '');
          setSuccessMsg('Foto berhasil diunggah ke Supabase Storage!');
          setTimeout(() => setSuccessMsg(null), 3000);
        } else {
          setErrorMsg(data.error || 'Gagal mengunggah foto ke Supabase Storage.');
        }
      } catch {
        setErrorMsg('Gagal mengunggah foto ke server API.');
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formTitle.trim() || !formImageUrl.trim()) {
      setErrorMsg('Judul foto dan URL / unggahan gambar wajib diisi.');
      return;
    }

    setSaving(true);

    try {
      const tagsArray = formTags
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const payload = {
        title: formTitle.trim(),
        category: formCategory,
        imageUrl: formImageUrl.trim(),
        storagePath: formStoragePath.trim() || undefined,
        location: formLocation.trim(),
        description: formDescription.trim(),
        tags: tagsArray,
        isPublished: formIsPublished
      };

      const url = editingItem ? `/api/admin/gallery/${editingItem.id}` : '/api/admin/gallery';
      const method = editingItem ? 'PUT' : 'POST';

      const response = await adminFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        setErrorMsg(data.error || 'Gagal menyimpan data galeri ke Supabase.');
        setSaving(false);
        return;
      }

      setSuccessMsg(
        editingItem
          ? 'Dokumentasi galeri berhasil diperbarui di Supabase!'
          : 'Foto dokumentasi berhasil disimpan ke Supabase!'
      );
      setIsModalOpen(false);
      setEditingItem(null);
      onRefresh();
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch {
      setErrorMsg('Terjadi kesalahan jaringan saat menyimpan galeri.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setErrorMsg(null);
    try {
      const response = await adminFetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE'
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        setSuccessMsg('Foto & objek storage berhasil dihapus dari Supabase.');
        setDeleteConfirmId(null);
        onRefresh();
        setTimeout(() => setSuccessMsg(null), 3000);
      } else {
        setErrorMsg(data.error || 'Gagal menghapus foto dari galeri.');
      }
    } catch {
      setErrorMsg('Gagal menghapus foto dari server.');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-purple-400" />
            <span>Dokumentasi Galeri Fasilitas & Pengiriman</span>
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <p className="text-xs text-slate-400">
              Dokumentasi autentik fasilitas Solar Dome Dryer, gudang kelembaban rendah, serta pemuatan kontainer ekspor.
            </p>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
              <Database className="w-3 h-3 text-emerald-400" />
              <span>Supabase PostgreSQL & Storage (API)</span>
            </span>
          </div>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold shadow-lg shadow-purple-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Foto Baru</span>
        </button>
      </div>

      {/* Notifications */}
      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2 font-medium">
            <Check className="w-4 h-4 text-emerald-400" />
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
            <AlertCircle className="w-4 h-4 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-rose-400 hover:text-rose-200 cursor-pointer">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Gallery Grid */}
      {galleryItems.length === 0 ? (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-10 text-center text-slate-400 text-xs">
          Belum ada item galeri tersimpan di database Supabase. Klik "Tambah Foto Baru" untuk mengunggah.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 bg-slate-950 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-xs text-purple-300 border border-purple-500/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  {item.isPublished === false && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-amber-500/90 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      <EyeOff className="w-3 h-3" />
                      <span>Draft</span>
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h4 className="text-sm font-bold text-white mb-1 line-clamp-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">{item.description}</p>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-purple-400" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">{item.date}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-purple-300 hover:text-white transition-colors cursor-pointer"
                    title="Edit Foto"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(item.id)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-rose-400 hover:text-rose-200 transition-colors cursor-pointer"
                    title="Hapus Foto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT PHOTO MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl font-black text-white mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-purple-400" />
              <span>{editingItem ? 'Edit Foto Galeri' : 'Tambah Foto Galeri Baru'}</span>
            </h3>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Judul Dokumentasi *</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Pemuatan Kontainer Reefer Ekspor"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Kategori</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as GalleryItem['category'])}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500 cursor-pointer"
                  >
                    <option value="processing">Pengolahan & Pengeringan</option>
                    <option value="commodities">Seleksi Komoditas</option>
                    <option value="storage">Gudang & Pengemasan</option>
                    <option value="shipping">Pengiriman & Kontainer</option>
                    <option value="sustainability">Nelayan & Kemitraan</option>
                    <option value="facilities">Fasilitas Produksi</option>
                    <option value="operations">Operasional Lapangan</option>
                    <option value="fleet">Armada Logistik</option>
                    <option value="team">Tim & QC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Lokasi Fasilitas</label>
                  <input
                    type="text"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Pelabuhan Tanjung Emas"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Deskripsi Ringkas</label>
                <textarea
                  rows={2}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Penjelasan singkat tentang proses pada foto..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tags (pisahkan koma)</label>
                <input
                  type="text"
                  value={formTags}
                  onChange={(e) => setFormTags(e.target.value)}
                  placeholder="Solar Dome, Higienis, Ekspor"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Foto (URL atau Unggah ke Supabase Storage) *</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500 font-mono"
                  />
                  <label className="px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-purple-300 text-xs font-semibold cursor-pointer flex items-center gap-1.5 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Mengunggah...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>
                {formImageUrl && (
                  <div className="mt-2 flex items-center gap-2">
                    <img
                      src={formImageUrl}
                      alt="Preview"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-lg object-cover border border-slate-700 bg-slate-800"
                    />
                    <span className="text-[11px] text-slate-400">Preview foto dokumentasi</span>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Publikasikan ke Website</div>
                  <div className="text-[11px] text-slate-400">Jika aktif, foto langsung tampil di Galeri & halaman Facility.</div>
                </div>
                <button
                  type="button"
                  onClick={() => setFormIsPublished(!formIsPublished)}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    formIsPublished ? 'bg-purple-500' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      formIsPublished ? 'left-7' : 'left-1'
                    }`}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="px-5 py-2 rounded-xl bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold shadow-lg cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Menyimpan...' : editingItem ? 'Simpan Perubahan' : 'Tambahkan ke Galeri'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-sm w-full p-6 shadow-2xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Hapus Foto Galeri?</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Foto akan dihapus permanen dari database Supabase beserta file gambarnya di Supabase Storage.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer"
              >
                Ya, Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
