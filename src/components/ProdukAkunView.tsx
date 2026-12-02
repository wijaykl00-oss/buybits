import React, { useState, useMemo, useDeferredValue } from 'react';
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
import { formatIdr, formatUsd, convertUsdToIdr, formatPriceByLanguage } from '../data/products';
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

export const ProdukAkunView: React.FC<ProdukAkunViewProps> = React.memo(({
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
  const deferredSearchQuery = useDeferredValue(searchQuery);

  // Extract Entertainment, Cloud, Creative, and Produk Akun items
  const produkAkunList = useMemo(() => {
    return products.filter((p) => {
      const cat = (p.category || '').toLowerCase();
      return cat === 'entertainment' || cat === 'cloud' || cat === 'creative' || cat === 'produk akun';
    });
  }, [products]);

  // Subcategories matching PStore entertainment, cloud & creative catalog
  const subCategoryGroups: SubCategoryGroup[] = [
    { id: 'NETFLIX', title: 'NETFLIX PREMIUM 4K', badge: 'Streaming 4K' },
    { id: 'SPOTIFY', title: 'SPOTIFY PREMIUM', badge: 'Music Premium' },
    { id: 'GOOGLE', title: 'YOUTUBE PREMIUM', badge: 'No Ads & Music' },
    { id: 'CAPCUT', title: 'CAPCUT PRO', badge: 'Video Editor' },
    { id: 'AMAZON', title: 'PRIME VIDEO', badge: 'Movies & Series' },
    { id: 'VIU', title: 'VIU PREMIUM', badge: 'Asian Drama VIP' },
    { id: 'APPLE', title: 'APPLE ICLOUD 1TB', badge: 'Cloud Storage' },
    { id: 'ALIGHT', title: 'ALIGHT MOTION PRO', badge: 'Motion Graphics' },
  ];

  // Group products by subCategory
  const groupedProducts = useMemo(() => {
    const q = deferredSearchQuery.toLowerCase().trim();

    return subCategoryGroups.map((group) => {
      const groupItems = produkAkunList.filter((p) => {
        const pKey = `${p.id} ${p.name} ${p.subCategory || ''} ${p.brand || ''} ${p.vendor || ''}`.toUpperCase();
        const matchesSubCat = pKey.includes(group.id) || (group.id === 'GOOGLE' && pKey.includes('YOUTUBE'));
        if (!matchesSubCat) return false;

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
  }, [produkAkunList, deferredSearchQuery]);

  return (
    <div className="min-h-screen bg-[#09090D] dark-chakra-bg text-[#FFFFFF] py-8 sm:py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Title Section */}
        <div className="mb-8 sm:mb-10 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17171D] border border-[rgba(255,122,0,0.35)] text-[#FF9D24] text-xs font-black tracking-wider uppercase mb-3 font-space">
            <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
            <span>
              {pick({
                id: 'Katalog Resmi Produk Akun',
                en: 'Official Accounts Catalog',
                zh: '官方正版账号目录',
                ms: 'Katalog Rasmi Produk Akaun',
              })}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#FFFFFF] uppercase font-display">
            {t('produk_akun.title')}
          </h1>

          <p className="text-[#A1A1AA] text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed font-medium">
            {t('produk_akun.subtitle')}
          </p>

          {/* Quick Trust Badges */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-4 text-xs font-black text-[#FFFFFF] font-space">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#17171D] border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                {pick({
                  id: '100% Private & Legal',
                  en: '100% Private & Legal',
                  zh: '100% 正版独享',
                  ms: '100% Peribadi & Sah',
                })}
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#17171D] border border-white/10">
              <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
              <span>{t('footer.warranty_badge')}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#17171D] border border-white/10">
              <Zap className="w-4 h-4 text-[#FF9D24] fill-[#FF9D24]" />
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

        {/* Filter Pills & Search Bar */}
        <div className="bg-[#17171D] rounded-2xl p-4 border border-[rgba(255,122,0,0.22)] shadow-[0_8px_24px_rgba(0,0,0,0.45)] mb-10 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar font-space">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border ${
                activeFilter === 'ALL'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24] shadow-[0_0_16px_rgba(255,122,0,0.35)]'
                  : 'bg-[#111116] text-[#A1A1AA] border-white/10 hover:text-white'
              }`}
            >
              {t('produk_akun.all')}
            </button>

            <button
              onClick={() => setActiveFilter('STREAMING')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border ${
                activeFilter === 'STREAMING'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24] shadow-[0_0_16px_rgba(255,122,0,0.35)]'
                  : 'bg-[#111116] text-[#A1A1AA] border-white/10 hover:text-white'
              }`}
            >
              {t('produk_akun.streaming')}
            </button>

            <button
              onClick={() => setActiveFilter('SOSMED')}
              className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border ${
                activeFilter === 'SOSMED'
                  ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24] shadow-[0_0_16px_rgba(255,122,0,0.35)]'
                  : 'bg-[#111116] text-[#A1A1AA] border-white/10 hover:text-white'
              }`}
            >
              {t('produk_akun.sosmed')}
            </button>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('produk_akun.search_placeholder')}
              className="w-full bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl pl-9 pr-3.5 py-2 text-xs text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/70 focus:outline-hidden transition-colors"
            />
          </div>
        </div>

        {/* Grouped Product Sections */}
        {groupedProducts.length === 0 ? (
          <div className="bg-[#17171D] rounded-2xl p-12 text-center border border-[rgba(255,122,0,0.20)] space-y-3">
            <Search className="w-10 h-10 text-[#FF7A00] mx-auto" />
            <h3 className="text-base font-bold text-[#FFFFFF]">
              {pick({
                id: 'Produk Akun Tidak Ditemukan',
                en: 'No Account Products Found',
                zh: '未找到相关账号商品',
                ms: 'Produk Akaun Tidak Ditemui',
              })}
            </h3>
            <p className="text-xs text-[#A1A1AA]">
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
              className="chakra-btn-primary px-4 py-2 text-xs font-black rounded-full cursor-pointer"
            >
              {pick({ id: 'Reset Filter', en: 'Reset Filter', zh: '重置筛选', ms: 'Tetapkan Semula Penapis' })}
            </button>
          </div>
        ) : (
          <div className="space-y-10 sm:space-y-12">
            {groupedProducts.map((group) => (
              <section key={group.id} className="space-y-4">
                {/* Category Header */}
                <div className="flex items-center gap-3 pb-2 border-b border-[rgba(255,122,0,0.25)]">
                  <h2 className="text-base sm:text-lg font-black tracking-wider text-[#FF9D24] uppercase font-display">
                    {group.title}
                  </h2>
                  {group.badge && (
                    <span className="text-[10px] font-black text-[#FFFFFF] bg-[#17171D] px-2.5 py-0.5 rounded-full border border-[rgba(255,122,0,0.3)] font-space uppercase">
                      {group.badge}
                    </span>
                  )}
                </div>

                {/* Products Grid for this category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.items.map((product) => {
                    const isSoldOut = product.priceUsd < 2;
                    const baseIdr = product.priceIdr || convertUsdToIdr(product.priceUsd);
                    const displayPrice = formatPriceByLanguage(baseIdr, language);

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
                        className={`rounded-2xl p-5 border flex flex-col justify-between group relative overflow-hidden cursor-pointer select-none transition-all duration-200 ${
                          isSoldOut
                            ? 'bg-[#131318] border-white/10 opacity-75'
                            : 'bg-[#17171D] border-[rgba(255,122,0,0.20)] hover:border-[#FF7A00] hover:scale-[1.015] hover:shadow-[0_0_24px_rgba(255,122,0,0.22)]'
                        }`}
                      >
                        {/* Sold Out Tag on Top Right */}
                        {isSoldOut && (
                          <div className="absolute top-0 right-0 bg-[#111116] text-[#A1A1AA] text-[10px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l border-b border-white/10">
                            {soldOutLabel}
                          </div>
                        )}

                        {/* Top Area: Title & Brand */}
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div
                              className="cursor-pointer p-0.5 rounded-lg bg-[#111116] border border-white/10"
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
                              className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                                isSoldOut
                                  ? 'bg-[#111116] text-neutral-500 border-white/10'
                                  : 'bg-[#111116] text-[#FF9D24] border-[rgba(255,122,0,0.3)] hover:bg-[#FF7A00] hover:text-[#09090D]'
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
                              isSoldOut ? 'text-[#A1A1AA]' : 'text-[#FFFFFF] group-hover:text-[#FF9D24]'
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
                                isSoldOut ? 'text-[#A1A1AA]' : 'text-[#FFFFFF]'
                              }`}
                            >
                              {displayPrice}
                            </span>
                            {language === 'id' ? (
                              <span className="text-[11px] font-semibold text-[#A1A1AA] font-space">
                                (~{formatPriceByLanguage(baseIdr, 'en')})
                              </span>
                            ) : (
                              <span className="text-[11px] font-semibold text-[#A1A1AA] font-space">
                                (~{formatIdr(baseIdr)})
                              </span>
                            )}
                          </div>

                          {/* Minimal Purchase Alert Box */}
                          {product.minOrderNote && (
                            <div className="mt-3 px-2.5 py-1.5 rounded-lg bg-[#FF7A00]/15 border border-[#FF7A00]/35 text-[11px] font-black text-[#FF9D24] font-space">
                              {product.minOrderNote}
                            </div>
                          )}
                        </div>

                        {/* Bottom Actions */}
                        <div className="pt-4 mt-3 border-t border-white/10 flex items-center gap-2">
                          {isSoldOut ? (
                            <button
                              type="button"
                              disabled
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="w-full py-2.5 rounded-xl bg-[#111116] text-neutral-500 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 font-space cursor-not-allowed border border-white/10"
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
                                className="chakra-btn-primary flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer font-space"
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
                                className="chakra-btn-secondary p-2.5 rounded-xl text-[#FF9D24] cursor-pointer flex items-center justify-center"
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
});
