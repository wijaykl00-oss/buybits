import React, { useState, useMemo } from 'react';
import {
  Search,
  ShoppingCart,
  Zap,
  ShieldCheck,
  Sparkles,
  Info,
  CheckCircle2,
  Tv,
  Film,
  Music,
  Share2,
  Mail,
  SlidersHorizontal,
} from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatIdr, formatUsd, convertUsdToIdr } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';
import { localizeProduct } from '../i18n/productTranslations';

interface ProdukAkunViewProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  currencyMode: 'USD' | 'IDR';
}

interface SubCategoryGroup {
  id: string;
  title: string;
  badge?: string;
  icon?: React.ReactNode;
}

export const ProdukAkunView: React.FC<ProdukAkunViewProps> = ({
  products,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode,
}) => {
  const { language, t } = useLanguage();
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'STREAMING' | 'SOSMED'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract only PRODUK AKUN items
  const produkAkunList = useMemo(() => {
    return products.filter((p) => p.category === 'PRODUK AKUN');
  }, [products]);

  // Subcategories in exact order of the reference images
  const subCategoryGroups: SubCategoryGroup[] = [
    { id: 'NETFLIX', title: 'NETFLIX', badge: 'Streaming 4K' },
    { id: 'CAPCUT', title: 'CAPCUT', badge: 'Video Editor' },
    { id: 'SPOTIFY', title: 'SPOTIFY', badge: 'Music Premium' },
    { id: 'WETV', title: 'WETV', badge: 'Asian Drama VIP' },
    {
      id: 'AKUN INSTAGRAM (AKTIF)',
      title: pick({
        id: 'AKUN INSTAGRAM (AKTIF)',
        en: 'INSTAGRAM ACCOUNTS (ACTIVE)',
        zh: 'INSTAGRAM 活跃账号',
        ms: 'AKAUN INSTAGRAM (AKTIF)',
      }),
      badge: pick({
        id: 'Real Active Followers',
        en: 'Real Active Followers',
        zh: '真实活跃粉丝',
        ms: 'Pengikut Sebenar Aktif',
      }),
    },
    {
      id: 'AKUN TIKTOK (AKTIF)',
      title: pick({
        id: 'AKUN TIKTOK (AKTIF)',
        en: 'TIKTOK ACCOUNTS (ACTIVE)',
        zh: 'TIKTOK 活跃账号',
        ms: 'AKAUN TIKTOK (AKTIF)',
      }),
      badge: pick({
        id: 'Live Ready & Aktif',
        en: 'Live Ready & Active',
        zh: '已开通直播 & 活跃',
        ms: 'Sedia Siaran Langsung & Aktif',
      }),
    },
  ];

  // Group products by subCategory
  const groupedProducts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return subCategoryGroups.map((group) => {
      const groupItems = produkAkunList.filter((p) => {
        const matchesSubCat = p.subCategory === group.id;
        if (!matchesSubCat) return false;

        // Filter tabs
        if (activeFilter === 'STREAMING') {
          if (!['NETFLIX', 'CAPCUT', 'SPOTIFY', 'WETV'].includes(group.id)) return false;
        } else if (activeFilter === 'SOSMED') {
          if (!['AKUN INSTAGRAM (AKTIF)', 'AKUN TIKTOK (AKTIF)'].includes(group.id)) return false;
        }

        // Search query
        if (q) {
          const matchName = p.name.toLowerCase().includes(q);
          const matchSub = (p.subCategory || '').toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          return matchName || matchSub || matchDesc;
        }

        return true;
      });

      return {
        ...group,
        items: groupItems,
      };
    }).filter((group) => group.items.length > 0);
  }, [produkAkunList, activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F6F3EC] paper-bg text-neutral-900 py-8 sm:py-12 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#dfd9cd_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none opacity-60" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Title Section (Red & White Theme) */}
        <div className="mb-8 sm:mb-10 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white border-2 border-[#090D16] text-[#DC2626] text-xs font-black tracking-wider uppercase mb-3 font-space shadow-[2px_2px_0px_#090D16]">
            <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>
              {pick({
                id: 'Katalog Resmi Produk Akun',
                en: 'Official Accounts Catalog',
                zh: '官方正版账号目录',
                ms: 'Katalog Rasmi Produk Akaun',
              })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#090D16] uppercase font-display">
            {t('produk_akun.title')}
          </h1>

          <p className="text-neutral-700 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed font-medium">
            {t('produk_akun.subtitle')}
          </p>

          {/* Quick Trust Badges */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 text-xs font-black text-[#090D16] font-space">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
              <CheckCircle2 className="w-4 h-4 text-[#DC2626]" />
              <span>
                {pick({
                  id: '100% Private & Legal',
                  en: '100% Private & Legal',
                  zh: '100% 正版独享',
                  ms: '100% Peribadi & Sah',
                })}
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{t('footer.warranty_badge')}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>
                {pick({
                  id: 'Pengiriman Instan 1-3 Menit',
                  en: 'Instant Delivery 1-3 Mins',
                  zh: '1-3分钟极速自动发货',
                  ms: 'Penghantaran Segera 1-3 Minit',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Filter Pills & Search Bar (Neobrutalism Container) */}
        <div className="bg-white rounded-2xl p-4 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar font-space">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border-2 ${
                activeFilter === 'ALL'
                  ? 'bg-[#DC2626] text-white border-[#090D16] shadow-[2px_2px_0px_#090D16]'
                  : 'bg-white text-[#090D16] border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t('produk_akun.all')}
            </button>

            <button
              onClick={() => setActiveFilter('STREAMING')}
              className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border-2 ${
                activeFilter === 'STREAMING'
                  ? 'bg-[#DC2626] text-white border-[#090D16] shadow-[2px_2px_0px_#090D16]'
                  : 'bg-white text-[#090D16] border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t('produk_akun.streaming')}
            </button>

            <button
              onClick={() => setActiveFilter('SOSMED')}
              className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border-2 ${
                activeFilter === 'SOSMED'
                  ? 'bg-[#DC2626] text-white border-[#090D16] shadow-[2px_2px_0px_#090D16]'
                  : 'bg-white text-[#090D16] border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
              }`}
            >
              {t('produk_akun.sosmed')}
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('produk_akun.search_placeholder')}
              className="w-full bg-white border-2 border-[#090D16] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16] transition-all"
            />
          </div>
        </div>

        {/* Grouped Product Sections */}
        {groupedProducts.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-neutral-300 space-y-3 shadow-xs">
            <Search className="w-10 h-10 text-neutral-400 mx-auto" />
            <h3 className="text-base font-bold text-neutral-900">
              {pick({
                id: 'Produk Akun Tidak Ditemukan',
                en: 'No Account Products Found',
                zh: '未找到相关账号商品',
                ms: 'Produk Akaun Tidak Ditemui',
              })}
            </h3>
            <p className="text-xs text-neutral-500">
              {pick({
                id: `Tidak ada produk yang cocok dengan pencarian "${searchQuery}".`,
                en: `No products matched "${searchQuery}".`,
                zh: `没有找到与“${searchQuery}”匹配的商品。`,
                ms: `Tiada produk yang sepadan dengan carian "${searchQuery}".`,
              })}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('ALL');
              }}
              className="px-4 py-2 bg-red-600 text-white text-xs font-black rounded-full hover:bg-red-700 transition-colors cursor-pointer"
            >
              {pick({ id: 'Reset Filter', en: 'Reset Filter', zh: '重置筛选', ms: 'Tetapkan Semula Penapis' })}
            </button>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-12">
            {groupedProducts.map((group) => (
              <section key={group.id} className="space-y-4">
                {/* Neobrutalist Category Header */}
                <div className="flex items-center gap-3 pb-2 border-b-2 border-[#090D16]">
                  <h2 className="text-base sm:text-lg font-black tracking-wider text-[#DC2626] uppercase font-display">
                    {group.title}
                  </h2>
                  {group.badge && (
                    <span className="text-[10px] font-black text-[#090D16] bg-white px-2.5 py-0.5 rounded-md border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] font-space uppercase">
                      {group.badge}
                    </span>
                  )}
                </div>

                {/* Products Grid for this category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((product) => {
                    const isSoldOut = product.priceUsd < 2;
                    const displayPrice =
                      currencyMode === 'IDR'
                        ? formatIdr(convertUsdToIdr(product.priceUsd))
                        : formatUsd(product.priceUsd);

                    const soldOutLabel = {
                      id: 'SOLD OUT',
                      en: 'SOLD OUT',
                      zh: '已售罄',
                      ms: 'HABIS DIJUAL',
                    }[language] || 'SOLD OUT';

                    return (
                      <div
                        key={product.id}
                        id={`produk-akun-card-${product.id}`}
                        onClick={() => onQuickView(product)}
                        className={`rounded-2xl p-5 border-2 flex flex-col justify-between group relative overflow-hidden cursor-pointer select-none transition-all duration-150 ${
                          isSoldOut
                            ? 'bg-[#F2EFE8] border-neutral-400 shadow-[4px_4px_0px_#6b7280] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#6b7280] active:translate-x-1 active:translate-y-1 active:shadow-none'
                            : 'bg-white border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:shadow-[6px_6px_0px_#DC2626] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none'
                        }`}
                      >
                        {/* Sold Out Tag on Top Right */}
                        {isSoldOut && (
                          <div className="absolute top-0 right-0 bg-neutral-600 text-white text-[10px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l-2 border-b-2 border-neutral-800">
                            {soldOutLabel}
                          </div>
                        )}

                        {/* Top Area: Title & Brand */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div
                              className="cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                onQuickView(product);
                              }}
                            >
                              <BrandLogo brand={product.brand} size="sm" />
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onQuickView(product);
                              }}
                              className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer ${
                                isSoldOut
                                  ? 'bg-neutral-200 text-neutral-600 border-neutral-400 shadow-[2px_2px_0px_#9ca3af]'
                                  : 'bg-white text-[#090D16] border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626]'
                              }`}
                              title={t('product.view_details')}
                            >
                              <Info className="w-4 h-4 stroke-[2.5]" />
                            </button>
                          </div>

                          <h3
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickView(product);
                            }}
                            className={`text-sm sm:text-[15px] font-black leading-snug cursor-pointer transition-colors uppercase font-display line-clamp-2 ${
                              isSoldOut ? 'text-neutral-600' : 'text-[#090D16] group-hover:text-[#DC2626]'
                            }`}
                          >
                            {localizeProduct(product, language).name}
                          </h3>

                          {/* Price */}
                          <div
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickView(product);
                            }}
                            className="mt-2.5 flex flex-wrap items-baseline gap-x-2 cursor-pointer"
                          >
                            <span
                              className={`text-lg sm:text-xl font-black tracking-tight font-space ${
                                isSoldOut ? 'text-neutral-500' : 'text-[#DC2626]'
                              }`}
                            >
                              {displayPrice}
                            </span>
                            {currencyMode === 'IDR' && (
                              <span className="text-[11px] font-semibold text-neutral-400 font-space">
                                (~{formatUsd(product.priceUsd)})
                              </span>
                            )}
                          </div>

                          {/* Minimal Purchase Alert Box */}
                          {product.minOrderNote && (
                            <div className="mt-3 px-2.5 py-1.5 rounded-lg bg-amber-100 border-2 border-amber-600 text-[11px] font-black text-amber-900 font-space shadow-[2px_2px_0px_#d97706]">
                              {product.minOrderNote}
                            </div>
                          )}
                        </div>

                        {/* Bottom Actions */}
                        <div className="pt-4 mt-3 border-t-2 border-[#090D16] flex items-center gap-2">
                          {isSoldOut ? (
                            <button
                              type="button"
                              disabled
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="w-full py-2.5 rounded-lg bg-neutral-300 text-neutral-600 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 font-space cursor-not-allowed border-2 border-neutral-400"
                            >
                              <span>{soldOutLabel}</span>
                            </button>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onBuyNow(product);
                                }}
                                className="flex-1 py-2.5 rounded-lg bg-[#DC2626] text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#090D16] transition-all duration-150 cursor-pointer font-space"
                              >
                                <ShoppingCart className="w-3.5 h-3.5" />
                                <span>{t('product.buy')}</span>
                              </button>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onAddToCart(product);
                                }}
                                className="p-2.5 rounded-lg bg-white border-2 border-[#090D16] text-[#090D16] shadow-[3px_3px_0px_#090D16] hover:bg-[#090D16] hover:text-white transition-all cursor-pointer flex items-center justify-center"
                                title={t('product.add_cart')}
                              >
                                <ShoppingCart className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
