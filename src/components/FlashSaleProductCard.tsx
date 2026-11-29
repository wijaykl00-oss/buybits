import React from 'react';
import { ArrowUpRight, ShoppingCart, Zap } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { formatPriceByLanguage } from '../services/currencyService';

interface FlashSaleProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  currencyMode: 'USD' | 'IDR';
}

export const FlashSaleProductCard: React.FC<FlashSaleProductCardProps> = ({
  product,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode,
}) => {
  const { language } = useLanguage();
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
      id={`favorite-card-${product.id}`}
      onClick={() => onQuickView(product)}
      className="bg-white rounded-[24px] p-4 sm:p-5 flex flex-col justify-between relative shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer select-none group border border-neutral-100"
    >
      <div>
        {/* Top Row: Logo + PROMO / Duration on Left | Red Discount Tag + Red Arrow on Right */}
        <div className="flex items-start justify-between gap-2 mb-3">
          {/* Left: Brand Logo + PROMO pill + Duration */}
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

            <span className="border border-neutral-300 bg-white text-neutral-800 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space">
              PROMO
            </span>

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
              <span className="font-bold text-emerald-600">Ready Stock</span>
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
};
