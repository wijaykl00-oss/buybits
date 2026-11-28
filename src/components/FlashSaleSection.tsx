import React, { useState, useEffect } from 'react';
import { Zap, Clock, Sparkles, Flame, ChevronRight } from 'lucide-react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { getFlashSaleCycleInfo } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

interface FlashSaleSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAllFlashSale?: () => void;
  currencyMode: 'USD' | 'IDR';
  compactMode?: boolean;
}

export const FlashSaleSection: React.FC<FlashSaleSectionProps> = ({
  products,
  onQuickView,
  onBuyNow,
  onAddToCart,
  onViewAllFlashSale,
  currencyMode,
  compactMode = false,
}) => {
  const { language, t } = useLanguage();
  const [cycleInfo, setCycleInfo] = useState(getFlashSaleCycleInfo());
  const [timeLeft, setTimeLeft] = useState(cycleInfo.secondsRemaining);
  const [selectedBatchTab, setSelectedBatchTab] = useState<1 | 2>(cycleInfo.currentBatch);

  // Update countdown timer every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const fresh = getFlashSaleCycleInfo();
          setCycleInfo(fresh);
          setSelectedBatchTab(fresh.currentBatch);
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

  // Filter products for the selected batch tab
  const batch1Products = products.filter((p) => p.inFlashSaleBatch === 1).slice(0, 26);
  const batch2Products = products.filter((p) => p.inFlashSaleBatch === 2).slice(0, 26);

  const displayedProducts =
    selectedBatchTab === 1 ? batch1Products : batch2Products;

  const isLiveBatch = selectedBatchTab === cycleInfo.currentBatch;

  return (
    <section id="flash-sale-section" className="py-8 sm:py-12 bg-[#222222] border-y border-neutral-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Flash Sale Banner Header */}
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 rounded-3xl p-4 sm:p-8 text-white shadow-xl mb-6 sm:mb-8 relative overflow-hidden">
          {/* Background Decorative Glow */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-1.5 sm:space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-0.5 sm:px-3.5 sm:py-1 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-yellow-300 text-[11px] sm:text-xs font-black uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400 animate-bounce" />
                <span>{t('flash.badge')}</span>
              </div>
              <h2 className="text-xl xs:text-2xl sm:text-4xl font-black tracking-tight uppercase leading-tight sm:leading-none">
                {t('flash.title')}
              </h2>
            </div>

            {/* Countdown Box */}
            <div className="bg-black/50 backdrop-blur-md rounded-2xl p-3 sm:p-5 border border-white/20 flex flex-col items-center flex-shrink-0 w-full lg:w-auto shadow-lg">
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-yellow-300 mb-1.5 sm:mb-2 uppercase tracking-wider font-space">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 animate-spin" />
                <span>{t('flash.time_remaining')}</span>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <div className="flex flex-col items-center">
                  <span className="bg-neutral-950 text-yellow-300 font-mono text-xl sm:text-3xl font-black px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl border border-white/20 shadow-inner">
                    {format2Digit(hours)}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-neutral-300 uppercase mt-0.5 sm:mt-1">
                    {t('flash.hours')}
                  </span>
                </div>
                <span className="text-xl sm:text-2xl font-black text-white/60 -mt-2 sm:-mt-3">:</span>
                <div className="flex flex-col items-center">
                  <span className="bg-neutral-950 text-yellow-300 font-mono text-xl sm:text-3xl font-black px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl border border-white/20 shadow-inner">
                    {format2Digit(minutes)}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-neutral-300 uppercase mt-0.5 sm:mt-1">
                    {t('flash.minutes')}
                  </span>
                </div>
                <span className="text-xl sm:text-2xl font-black text-white/60 -mt-2 sm:-mt-3">:</span>
                <div className="flex flex-col items-center">
                  <span className="bg-neutral-950 text-yellow-300 font-mono text-xl sm:text-3xl font-black px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl border border-white/20 shadow-inner">
                    {format2Digit(seconds)}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold text-neutral-300 uppercase mt-0.5 sm:mt-1">
                    {t('flash.seconds')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Batch Selector Tabs */}
          <div className="mt-4 sm:mt-6 pt-3.5 sm:pt-5 border-t border-white/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2 sm:gap-2.5 w-full sm:w-auto">
              <button
                onClick={() => setSelectedBatchTab(1)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between xs:justify-start gap-2 cursor-pointer font-space ${
                  selectedBatchTab === 1
                    ? 'bg-white text-neutral-900 shadow-md ring-2 ring-white/40'
                    : 'bg-black/35 hover:bg-black/50 text-white border border-white/10'
                }`}
              >
                <span>{t('flash.batch1_title')}</span>
                {cycleInfo.currentBatch === 1 ? (
                  <span className="flex items-center gap-1 text-[9px] sm:text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    {t('flash.active_now')}
                  </span>
                ) : (
                  <span className="text-[9px] sm:text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-0.5 rounded-full">
                    {t('flash.upcoming')}
                  </span>
                )}
              </button>

              <button
                onClick={() => setSelectedBatchTab(2)}
                className={`px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-between xs:justify-start gap-2 cursor-pointer font-space ${
                  selectedBatchTab === 2
                    ? 'bg-white text-neutral-900 shadow-md ring-2 ring-white/40'
                    : 'bg-black/35 hover:bg-black/50 text-white border border-white/10'
                }`}
              >
                <span>{t('flash.batch2_title')}</span>
                {cycleInfo.currentBatch === 2 ? (
                  <span className="flex items-center gap-1 text-[9px] sm:text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    {t('flash.active_now')}
                  </span>
                ) : (
                  <span className="text-[9px] sm:text-[10px] bg-neutral-800 text-neutral-300 font-bold px-2 py-0.5 rounded-full">
                    {t('flash.upcoming')}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(compactMode ? displayedProducts.slice(0, 8) : displayedProducts).map(
            (product) => (
              <ProductCard
                key={`flash-${product.id}`}
                product={product}
                isFlashSaleActive={isLiveBatch}
                onQuickView={onQuickView}
                onBuyNow={onBuyNow}
                onAddToCart={onAddToCart}
                currencyMode={currencyMode}
              />
            )
          )}
        </div>

        {compactMode && onViewAllFlashSale && (
          <div className="mt-8 text-center">
            <button
              onClick={onViewAllFlashSale}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-sm shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              <span>
                {{
                  id: 'Lihat Semua 56 Produk Flash Sale (Batch 1 & 2)',
                  en: 'View All 56 Flash Sale Products (Batch 1 & 2)',
                  zh: '查看全部 56 款闪购商品 (第1批与第2批)',
                  ms: 'Lihat Semua 56 Produk Jualan Kilat (Kumpulan 1 & 2)',
                }[language]}
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
