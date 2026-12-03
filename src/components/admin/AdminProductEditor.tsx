import React, { useState, useMemo, useDeferredValue } from 'react';
import {
  Search,
  RefreshCw,
  Edit3,
  X,
  Upload,
  RotateCcw,
  Package,
  Save,
} from 'lucide-react';
import { Product } from '../../types';
import { formatIdr } from '../../data/products';
import { BrandLogo } from '../BrandLogo';

interface AdminProductEditorProps {
  products: Product[];
  isLoading: boolean;
  onRefresh: () => void;
  onSaveProduct: (
    productId: string,
    payload: {
      name: string;
      description: string;
      priceIdr: number;
      originalPriceIdr: number;
      imageUrl: string;
      isBestSeller: boolean;
      bestSellerBadgeText: string;
      isFlashSaleBadge: boolean;
      flashSaleBadgeText: string;
      isActive: boolean;
    }
  ) => Promise<void>;
}

type ProductFilter = 'ALL' | 'ACTIVE' | 'INACTIVE' | 'FLASH_SALE' | 'REGULAR';

export const AdminProductEditor: React.FC<AdminProductEditorProps> = ({
  products,
  isLoading,
  onRefresh,
  onSaveProduct,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearch = useDeferredValue(searchQuery);
  const [filterType, setFilterType] = useState<ProductFilter>('ALL');

  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPriceIdr, setFormPriceIdr] = useState('');
  const [formOriginalPriceIdr, setFormOriginalPriceIdr] = useState('');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formBestSellerText, setFormBestSellerText] = useState('BEST SELLER');
  const [formIsFlashSale, setFormIsFlashSale] = useState(false);
  const [formFlashSaleText, setFormFlashSaleText] = useState('FLASH SALE');
  const [formIsActive, setFormIsActive] = useState(true);
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const openEditor = (prod: Product) => {
    const defaultBestSeller =
      prod.isBestSeller !== undefined
        ? prod.isBestSeller
        : prod.categoryBadgeText === 'BEST SELLER' || Boolean(prod.inFlashSaleBatch);
    const defaultFlashSale =
      prod.isFlashSaleBadge !== undefined
        ? prod.isFlashSaleBadge
        : Boolean(prod.inFlashSaleBatch);

    setEditingProduct(prod);
    setFormName(prod.name || '');
    setFormDescription(prod.description || prod.tagline || '');
    setFormPriceIdr(String(prod.priceIdr ?? Math.round((prod.priceUsd || 0) * 16600)));
    setFormOriginalPriceIdr(String(prod.originalPriceIdr ?? 0));
    setFormImageUrl(prod.imageUrl || '');
    setFormIsBestSeller(defaultBestSeller);
    setFormBestSellerText(prod.bestSellerBadgeText || 'BEST SELLER');
    setFormIsFlashSale(defaultFlashSale);
    setFormFlashSaleText(prod.flashSaleBadgeText || 'FLASH SALE');
    setFormIsActive(prod.isActive !== false);
    setImageUploadError(null);
  };

  const closeEditor = () => {
    if (saving) return;
    setEditingProduct(null);
    setImageUploadError(null);
  };

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploadError(null);

    if (!file.type.startsWith('image/')) {
      setImageUploadError('File harus berupa gambar (PNG, JPG, WEBP, atau GIF).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setImageUploadError('Ukuran file gambar maksimal 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const priceNum = Number(formPriceIdr);
    const origNum = Number(formOriginalPriceIdr || 0);
    if (!Number.isFinite(priceNum) || priceNum < 100) {
      setImageUploadError('Harga jual harus minimal Rp 100.');
      return;
    }

    setSaving(true);
    try {
      await onSaveProduct(editingProduct.id, {
        name: formName.trim(),
        description: formDescription.trim(),
        priceIdr: Math.round(priceNum),
        originalPriceIdr: Number.isFinite(origNum) && origNum > 0 ? Math.round(origNum) : 0,
        imageUrl: formImageUrl.trim(),
        isBestSeller: formIsBestSeller,
        bestSellerBadgeText: formBestSellerText.trim() || 'BEST SELLER',
        isFlashSaleBadge: formIsFlashSale,
        flashSaleBadgeText: formFlashSaleText.trim() || 'FLASH SALE',
        isActive: formIsActive,
      });
      setEditingProduct(null);
    } finally {
      setSaving(false);
    }
  };

  const filteredProducts = useMemo(() => {
    const q = deferredSearch.trim().toLowerCase();
    return products.filter((p) => {
      const isActive = p.isActive !== false;
      if (filterType === 'ACTIVE' && !isActive) return false;
      if (filterType === 'INACTIVE' && isActive) return false;
      if (filterType === 'FLASH_SALE' && p.catalogGroup !== 'FLASH_SALE' && p.catalogGroup !== 'BOTH') {
        return false;
      }
      if (filterType === 'REGULAR' && p.catalogGroup !== 'REGULAR' && p.catalogGroup !== 'BOTH') {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    });
  }, [products, filterType, deferredSearch]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Edit Data Produk</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Kelola nama, deskripsi, harga, gambar, badge BEST SELLER / FLASH SALE, dan status aktif produk secara langsung.
          </p>
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium shadow-xs transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Muat Ulang Katalog</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { key: 'ALL', label: `Semua (${products.length})` },
              { key: 'ACTIVE', label: 'Aktif' },
              { key: 'INACTIVE', label: 'Nonaktif' },
              { key: 'FLASH_SALE', label: 'Flash Sale' },
              { key: 'REGULAR', label: 'Reguler' },
            ] as { key: ProductFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilterType(tab.key)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                filterType === tab.key
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama produk, ID, atau brand..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-slate-900/15"
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Package className="w-10 h-10 mx-auto mb-3 text-slate-300" />
            <p className="text-sm font-semibold text-slate-700">Tidak ada produk yang cocok</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Produk</th>
                  <th className="py-3.5 px-4">Harga Jual</th>
                  <th className="py-3.5 px-4">Harga Coret</th>
                  <th className="py-3.5 px-4">Badge</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredProducts.map((prod) => {
                  const isActive = prod.isActive !== false;
                  const showBestSeller =
                    prod.isBestSeller !== undefined
                      ? prod.isBestSeller
                      : prod.categoryBadgeText === 'BEST SELLER' || Boolean(prod.inFlashSaleBatch);
                  const showFlashSale =
                    prod.isFlashSaleBadge !== undefined
                      ? prod.isFlashSaleBadge
                      : Boolean(prod.inFlashSaleBatch);
                  const sellPrice = prod.priceIdr ?? Math.round((prod.priceUsd || 0) * 16600);
                  const normPrice = prod.originalPriceIdr || 0;

                  return (
                    <tr key={prod.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <BrandLogo
                            brand={prod.brand}
                            size="sm"
                            imageUrl={prod.imageUrl}
                            alt={prod.name}
                          />
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-900 truncate max-w-[240px]">
                              {prod.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate max-w-[240px]">
                              {prod.id} • {prod.durationBadge || prod.category}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-mono font-semibold text-slate-900 whitespace-nowrap">
                        {formatIdr(sellPrice)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                        {normPrice > 0 ? (
                          <span className="line-through">{formatIdr(normPrice)}</span>
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1.5">
                          {showBestSeller && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-semibold uppercase">
                              {prod.bestSellerBadgeText || 'BEST SELLER'}
                            </span>
                          )}
                          {showFlashSale && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold uppercase">
                              {prod.flashSaleBadgeText || 'FLASH SALE'}
                            </span>
                          )}
                          {!showBestSeller && !showFlashSale && (
                            <span className="text-xs text-slate-400">-</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}
                        >
                          {isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditor(prod)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>EDIT</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200 shadow-2xl rounded-2xl max-w-2xl w-full my-auto overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Edit Produk</h2>
                <p className="text-xs text-slate-500 font-mono">ID: {editingProduct.id}</p>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Nama Produk *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-slate-900/15"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Deskripsi Produk *
                </label>
                <textarea
                  required
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-slate-900/15"
                />
              </div>

              {/* Prices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Harga Jual (IDR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={100}
                    step={100}
                    value={formPriceIdr}
                    onChange={(e) => setFormPriceIdr(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-slate-900/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Harga Normal / Harga Coret (IDR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={100}
                    value={formOriginalPriceIdr}
                    onChange={(e) => setFormOriginalPriceIdr(e.target.value)}
                    placeholder="0 untuk tanpa harga coret"
                    className="w-full px-3.5 py-2.5 text-sm font-mono bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-slate-900/15"
                  />
                </div>
              </div>

              {/* Image URL / Upload */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Gambar Produk
                  </label>
                  <div className="flex items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Gambar</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif"
                        onChange={handleImageFileSelect}
                        className="hidden"
                      />
                    </label>
                    {formImageUrl && (
                      <button
                        type="button"
                        onClick={() => setFormImageUrl('')}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset Logo</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <BrandLogo
                    brand={editingProduct.brand}
                    size="md"
                    imageUrl={formImageUrl || undefined}
                    alt={formName}
                  />
                  <input
                    type="text"
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    placeholder="URL gambar (/logos/... atau https://...) — kosongkan untuk logo default"
                    className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-hidden"
                  />
                </div>

                {imageUploadError && (
                  <p className="text-xs text-rose-600 font-medium">{imageUploadError}</p>
                )}
              </div>

              {/* Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Badge BEST SELLER
                    </span>
                    <input
                      type="checkbox"
                      checked={formIsBestSeller}
                      onChange={(e) => setFormIsBestSeller(e.target.checked)}
                      className="w-4 h-4 accent-slate-900 rounded cursor-pointer"
                    />
                  </label>
                  <input
                    type="text"
                    value={formBestSellerText}
                    onChange={(e) => setFormBestSellerText(e.target.value)}
                    disabled={!formIsBestSeller}
                    placeholder="Teks badge (default: BEST SELLER)"
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg disabled:opacity-50"
                  />
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Badge FLASH SALE
                    </span>
                    <input
                      type="checkbox"
                      checked={formIsFlashSale}
                      onChange={(e) => setFormIsFlashSale(e.target.checked)}
                      className="w-4 h-4 accent-slate-900 rounded cursor-pointer"
                    />
                  </label>
                  <input
                    type="text"
                    value={formFlashSaleText}
                    onChange={(e) => setFormFlashSaleText(e.target.value)}
                    disabled={!formIsFlashSale}
                    placeholder="Teks badge (default: FLASH SALE)"
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Active Toggle */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-slate-900">Status Produk Aktif</div>
                  <div className="text-xs text-slate-500">
                    Jika dinonaktifkan, produk tidak akan ditampilkan di website pelanggan.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={formIsActive}
                  onClick={() => setFormIsActive((v) => !v)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    formIsActive ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formIsActive ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={closeEditor}
                disabled={saving}
                className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-sm font-semibold cursor-pointer"
              >
                BATAL
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Menyimpan...' : 'SIMPAN'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
