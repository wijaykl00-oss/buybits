import React from 'react';
import { ArrowUpRight, ShoppingCart, Star, ShieldCheck, Zap } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { convertUsdToIdr, formatIdr, formatUsd } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { localizeProduct, translateCategoryLabel } from '../i18n/productTranslations';
import { formatPriceByLanguage } from '../services/currencyService';

interface ProductCardProps {
  product: Product;
  isFlashSaleActive?: boolean;
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  currencyMode?: 'USD' | 'IDR';
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFlashSaleActive = false,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode = 'USD',
}) => {
  const { language, t } = useLanguage();
  const localized = localizeProduct(product, language);

  const isSoldOut = product.availableStock === 0 || (product.priceIdr ? product.priceIdr <= 0 : product.priceUsd < 0.1);
  const isFlashSaleEligible = !isSoldOut && (isFlashSaleActive || product.inFlashSaleBatch === 1);

  // IDR Base Price
  const baseIdr = product.priceIdr || convertUsdToIdr(product.priceUsd);
  const originalIdr = product.originalPriceIdr || (product.originalPriceUsd ? convertUsdToIdr(product.originalPriceUsd) : 0);

  // Dynamic price display based on active language and currency mode
  const displayPrice = currencyMode === 'IDR'
    ? formatIdr(baseIdr)
    : formatPriceByLanguage(baseIdr, language);

  const originalDisplayPrice = originalIdr > 0
    ? (currencyMode === 'IDR' ? formatIdr(originalIdr) : formatPriceByLanguage(originalIdr, language))
    : null;

  const hasDiscount = !isSoldOut && (originalIdr > baseIdr || !!product.discountPercent);
  const discountPercentValue = product.discountPercent || (originalIdr > baseIdr ? Math.round(((originalIdr - baseIdr) / originalIdr) * 100) : 0);
  const discountLabel = hasDiscount && discountPercentValue ? `-${discountPercentValue}%` : null;

  const soldOutLabel = {
    id: 'STOK HABIS',
    en: 'SOLD OUT',
    zh: '已售罄',
    ms: 'STOK HABIS',
  }[language] || 'STOK HABIS';

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onQuickView(product)}
      className={`rounded-2xl p-4 sm:p-5 border-2 flex flex-col justify-between relative group overflow-hidden transition-all duration-150 cursor-pointer select-none ${
        isSoldOut
          ? 'bg-[#F5F2ED] border-neutral-400 shadow-[4px_4px_0px_#6b7280] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#6b7280]'
          : 'bg-white border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#DC2626] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#090D16]'
      }`}
    >
      {/* Top Right Corner Tag: Discount in Bold Red or Sold Out */}
      {isSoldOut ? (
        <div className="absolute top-0 right-0 bg-[#090D16] text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l-2 border-b-2 border-neutral-800">
          {soldOutLabel}
        </div>
      ) : hasDiscount && discountLabel ? (
        <div className="absolute top-0 right-0 bg-[#DC2626] text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l-2 border-b-2 border-[#7F1D1D] shadow-sm">
          {discountLabel}
        </div>
      ) : null}

      <div>
        {/* Top Row: Brand Logo + Arrow ↗ (Red & Dark Red Neobrutalism) */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div
            className="cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
          >
            <BrandLogo brand={product.brand} size="md" />
          </div>

          <button
            type="button"
            id={`btn-view-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="w-8 h-8 rounded-full bg-[#DC2626] hover:bg-[#991B1B] text-white border-2 border-[#090D16] shadow-[2px_2px_0px_#7F1D1D] flex items-center justify-center transition-all duration-150 cursor-pointer ml-auto flex-shrink-0 hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
            title={t('product.view_details')}
          >
            <ArrowUpRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Badges Row: Category + Duration Pill (Red/Dark Red) + Special Badges */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          {/* Category Pill: Black/White Contrast */}
          <span
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="border-2 border-[#090D16] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space bg-white text-[#090D16]"
          >
            {product.categoryBadgeText || translateCategoryLabel(product.category, language)}
          </span>

          {/* Duration Pill: Dark Red & White Pill */}
          {product.durationBadge && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="bg-[#7F1D1D] text-white border-2 border-[#090D16] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space shadow-[1px_1px_0px_#090D16]"
            >
              {product.durationBadge}
            </span>
          )}

          {/* Best Seller Pill: Deep Maroon / Dark Red */}
          {product.categoryBadgeText === 'BEST SELLER' && (
            <span className="bg-[#991B1B] text-white border-2 border-[#090D16] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase font-space shadow-[1px_1px_0px_#090D16]">
              BEST SELLER
            </span>
          )}

          {/* Flash Sale Pill: Obsidian Black with Red Accent */}
          {isFlashSaleEligible && (
            <span className="bg-[#090D16] text-white border-2 border-[#DC2626] text-[10px] font-black px-2 py-0.5 rounded-full uppercase flex items-center gap-1 font-space">
              <Zap className="w-3 h-3 fill-[#DC2626] text-[#DC2626]" />
              <span className="text-red-400">FLASH SALE</span>
            </span>
          )}
        </div>

        {/* Product Title */}
        <h3
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className={`text-base sm:text-lg font-black tracking-tight leading-snug uppercase cursor-pointer transition-colors mt-1 font-display line-clamp-1 ${
            isSoldOut ? 'text-neutral-600' : 'text-[#090D16] group-hover:text-[#DC2626]'
          }`}
        >
          {localized.name}
        </h3>

        {/* Tagline / 2-line Description */}
        <p
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-xs text-neutral-600 line-clamp-2 mt-1 leading-relaxed min-h-[36px]"
        >
          {localized.tagline || localized.description}
        </p>

        {/* Trust Badge: Soft Crimson Wine / Dark Red */}
        <div className="mt-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>{t('product.private_no_sharing')}</span>
          </div>
        </div>

        {/* Rating and Stock Row */}
        <div className="flex items-center justify-between text-xs font-bold text-neutral-600 pt-2.5 mt-2.5 border-t border-neutral-200 font-space">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#DC2626] text-[#DC2626]" />
            <span className="text-[#090D16] font-black">{product.rating ? product.rating : 0}</span>
          </div>
          <div>
            <span className="text-neutral-500 font-medium">{t('product.remaining')} </span>
            <span className={`font-black ${isSoldOut ? 'text-red-600' : 'text-[#991B1B]'}`}>
              {product.availableStock ?? 5}
            </span>
          </div>
        </div>

        {/* Price Row: Dominant Red Price */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex flex-wrap items-baseline gap-2 mt-2 cursor-pointer"
        >
          <span
            className={`text-xl sm:text-2xl font-black tracking-tight font-space ${
              isSoldOut ? 'text-neutral-500' : 'text-[#DC2626]'
            }`}
          >
            {displayPrice}
          </span>

          <span className="text-xs text-neutral-500 font-bold font-space">
            {product.priceUnit || '/bln'}
          </span>

          {hasDiscount && originalDisplayPrice && (
            <span className="text-xs text-neutral-400 line-through font-space">
              {originalDisplayPrice}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Buttons: Black & Red Accent */}
      <div className="pt-3 mt-3 border-t-2 border-[#090D16] flex items-center gap-2">
        {isSoldOut ? (
          <>
            <button
              type="button"
              disabled
              onClick={(e) => { e.stopPropagation(); }}
              className="flex-1 py-2.5 px-4 rounded-full bg-neutral-200 text-neutral-500 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space border-2 border-neutral-300"
            >
              <span>{soldOutLabel}</span>
            </button>

            <button
              type="button"
              disabled
              onClick={(e) => { e.stopPropagation(); }}
              className="w-10 h-10 rounded-xl bg-neutral-100 text-neutral-400 cursor-not-allowed border-2 border-neutral-300 flex items-center justify-center flex-shrink-0"
              title={soldOutLabel}
            >
              <ShoppingCart className="w-4 h-4 text-neutral-400" />
            </button>
          </>
        ) : (
          <>
            {/* BUY NOW / BELI DISKON — Solid Black with Dark Red Shadow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBuyNow(product);
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#090D16] hover:bg-[#991B1B] text-white text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 border-2 border-[#090D16] shadow-[2px_2px_0px_#7F1D1D] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#DC2626] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 cursor-pointer font-space"
            >
              <span>{isFlashSaleEligible ? 'Beli Diskon' : t('product.buy')}</span>
            </button>

            {/* Cart Button — Vibrant Red with Dark Red Border */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="w-10 h-10 rounded-xl bg-[#DC2626] hover:bg-[#991B1B] text-white border-2 border-[#090D16] shadow-[2px_2px_0px_#7F1D1D] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#DC2626] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-150 cursor-pointer flex-shrink-0 flex items-center justify-center"
              title={t('product.add_cart')}
            >
              <ShoppingCart className="w-4 h-4 text-white" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
