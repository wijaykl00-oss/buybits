import React from 'react';
import { ArrowUpRight, ShoppingCart, Star, ShieldCheck, Zap } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatUsd, convertUsdToIdr, formatIdr } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { localizeProduct, translateCategoryLabel } from '../i18n/productTranslations';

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

  const isSoldOut = product.priceUsd < 5;

  // Use explicit flash sale price if defined, otherwise 80% off if batch active, or normal price
  const isFlashSaleEligible = !isSoldOut && isFlashSaleActive && product.category !== 'PRODUK AKUN';
  const effectivePriceUsd =
    product.flashSalePriceUsd ??
    (isFlashSaleEligible && !product.discountPercent
      ? Number((product.priceUsd * 0.20).toFixed(2))
      : product.priceUsd);

  const displayPrice =
    currencyMode === 'IDR'
      ? (product.priceIdr ? formatIdr(product.priceIdr) : formatIdr(convertUsdToIdr(effectivePriceUsd)))
      : formatUsd(effectivePriceUsd);

  const rawOriginalPrice =
    product.originalPriceUsd ||
    (isFlashSaleEligible ? product.priceUsd : 0);

  const originalDisplayPrice =
    currencyMode === 'IDR'
      ? formatIdr(convertUsdToIdr(rawOriginalPrice))
      : formatUsd(rawOriginalPrice);

  const hasDiscount =
    !isSoldOut &&
    product.category !== 'PRODUK AKUN' &&
    (isFlashSaleEligible ||
    !!product.discountPercent ||
    !!product.originalPriceUsd);

  const discountPercentValue =
    product.discountPercent || (isFlashSaleEligible ? 80 : 0);
  const discountLabel = hasDiscount && discountPercentValue ? `-${discountPercentValue}%` : null;

  const soldOutLabel = {
    id: 'SOLD OUT',
    en: 'SOLD OUT',
    zh: '已售罄',
    ms: 'HABIS DIJUAL',
  }[language] || 'SOLD OUT';

  return (
    <div
      id={`product-card-${product.id}`}
      className={`rounded-[22px] sm:rounded-[24px] p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between relative group overflow-hidden ${
        isSoldOut
          ? 'bg-[#EAE6DE] border-[#D6D0C3] opacity-80'
          : 'bg-[#FCFAF6] border-[#E3DDD2] shadow-[0_1px_3px_rgba(45,35,25,0.05),0_6px_16px_-4px_rgba(45,35,25,0.04)] hover:shadow-[0_8px_24px_-4px_rgba(45,35,25,0.1)] hover:border-neutral-400'
      }`}
    >
      {/* Top Right Tag: Sold Out (Grey) or Discount (Red) */}
      {isSoldOut ? (
        <div className="absolute top-0 right-0 bg-neutral-600 text-neutral-100 text-[10px] sm:text-[11px] font-black px-3.5 py-1 rounded-bl-2xl z-10 shadow-sm uppercase tracking-wider font-space">
          {soldOutLabel}
        </div>
      ) : hasDiscount && discountLabel ? (
        <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-2xl z-10 shadow-sm uppercase tracking-wider font-space">
          {discountLabel}
        </div>
      ) : null}

      {/* Top Row: Icon + Badges / Quick View */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
          <div className="flex items-center gap-2">
            <BrandLogo brand={product.brand} size="md" />

            <span className={`border text-[9px] sm:text-[11px] font-black px-2.5 sm:px-3 py-0.5 rounded-full uppercase tracking-wider font-space ${
              isSoldOut
                ? 'border-neutral-400 text-neutral-500 bg-neutral-200/50'
                : 'border-neutral-800 text-neutral-800'
            }`}>
              {product.categoryBadgeText || translateCategoryLabel(product.category, language)}
            </span>
          </div>

          <button
            type="button"
            id={`btn-view-${product.id}`}
            onClick={() => onQuickView(product)}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 active:scale-95 shadow-sm cursor-pointer ml-auto ${
              isSoldOut
                ? 'bg-neutral-500 hover:bg-neutral-600 text-white'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
            title={t('product.view_details')}
          >
            <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Title with font-display */}
        <h3
          onClick={() => onQuickView(product)}
          className={`text-base sm:text-[18px] font-black tracking-tight leading-tight uppercase cursor-pointer transition-colors mt-2 font-display ${
            isSoldOut ? 'text-neutral-700 hover:text-neutral-900' : 'text-neutral-900 hover:text-red-600'
          }`}
        >
          {localized.name}
        </h3>

        {/* Price Row */}
        <div className="flex items-baseline gap-2 mt-2">
          <span className={`text-xl sm:text-[26px] font-black tracking-tight font-space ${
            isSoldOut ? 'text-neutral-500' : 'text-red-600'
          }`}>
            {displayPrice}
          </span>
          {hasDiscount && (
            <span className="text-xs sm:text-sm text-neutral-400 line-through font-space">
              {originalDisplayPrice}
            </span>
          )}
        </div>

        {/* Stock / Sale Progress */}
        {isSoldOut ? (
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-neutral-700">{product.soldCount}</span>
              </span>
              <span className="text-neutral-600 uppercase font-mono font-black">
                {soldOutLabel}
              </span>
            </div>
            <div className="w-full bg-neutral-300 h-1.5 rounded-full overflow-hidden">
              <div className="bg-neutral-400 h-full rounded-full w-full" />
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-1">
            <div className="flex justify-between text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-neutral-800">{product.soldCount}</span>
              </span>
              <span className="text-emerald-700">
                {t('product.ready_stock')}
              </span>
            </div>
            <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-red-600 h-full rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(20, (product.soldCount % 50) * 2 + 30))}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Buttons */}
      {isSoldOut ? (
        <div className="pt-4 mt-2 border-t border-neutral-300/80 flex items-center gap-2">
          <button
            type="button"
            disabled
            className="flex-1 py-2.5 sm:py-3 rounded-full bg-neutral-400 text-neutral-100 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space shadow-none opacity-90"
          >
            <span>{soldOutLabel}</span>
          </button>

          <button
            type="button"
            disabled
            className="p-2.5 sm:p-3 rounded-full bg-neutral-300 text-neutral-400 cursor-not-allowed shadow-none"
            title={soldOutLabel}
          >
            <ShoppingCart className="w-4 h-4 text-neutral-500" />
          </button>
        </div>
      ) : (
        <div className="pt-4 mt-2 border-t border-neutral-200/80 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className="flex-1 py-2.5 sm:py-3 rounded-full bg-[#111111] hover:bg-black active:scale-95 text-white text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer font-space"
          >
            <Zap className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>{t('product.buy')}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="p-2.5 sm:p-3 rounded-full bg-neutral-100 hover:bg-neutral-200 active:scale-95 text-neutral-800 transition-colors shadow-2xs cursor-pointer flex-shrink-0"
            title={t('product.add_cart')}
          >
            <ShoppingCart className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}
    </div>
  );
};
