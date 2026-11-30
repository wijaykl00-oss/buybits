import React, { useState, useEffect, useMemo } from 'react';
import { Clock, Flame } from 'lucide-react';
import { Product } from '../types';
import { FlashSaleProductCard } from './FlashSaleProductCard';
import { getFlashSaleRotation } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { translateCategoryLabel } from '../i18n/productTranslations';

interface FlashSaleSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAllFlashSale?: () => void;
  currencyMode: 'USD' | 'IDR';
  /**
   * compactMode=true  → homepage: hanya tampilkan max 6 produk berdasarkan rotasi 6 jam
   * compactMode=false → menu Flash Sale: tampilkan seluruh produk tanpa batasan
   */
  compactMode?: boolean;
}

type FlashSaleCategory = 'Semua' | 'ChatGPT' | 'Claude' | 'Gemini' | 'Cursor' | 'Higgsfield' | 'Kiro';

export const FlashSaleSection: React.FC<FlashSaleSectionProps> = ({
  products,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode,
  compactMode = false,
}) => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<FlashSaleCategory>('Semua');

  // ---- Rotation state (homepage only) ----
  const [rotationInfo, setRotationInfo] = useState(() => getFlashSaleRotation(products));
  const [timeLeft, setTimeLeft] = useState(rotationInfo.secondsRemaining);

  // Recalculate rotation every second (cost-free: pure math, no network)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Rotation boundary: recalculate which 6 products to show
          const fresh = getFlashSaleRotation(products);
          setRotationInfo(fresh);
          return fresh.secondsRemaining;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [products]);

  // Resync when products list changes (e.g., stock changes)
  useEffect(() => {
    const fresh = getFlashSaleRotation(products);
    setRotationInfo(fresh);
    setTimeLeft(fresh.secondsRemaining);
  }, [products]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  const format2 = (n: number) => n.toString().padStart(2, '0');

  const categories: FlashSaleCategory[] = [
    'Semua', 'ChatGPT', 'Claude', 'Gemini', 'Cursor', 'Higgsfield', 'Kiro',
  ];

  const matchesCategory = (p: Product, cat: FlashSaleCategory): boolean => {
    if (cat === 'Semua') return true;
    const brand = (p.brand || '').toLowerCase();
    const name = (p.name || '').toLowerCase();
    const category = (p.category || '').toLowerCase();
    switch (cat) {
      case 'ChatGPT': return brand === 'chatgpt' || name.includes('chatgpt') || category.includes('chatgpt');
      case 'Claude':  return brand === 'claude'  || name.includes('claude')  || category.includes('claude');
      case 'Gemini':  return brand === 'google'  || name.includes('gemini')  || category.includes('gemini');
      case 'Cursor':  return brand === 'cursor'  || name.includes('cursor')  || category.includes('cursor');
      case 'Higgsfield': return brand === 'higgsfield' || name.includes('higgsfield') || category.includes('higgsfield');
      case 'Kiro':    return brand === 'kiro'    || name.includes('kiro')    || category.includes('kiro');
      default: return true;
    }
  };

  /**
   * displayList logic:
   * - Homepage (compactMode=true): gunakan max 6 produk dari rotasi, lalu filter kategori
   * - Menu Flash Sale (compactMode=false): tampilkan SELURUH produk, lalu filter kategori
   */
  const displayList = useMemo(() => {
    const sourceList = compactMode ? rotationInfo.displayedProducts : products;
    if (selectedCategory === 'Semua') return sourceList;
    return sourceList.filter((p) => matchesCategory(p, selectedCategory));
  }, [compactMode, rotationInfo.displayedProducts, products, selectedCategory]);

  return (
    <section id="flash-sale-section" className="py-8 sm:py-12 bg-[#18191C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ======================================================= */}
        {/* MEGA FLASH SALE BANNER (NEO-BRUTALISM)                   */}
        {/* ======================================================= */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-r from-[#D91B2B] via-[#E52332] to-[#B91C1C] p-6 sm:p-9 border-[3px] border-black shadow-[6px_6px_0px_#000000] overflow-hidden mb-8">
          {/* Ambient glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left: Badge + Heading */}
            <div className="space-y-4 max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0A0D14] text-amber-300 text-[11px] sm:text-xs font-black tracking-wider uppercase font-space border-2 border-black shadow-[2px_2px_0px_#000000]">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>
                  {compactMode
                    ? (language === 'zh' ? '每 6 小时轮换 • 全场直降 80%'
                      : language === 'en' ? '6-HOUR ROTATION • FLAT 80% OFF'
                      : language === 'ms' ? 'PUTARAN SETIAP 6 JAM • DISKAUN RATA 80%'
                      : 'ROTASI 6 JAM SEKALI • DISKON FLAT 80%')
                    : (language === 'zh' ? '全部产品 • 全场直降 80%'
                      : language === 'en' ? 'ALL PRODUCTS • FLAT 80% OFF'
                      : language === 'ms' ? 'SEMUA PRODUK • DISKAUN RATA 80%'
                      : 'SEMUA PRODUK • DISKON FLAT 80%')
                  }
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display leading-tight drop-shadow-sm">
                {t('flash.title')}
              </h2>

              {/* Subtitle info */}
              {!compactMode && (
                <p className="text-sm font-bold text-white/80">
                  {language === 'zh' ? `共 ${products.length} 款产品`
                    : language === 'en' ? `${products.length} products available`
                    : language === 'ms' ? `${products.length} produk tersedia`
                    : `${products.length} produk tersedia`}
                </p>
              )}
            </div>

            {/* Right: Countdown Timer (hanya tampil di homepage compactMode) */}
            {compactMode && (
              <div className="bg-[#0B0D13] rounded-[22px] p-4 sm:p-5 border-[2.5px] border-black self-start lg:self-center shadow-[4px_4px_0px_#000000] font-space min-w-[260px] sm:min-w-[280px]">
                <div className="flex items-center gap-1.5 text-xs font-black text-amber-300 uppercase tracking-wide mb-3">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>
                    {language === 'zh' ? '下次轮换倒计时：'
                      : language === 'en' ? 'Next Rotation In:'
                      : language === 'ms' ? 'Putaran Seterusnya Dalam:'
                      : 'Rotasi Berikutnya Dalam:'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-1.5">
                  {/* Hours */}
                  <div className="flex flex-col items-center flex-1">
                    <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                      {format2(hours)}
                    </span>
                    <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.hours')}</span>
                  </div>
                  <span className="text-xl font-black text-white/60 -mt-4">:</span>
                  {/* Minutes */}
                  <div className="flex flex-col items-center flex-1">
                    <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                      {format2(minutes)}
                    </span>
                    <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.minutes')}</span>
                  </div>
                  <span className="text-xl font-black text-white/60 -mt-4">:</span>
                  {/* Seconds */}
                  <div className="flex flex-col items-center flex-1">
                    <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                      {format2(seconds)}
                    </span>
                    <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.seconds')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ======================================================= */}
        {/* CATEGORY FILTER BAR                                      */}
        {/* ======================================================= */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-6 no-scrollbar font-space">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border-[2.5px] border-black ${
                  isSelected
                    ? 'bg-[#E52332] text-white shadow-[3px_3px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                    : 'bg-[#18191C] text-neutral-200 shadow-[3px_3px_0px_#000000] hover:bg-[#252830] hover:text-white hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                }`}
              >
                {translateCategoryLabel(cat, language)}
              </button>
            );
          })}
        </div>

        {/* ======================================================= */}
        {/* PRODUCT CARDS GRID                                       */}
        {/* ======================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayList.map((product) => (
            <FlashSaleProductCard
              key={`flash-card-${product.id}`}
              product={product}
              onQuickView={onQuickView}
              onBuyNow={onBuyNow}
              onAddToCart={onAddToCart}
              currencyMode={currencyMode}
            />
          ))}
        </div>

        {/* Empty State */}
        {displayList.length === 0 && (
          <div className="bg-[#222428] rounded-2xl p-8 text-center mt-8 border border-neutral-700">
            <p className="text-sm font-bold text-neutral-300 uppercase font-space">
              {t('flash.empty', { category: translateCategoryLabel(selectedCategory, language) })}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua')}
              className="mt-3 px-4 py-2 bg-[#E52332] text-white text-xs font-black rounded-full uppercase cursor-pointer"
            >
              {t('home.view_all_products')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
