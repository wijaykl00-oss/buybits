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
    <section id="flash-sale-section" className="py-8 sm:py-12 bg-[#F6F3EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* PStore Dark Banner Container */}
        <div className="bg-[#18191b] rounded-3xl p-5 sm:p-8 text-white border-2 border-[#090D16] shadow-[6px_6px_0px_#090D16]">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            {/* Left: Badge, Title & Subtitle */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ccff00] text-black text-[11px] font-black uppercase tracking-wider font-space">
                <Flame className="w-3.5 h-3.5 fill-black text-black" />
                <span>FLASH SALE</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black tracking-tight uppercase font-display text-white mt-2">
                PRODUK FLASH SALE HARI INI
              </h2>
              <p className="text-xs font-bold text-[#ccff00] font-space mt-1">
                20 Produk Diskon | 90% Diskon Tertinggi
              </p>
            </div>

            {/* Right: Countdown Timer & View All Link */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 w-full lg:w-auto justify-between lg:justify-end">
              {/* Countdown Digits */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-400 font-space mr-1">
                  <Clock className="w-4 h-4 text-[#ccff00]" />
                  <span>Berakhir dalam</span>
                </div>

                <div className="flex items-center gap-1.5 font-space">
                  <div className="flex flex-col items-center">
                    <span className="bg-[#242629] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-neutral-700 min-w-[36px] text-center">
                      {format2Digit(hours)}
                    </span>
                    <span className="text-[8px] font-bold text-neutral-400 uppercase mt-0.5">JAM</span>
                  </div>
                  <span className="text-lg font-black text-neutral-400 -mt-3">:</span>
                  <div className="flex flex-col items-center">
                    <span className="bg-[#242629] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-neutral-700 min-w-[36px] text-center">
                      {format2Digit(minutes)}
                    </span>
                    <span className="text-[8px] font-bold text-neutral-400 uppercase mt-0.5">MENIT</span>
                  </div>
                  <span className="text-lg font-black text-neutral-400 -mt-3">:</span>
                  <div className="flex flex-col items-center">
                    <span className="bg-[#242629] text-white font-mono text-lg sm:text-xl font-black px-2.5 py-1 rounded-md border border-neutral-700 min-w-[36px] text-center">
                      {format2Digit(seconds)}
                    </span>
                    <span className="text-[8px] font-bold text-neutral-400 uppercase mt-0.5">DETIK</span>
                  </div>
                </div>
              </div>

              {/* View All Products Link */}
              {onViewAllFlashSale && (
                <button
                  type="button"
                  onClick={onViewAllFlashSale}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#ccff00] hover:text-white underline underline-offset-4 transition-colors font-space cursor-pointer"
                >
                  <span>Lihat semua produk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Batch Selector (Tabs 1 & 2) */}
          <div className="flex items-center gap-2 mt-4 pt-2">
            <button
              type="button"
              onClick={() => setSelectedBatchTab(1)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider font-space transition-all cursor-pointer border ${
                selectedBatchTab === 1
                  ? 'bg-[#ccff00] text-black border-[#ccff00]'
                  : 'bg-transparent text-neutral-400 border-neutral-700 hover:text-white'
              }`}
            >
              Batch 1 (Aktif)
            </button>
            <button
              type="button"
              onClick={() => setSelectedBatchTab(2)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider font-space transition-all cursor-pointer border ${
                selectedBatchTab === 2
                  ? 'bg-[#ccff00] text-black border-[#ccff00]'
                  : 'bg-transparent text-neutral-400 border-neutral-700 hover:text-white'
              }`}
            >
              Batch 2 (Segera)
            </button>
          </div>

          {/* Product Cards Grid: 3 columns x 2 rows on Desktop matching Screenshot 1 */}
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
