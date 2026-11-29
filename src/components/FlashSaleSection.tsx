import React, { useState, useEffect, useMemo } from 'react';
import { Clock, ArrowUpRight, ShoppingCart, Zap, Flame } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { FlashSaleProductCard } from './FlashSaleProductCard';
import { getFlashSaleCycleInfo } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { formatPriceByLanguage } from '../services/currencyService';
import { translateCategoryLabel } from '../i18n/productTranslations';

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
  const { language, t } = useLanguage();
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
        {/* 1. TOP MEGA FLASH SALE BANNER (NEO-BRUTALISM EDITION)          */}
        {/* ============================================================== */}
        <div className="relative rounded-[28px] sm:rounded-[36px] bg-gradient-to-r from-[#D91B2B] via-[#E52332] to-[#B91C1C] p-6 sm:p-9 border-[3px] border-black shadow-[6px_6px_0px_#000000] overflow-hidden mb-8">
          {/* Decorative ambient subtle glow */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left Content: Badge, Heading, Batch Pills */}
            <div className="space-y-4 max-w-2xl">
              {/* Flame Badge with Neo-Brutalist Border & Shadow */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#0A0D14] text-amber-300 text-[11px] sm:text-xs font-black tracking-wider uppercase font-space border-2 border-black shadow-[2px_2px_0px_#000000]">
                <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{t('flash.badge')}</span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display leading-tight drop-shadow-sm">
                {t('flash.title')}
              </h2>

              {/* Batch Selector Pills (Neo-Brutalism) */}
              <div className="flex flex-wrap items-center gap-3 pt-2 font-space">
                {/* Batch 1 Button */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(1);
                    setSelectedCategory('Semua');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase transition-all duration-150 flex items-center gap-2 cursor-pointer border-[2.5px] border-black shadow-[3px_3px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                    selectedBatch === 1 && selectedCategory === 'Semua'
                      ? 'bg-white text-black'
                      : 'bg-[#0B0D13] hover:bg-black text-white/90'
                  }`}
                >
                  <span>{t('flash.batch1', { count: products.filter(p => p.inFlashSaleBatch === 1).length || 6 })}</span>
                  <span className="bg-neutral-800 text-white text-[9px] font-black px-2 py-0.5 rounded-full uppercase border border-black">
                    {t('flash.next')}
                  </span>
                </button>

                {/* Batch 2 Button (LIVE) */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBatch(2);
                    setSelectedCategory('Semua');
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-black uppercase transition-all duration-150 flex items-center gap-2 cursor-pointer border-[2.5px] border-black shadow-[3px_3px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
                    selectedBatch === 2 && selectedCategory === 'Semua'
                      ? 'bg-white text-black'
                      : 'bg-[#0B0D13] hover:bg-black text-white/90'
                  }`}
                >
                  <span>{t('flash.batch2', { count: products.filter(p => p.inFlashSaleBatch === 2).length || 14 })}</span>
                  <span className="flex items-center gap-1 text-[9px] font-black text-black bg-emerald-400 px-2 py-0.5 rounded-full uppercase border border-black font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                    {t('flash.live')}
                  </span>
                </button>
              </div>
            </div>

            {/* Right Content: Countdown Card (Neo-Brutalism) */}
            <div className="bg-[#0B0D13] rounded-[22px] p-4 sm:p-5 border-[2.5px] border-black self-start lg:self-center shadow-[4px_4px_0px_#000000] font-space min-w-[260px] sm:min-w-[280px]">
              {/* Header Label with Clock Icon */}
              <div className="flex items-center gap-1.5 text-xs font-black text-amber-300 uppercase tracking-wide mb-3">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>{t('flash.time_remaining')}</span>
              </div>

              {/* Digits Display */}
              <div className="flex items-center justify-between gap-1.5">
                {/* Hours */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                    {format2Digit(hours)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.hours')}</span>
                </div>

                <span className="text-xl font-black text-white/60 -mt-4">:</span>

                {/* Minutes */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                    {format2Digit(minutes)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.minutes')}</span>
                </div>

                <span className="text-xl font-black text-white/60 -mt-4">:</span>

                {/* Seconds */}
                <div className="flex flex-col items-center flex-1">
                  <span className="w-full bg-black text-amber-300 font-mono text-xl sm:text-2xl font-black py-2 rounded-xl border-[2px] border-neutral-800 text-center shadow-[2px_2px_0px_#000000]">
                    {format2Digit(seconds)}
                  </span>
                  <span className="text-[9px] font-bold text-white/70 uppercase mt-1">{t('flash.seconds')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Category Filter Bar (Neo-Brutalism Pills) */}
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

        {/* ============================================================== */}
        {/* 2. PRODUCT CARDS GRID (100% MATCHING USER SCREENSHOT)          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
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
        {filteredProducts.length === 0 && (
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
