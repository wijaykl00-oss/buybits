import React, { useState, useEffect } from 'react';
import { Clock, Flame, ArrowUpRight, Zap } from 'lucide-react';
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
  const [selectedBatchTab, setSelectedBatchTab] = useState<1 | 2>(1);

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

  // Exact 6 verified flash sale items in Batch 1
  const batch1Products = products.filter((p) => p.inFlashSaleBatch === 1);
  const batch2Products = products.filter((p) => p.inFlashSaleBatch === 2);

  const displayedProducts = selectedBatchTab === 1
    ? (batch1Products.length ? batch1Products : products.slice(0, 6))
    : (batch2Products.length ? batch2Products : products.slice(6, 12));

  return (
    <section id="flash-sale-section" className="py-8 sm:py-12 bg-[#0A0304] border-y-2 border-[#7F1D1D]/50 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark Red & Black Flash Sale Banner Container */}
        <div className="bg-[#120406] rounded-3xl p-5 sm:p-8 text-white border-2 border-[#7F1D1D] shadow-[6px_6px_0px_#450A0A]">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-[#7F1D1D]/40">
            {/* Left: Badge, Title & Subtitle */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DC2626] text-white text-[11px] font-black uppercase tracking-wider font-space border-2 border-[#7F1D1D] shadow-[2px_2px_0px_#7F1D1D]">
                <Flame className="w-3.5 h-3.5 fill-white text-white animate-pulse" />
                <span>FLASH SALE</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black tracking-tight uppercase font-display text-white mt-2">
                PRODUK FLASH SALE HARI INI
              </h2>
              <p className="text-xs font-bold text-[#F87171] font-space mt-1">
                20 Produk Diskon | 90% Diskon Tertinggi
              </p>
            </div>

            {/* Right: Countdown Timer & View All Link */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto justify-between lg:justify-end">
              {/* Countdown Digits in Deep Maroon & Red Accent */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-300 font-space mr-1">
                  <Clock className="w-4 h-4 text-[#EF4444]" />
                  <span>Berakhir dalam</span>
                </div>

                <div className="flex items-center gap-1.5 font-space">
                  <div className="flex flex-col items-center">
                    <span className="bg-[#24070A] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-[#7F1D1D] min-w-[36px] text-center shadow-[1px_1px_0px_#450A0A]">
                      {format2Digit(hours)}
                    </span>
                    <span className="text-[8px] font-bold text-red-300 uppercase mt-0.5">JAM</span>
                  </div>
                  <span className="text-lg font-black text-red-400 -mt-3">:</span>
                  <div className="flex flex-col items-center">
                    <span className="bg-[#24070A] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-[#7F1D1D] min-w-[36px] text-center shadow-[1px_1px_0px_#450A0A]">
                      {format2Digit(minutes)}
                    </span>
                    <span className="text-[8px] font-bold text-red-300 uppercase mt-0.5">MENIT</span>
                  </div>
                  <span className="text-lg font-black text-red-400 -mt-3">:</span>
                  <div className="flex flex-col items-center">
                    <span className="bg-[#24070A] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-[#7F1D1D] min-w-[36px] text-center shadow-[1px_1px_0px_#450A0A]">
                      {format2Digit(seconds)}
                    </span>
                    <span className="text-[8px] font-bold text-red-300 uppercase mt-0.5">DETIK</span>
                  </div>
                </div>
              </div>

              {/* View All Products Link */}
              {onViewAllFlashSale && (
                <button
                  type="button"
                  onClick={onViewAllFlashSale}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#EF4444] hover:text-white underline underline-offset-4 transition-colors font-space cursor-pointer"
                >
                  <span>Lihat semua produk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Batch Selector (Tabs 1 & 2 in Red & Dark Red) */}
          <div className="flex items-center gap-2 mt-4 pt-2">
            <button
              type="button"
              onClick={() => setSelectedBatchTab(1)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider font-space transition-all cursor-pointer border-2 ${
                selectedBatchTab === 1
                  ? 'bg-[#DC2626] text-white border-[#7F1D1D] shadow-[2px_2px_0px_#7F1D1D]'
                  : 'bg-[#180507] text-neutral-300 border-[#7F1D1D]/60 hover:text-white'
              }`}
            >
              Batch 1 (Aktif)
            </button>
            <button
              type="button"
              onClick={() => setSelectedBatchTab(2)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider font-space transition-all cursor-pointer border-2 ${
                selectedBatchTab === 2
                  ? 'bg-[#DC2626] text-white border-[#7F1D1D] shadow-[2px_2px_0px_#7F1D1D]'
                  : 'bg-[#180507] text-neutral-300 border-[#7F1D1D]/60 hover:text-white'
              }`}
            >
              Batch 2 (Segera)
            </button>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
            {displayedProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={`flash-${product.id}`}
                product={product}
                isFlashSaleActive={true}
                onQuickView={onQuickView}
                onBuyNow={onBuyNow}
                onAddToCart={onAddToCart}
                currencyMode={currencyMode}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
