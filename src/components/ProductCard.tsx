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

  const isSoldOut = product.priceUsd < 2;

  // Use explicit flash sale price if defined, otherwise 80% off if batch active, or normal price
  const isFlashSaleEligible = !isSoldOut && isFlashSaleActive && product.category !== 'PRODUK AKUN';
  const effectivePriceUsd =
    product.flashSalePriceUsd ??
    (isFlashSaleEligible && !product.discountPercent
      ? Number((product.priceUsd * 0.20).toFixed(2))
      : product.priceUsd);

  const displayPrice =
    currencyMode === 'IDR'
      ? formatIdr(convertUsdToIdr(effectivePriceUsd))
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
      onClick={() => onQuickView(product)}
      className={`rounded-[22px] sm:rounded-[24px] p-4 sm:p-5 border flex flex-col justify-between relative group overflow-hidden transition-all duration-300 cursor-pointer select-none ${
        isSoldOut
          ? 'bg-[#F7F5F0] border-neutral-300/90 opacity-95 shadow-xs'
          : 'bg-white border-neutral-200/90 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04),0_10px_24px_-8px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_32px_-4px_rgba(220,38,38,0.15),0_4px_12px_-2px_rgba(0,0,0,0.06)] hover:border-red-400/80 hover:-translate-y-1'
      }`}
    >
      {/* Top Right Tag: Sold Out (Grey) or Discount (Red Gradient) */}
      {isSoldOut ? (
        <div className="absolute top-0 right-0 bg-neutral-600 text-neutral-100 text-[10px] sm:text-[11px] font-black px-3.5 py-1 rounded-bl-2xl z-10 shadow-xs uppercase tracking-wider font-space">
          {soldOutLabel}
        </div>
      ) : hasDiscount && discountLabel ? (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-red-600 to-rose-600 text-white text-[10px] sm:text-[11px] font-black px-3.5 py-1 rounded-bl-2xl z-10 shadow-xs uppercase tracking-wider font-space">
          {discountLabel}
        </div>
      ) : null}

      {/* Top Row: Icon + Badges / Quick View */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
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

            <span
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className={`border text-[9px] sm:text-[11px] font-black px-2.5 sm:px-3 py-0.5 rounded-full uppercase tracking-wider font-space cursor-pointer ${
                isSoldOut
                  ? 'border-neutral-400 text-neutral-600 bg-neutral-200/60'
                  : 'border-neutral-900 text-neutral-900 bg-neutral-50'
              }`}
            >
              {product.categoryBadgeText || translateCategoryLabel(product.category, language)}
            </span>
          </div>

          <button
            type="button"
            id={`btn-view-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-2xs cursor-pointer ml-auto border ${
              isSoldOut
                ? 'bg-neutral-200 hover:bg-neutral-300 text-neutral-700 border-neutral-300'
                : 'bg-neutral-50 hover:bg-red-50 text-neutral-700 hover:text-red-600 border-neutral-200 hover:border-red-300'
            }`}
            title={t('product.view_details')}
          >
            <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Product Title with font-display */}
        <h3
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className={`text-base sm:text-[18px] font-black tracking-tight leading-snug uppercase cursor-pointer transition-colors mt-2 font-display line-clamp-2 min-h-[44px] flex items-center ${
            isSoldOut ? 'text-neutral-700 hover:text-neutral-900' : 'text-neutral-900 group-hover:text-red-600'
          }`}
        >
          {localized.name}
        </h3>

        {/* Price Row: Large high-contrast IDR + Secondary USD reference */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-2.5 cursor-pointer"
        >
          <span
            className={`text-2xl sm:text-[28px] font-black tracking-tight font-space ${
              isSoldOut ? 'text-neutral-600' : 'text-red-600'
            }`}
          >
            {displayPrice}
          </span>

          {/* Secondary USD reference price */}
          {currencyMode === 'IDR' && (
            <span className="text-[11px] sm:text-xs font-semibold text-neutral-400 font-space">
              (~{formatUsd(effectivePriceUsd)})
            </span>
          )}

          {hasDiscount && (
            <span className="text-xs sm:text-sm text-neutral-400 line-through font-space">
              {originalDisplayPrice}
            </span>
          )}
        </div>

        {/* Stock / Sale Progress */}
        {isSoldOut ? (
          <div className="mt-3.5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-neutral-800">{product.soldCount}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-neutral-600 bg-neutral-200/90 px-2 py-0.5 rounded-full uppercase font-space">
                {soldOutLabel}
              </span>
            </div>
            <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-neutral-400 h-full rounded-full w-full" />
            </div>
          </div>
        ) : (
          <div className="mt-3.5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-neutral-900">{product.soldCount}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60 font-space">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t('product.ready_stock')}
              </span>
            </div>
            <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden border border-neutral-200/50">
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
        <div className="pt-4 mt-3 border-t border-neutral-200/80 flex items-center gap-2">
          <button
            type="button"
            disabled
            onClick={(e) => {
              e.stopPropagation();
              // SOLD OUT: cannot checkout!
            }}
            className="flex-1 py-2.5 sm:py-3 rounded-full bg-neutral-300 text-neutral-600 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space shadow-none opacity-90"
          >
            <span>{soldOutLabel}</span>
          </button>

          <button
            type="button"
            disabled
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="p-2.5 sm:p-3 rounded-full bg-neutral-200 text-neutral-400 cursor-not-allowed shadow-none"
            title={soldOutLabel}
          >
            <ShoppingCart className="w-4 h-4 text-neutral-400" />
          </button>
        </div>
      ) : (
        <div className="pt-4 mt-3 border-t border-neutral-100 flex items-center gap-2">
          {/* Prominent Red Conversion-Focused Buy Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBuyNow(product);
            }}
            className="flex-1 py-2.5 sm:py-3 px-4 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-98 text-white text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_4px_14px_rgba(220,38,38,0.35)] hover:shadow-[0_6px_20px_rgba(220,38,38,0.45)] transition-all cursor-pointer font-space"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{t('product.buy')}</span>
          </button>

          {/* Quick Cart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-neutral-100 hover:bg-neutral-900 text-neutral-800 hover:text-white border border-neutral-200/80 transition-all shadow-2xs cursor-pointer flex-shrink-0 flex items-center justify-center group/cart active:scale-95"
            title={t('product.add_cart')}
          >
            <ShoppingCart className="w-4 h-4 text-red-600 group-hover/cart:text-white transition-colors" />
          </button>
        </div>
      )}
    </div>
  );
};
