import React, { useState, useEffect, useMemo } from 'react';
import { Clock, ArrowUpRight, ShoppingCart, Zap, Flame } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { getFlashSaleCycleInfo } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { formatPriceByLanguage } from '../services/currencyService';

interface FlashSaleSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAllFlashSale?: () => void;
  currencyMode: 'USD' | 'IDR';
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
  const { language } = useLanguage();
  const [selectedBatch, setSelectedBatch] = useState<1 | 2>(2); // Batch 2 is LIVE in reference
  const [selectedCategory, setSelectedCategory] = useState<FlashSaleCategory>('Semua');
  const [cycleInfo, setCycleInfo] = useState(getFlashSaleCycleInfo());
  const [timeLeft, setTimeLeft] = useState(cycleInfo.secondsRemaining);

  // Real-time ticking countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const fresh = getFlashSaleCycleInfo();
          setCycleInfo(fresh);
          return fresh.secondsRemaining;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  const format2Digit = (num: number) => num.toString().padStart(2, '0');

  // Categories list
  const categories: FlashSaleCategory[] = [
    'Semua',
    'ChatGPT',
    'Claude',
    'Gemini',
    'Cursor',
    'Higgsfield',
    'Kiro',
  ];

  // Category matching helper
  const matchesCategory = (p: Product, cat: FlashSaleCategory): boolean => {
    if (cat === 'Semua') return true;
    const brand = (p.brand || '').toLowerCase();
    const name = (p.name || '').toLowerCase();
    const category = (p.category || '').toLowerCase();

    switch (cat) {
      case 'ChatGPT':
        return brand === 'chatgpt' || name.includes('chatgpt') || category.includes('chatgpt');
      case 'Claude':
        return brand === 'claude' || name.includes('claude') || category.includes('claude');
      case 'Gemini':
        return brand === 'google' || name.includes('gemini') || category.includes('gemini');
      case 'Cursor':
        return brand === 'cursor' || name.includes('cursor') || category.includes('cursor');
      case 'Higgsfield':
        return brand === 'higgsfield' || name.includes('higgsfield') || category.includes('higgsfield');
      case 'Kiro':
        return brand === 'kiro' || name.includes('kiro') || category.includes('kiro');
      default:
        return true;
    }
  };

  // Filter products by active batch & category
  const filteredProducts = useMemo(() => {
    // If user filtered by category, search across all products or batch
    let list = products;
    if (selectedCategory !== 'Semua') {
      list = products.filter((p) => matchesCategory(p, selectedCategory));
    } else {
      // In 'Semua' mode, filter by batch if batch tagged, otherwise show list
      const batchList = products.filter((p) => p.inFlashSaleBatch === selectedBatch);
      list = batchList.length ? batchList : products;
    }
    return list;
  }, [products, selectedBatch, selectedCategory]);

  return (
    <section id="flash-sale-section" className="py-8 sm:py-12 bg-[#18191C] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* 1. TOP MEGA FLASH SALE BANNER (100% MATCHING USER SCREENSHOT) */}
        {/* ============================================================== */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-r from-[#D91B2B] via-[#E52332] to-[#B91C1C] p-6 sm:p-9 shadow-2xl overflow-hidden mb-8">
          {/* Decorative ambient subtle glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left Content: Badge, Heading, Batch Pills */}
            <div className="space-y-4 max-w-2xl">
              {/* Flame Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-black/30 backdrop-blur-xs text-amber-300 text-[11px] sm:text-xs font-black tracking-wider uppercase font-space border border-white/10 shadow-xs">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>ROTASI 12 JAM SEKALI • DISKON FLAT 80%</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display leading-tight drop-shadow-sm">
                MEGA FLASH SALE 80% OFF
              </h2>

              {/* Batch Selector Pills */}
              <div className="flex flex-wrap items-center gap-3 pt-2 font-space">
                {/* Batch 1 Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(1);
                    setSelectedCategory('Semua');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase transition-all duration-150 flex items-center gap-2 cursor-pointer shadow-sm ${
                    selectedBatch === 1 && selectedCategory === 'Semua'
                      ? 'bg-white text-black ring-2 ring-white/50'
                      : 'bg-black/35 hover:bg-black/50 text-white/90 border border-white/15'
                  }`}
                >
                  <span>BATCH 1 ({products.filter(p => p.inFlashSaleBatch === 1).length || 6} PRODUK)</span>
                  <span className="bg-neutral-800 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase">
                    NEXT
                  </span>
                </button>

                {/* Batch 2 Button (LIVE) */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(2);
                    setSelectedCategory('Semua');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase transition-all duration-150 flex items-center gap-2 cursor-pointer shadow-sm ${
                    selectedBatch === 2 && selectedCategory === 'Semua'
                      ? 'bg-white text-black ring-2 ring-white/50'
                      : 'bg-black/35 hover:bg-black/50 text-white/90 border border-white/15'
                  }`}
                >
                  <span>BATCH 2 ({products.filter(p => p.inFlashSaleBatch === 2).length || 14} PRODUK)</span>
                  <span className="flex items-center gap-1 text-[9px] font-black text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE
                  </span>
                </button>
              </div>
            </div>

            {/* Right Content: Countdown Card */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 self-start lg:self-center shadow-lg font-space min-w-[260px] sm:min-w-[280px]">
              {/* Header Label with Clock Icon */}
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-300 uppercase tracking-wide mb-3">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>SISA WAKTU BATCH SAAT INI:</span>
              </div>

              {/* Digits Display */}
              <div className="flex items-center justify-between gap-1.5">
                {/* Hours */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black/70 text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border border-white/10 text-center shadow-inner">
                    {format2Digit(hours)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">JAM</span>
                </div>

                <span className="text-xl font-black text-white/60 -mt-4">:</span>

                {/* Minutes */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black/70 text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border border-white/10 text-center shadow-inner">
                    {format2Digit(minutes)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">MENIT</span>
                </div>

                <span className="text-xl font-black text-white/60 -mt-4">:</span>

                {/* Seconds */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black/70 text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border border-white/10 text-center shadow-inner">
                    {format2Digit(seconds)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">DETIK</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Category Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar font-space">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border ${
                  isSelected
                    ? 'bg-[#E52332] text-white border-[#E52332] shadow-sm'
                    : 'bg-[#222428] text-neutral-300 border-neutral-700 hover:border-neutral-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* ============================================================== */}
        {/* 2. PRODUCT CARDS GRID (100% MATCHING USER SCREENSHOT)          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => {
            const isSoldOut = (product.availableStock ?? 0) <= 0;
            const baseIdr = product.priceIdr || 0;
            const originalIdr = product.originalPriceIdr || baseIdr;

            // Currency formatting
            const displayPromoPrice = currencyMode === 'IDR'
              ? `Rp ${baseIdr.toLocaleString('id-ID')}`
              : formatPriceByLanguage(baseIdr, language);

            const displayNormalPrice = currencyMode === 'IDR'
              ? `Rp ${originalIdr.toLocaleString('id-ID')}`
              : formatPriceByLanguage(originalIdr, language);

            const discountText = product.discountPercent
              ? `-${product.discountPercent}%`
              : originalIdr > baseIdr
                ? `-${Math.round(((originalIdr - baseIdr) / originalIdr) * 100)}%`
                : null;

            const soldCount = product.soldCount || 300;
            const fillWidth = isSoldOut ? 100 : Math.min(100, Math.max(25, Math.round((soldCount / (soldCount + 50)) * 100)));

            return (
              <div
                key={`flash-card-${product.id}`}
                id={`flash-card-${product.id}`}
                onClick={() => onQuickView(product)}
                className="bg-white rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none group border border-neutral-100"
              >
                <div>
                  {/* Top Row: Logo + PROMO Pill on Left | Discount Tag + Red Arrow on Right */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    {/* Left: Brand Logo + PROMO / Feature pill + Duration */}
                    <div className="flex items-center gap-2">
                      <div
                        className="cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                      >
                        <BrandLogo brand={product.brand} size="md" />
                      </div>

                      {product.categoryBadgeText ? (
                        <span className="border border-neutral-800 bg-[#18191B] text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider font-space">
                          {product.categoryBadgeText}
                        </span>
                      ) : (
                        <span className="border border-neutral-300 bg-white text-neutral-800 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space">
                          PROMO
                        </span>
                      )}

                      {product.durationBadge && (
                        <span className="border border-neutral-200 bg-neutral-50 text-neutral-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase font-space">
                          {product.durationBadge}
                        </span>
                      )}
                    </div>

                    {/* Right: Red Discount Pill + Red Circular Arrow Button ↗ */}
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      {discountText && (
                        <span className="bg-[#E52332] text-white text-[11px] font-black px-2.5 py-0.5 rounded-full font-space tracking-tight">
                          {discountText}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        className="w-8 h-8 rounded-full bg-[#E52332] hover:bg-[#d01c2b] text-white flex items-center justify-center transition-transform hover:scale-105 shadow-xs cursor-pointer"
                        title="Lihat Detail Produk"
                      >
                        <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                      </button>
                    </div>
                  </div>

                  {/* Product Title */}
                  <h3
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="text-base sm:text-lg font-black tracking-tight leading-snug uppercase text-neutral-900 font-display line-clamp-1 mt-1 group-hover:text-[#E52332] transition-colors"
                  >
                    {product.name}
                  </h3>

                  {/* Price Row: Bold Red Promo Price & Strikethrough Normal Price */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuickView(product);
                    }}
                    className="flex items-baseline gap-2 mt-2 cursor-pointer"
                  >
                    <span className="text-xl sm:text-2xl font-black text-[#E52332] font-space tracking-tight">
                      {displayPromoPrice}
                    </span>

                    {originalIdr > baseIdr && (
                      <span className="text-xs text-neutral-400 line-through font-space">
                        {displayNormalPrice}
                      </span>
                    )}
                  </div>

                  {/* Sales & Stock Row + Red Progress Bar */}
                  <div className="mt-3 pt-2 font-space">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-neutral-500 font-medium">
                        Terjual: <span className="font-bold text-neutral-900">{soldCount}</span>
                      </span>

                      {isSoldOut ? (
                        <span className="font-bold text-rose-600">Stok Habis</span>
                      ) : (
                        <span className="font-bold text-emerald-600 flex items-center gap-1.5">
                          <span>Ready Stock</span>
                          <span className="text-neutral-400 font-normal">· Sisa {product.availableStock ?? 5}</span>
                        </span>
                      )}
                    </div>

                    {/* Progress Bar Container with Red Bar */}
                    <div className="w-full h-1 bg-neutral-100 rounded-full overflow-hidden mt-1.5">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${isSoldOut ? 'bg-neutral-300' : 'bg-[#E52332]'}`}
                        style={{ width: `${fillWidth}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Action Row: Black "⚡ BELI" Pill Button & Circular Cart Button */}
                <div className="pt-3 mt-4 border-t border-neutral-100 flex items-center gap-2">
                  {isSoldOut ? (
                    <>
                      <button
                        type="button"
                        disabled
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 py-2.5 px-4 rounded-full bg-neutral-200 text-neutral-500 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space"
                      >
                        <span>STOK HABIS</span>
                      </button>

                      <button
                        type="button"
                        disabled
                        onClick={(e) => e.stopPropagation()}
                        className="w-10 h-10 rounded-full border border-neutral-200 bg-neutral-100 text-neutral-400 flex items-center justify-center flex-shrink-0 cursor-not-allowed"
                        title="Stok Habis"
                      >
                        <ShoppingCart className="w-4 h-4 text-neutral-400" />
                      </button>
                    </>
                  ) : (
                    <>
                      {/* Black CTA Pill: ⚡ BELI */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onBuyNow(product);
                        }}
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#18191B] hover:bg-black text-white text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer font-space shadow-sm active:scale-95"
                      >
                        <Zap className="w-3.5 h-3.5 fill-[#E52332] text-[#E52332]" />
                        <span>BELI</span>
                      </button>

                      {/* White Circular Cart Button with Red Icon */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(product);
                        }}
                        className="w-10 h-10 rounded-full border border-neutral-200 hover:border-red-300 bg-white hover:bg-red-50 text-[#E52332] flex items-center justify-center transition-all cursor-pointer flex-shrink-0 shadow-xs active:scale-95"
                        title="Tambah ke Keranjang"
                      >
                        <ShoppingCart className="w-4 h-4 text-[#E52332]" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="bg-[#222428] rounded-2xl p-8 text-center mt-8 border border-neutral-700">
            <p className="text-sm font-bold text-neutral-300 uppercase font-space">
              Tidak ada produk ditemukan untuk kategori {selectedCategory}.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua')}
              className="mt-3 px-4 py-2 bg-[#E52332] text-white text-xs font-black rounded-full uppercase cursor-pointer"
            >
              Lihat Semua Produk
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
