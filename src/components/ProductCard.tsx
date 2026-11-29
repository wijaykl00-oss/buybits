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

  const isSoldOut = product.availableStock === 0 || product.priceUsd < 0.1;

  const isFlashSaleEligible = !isSoldOut && isFlashSaleActive && product.category !== 'PRODUK AKUN';
  const effectivePriceUsd =
    product.flashSalePriceUsd ??
    (isFlashSaleEligible && !product.discountPercent
      ? Number((product.priceUsd * 0.20).toFixed(2))
      : product.priceUsd);

  const displayPrice =
    currencyMode === 'IDR'
      ? (product.priceIdr && !isFlashSaleEligible
          ? formatIdr(product.priceIdr)
          : formatIdr(convertUsdToIdr(effectivePriceUsd)))
      : formatUsd(effectivePriceUsd);

  const rawOriginalPrice =
    product.originalPriceUsd ||
    (isFlashSaleEligible ? product.priceUsd : 0);

  const originalDisplayPrice =
    currencyMode === 'IDR'
      ? (product.originalPriceIdr && !isFlashSaleEligible
          ? formatIdr(product.originalPriceIdr)
          : formatIdr(convertUsdToIdr(rawOriginalPrice)))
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
      className={`rounded-2xl p-4 sm:p-5 border-2 flex flex-col justify-between relative group overflow-hidden transition-all duration-150 cursor-pointer select-none ${
        isSoldOut
          ? 'bg-[#F2EFE8] border-neutral-400 shadow-[4px_4px_0px_#6b7280] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#6b7280] active:translate-x-1 active:translate-y-1 active:shadow-none'
          : 'bg-white border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#DC2626] active:translate-x-1 active:translate-y-1 active:shadow-none'
      }`}
    >
      {/* Top Right Tag: Sold Out or Discount — hard-edged neobrutalist label */}
      {isSoldOut ? (
        <div className="absolute top-0 right-0 bg-neutral-600 text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l-2 border-b-2 border-neutral-800">
          {soldOutLabel}
        </div>
      ) : hasDiscount && discountLabel ? (
        <div className="absolute top-0 right-0 bg-[#DC2626] text-white text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-lg z-10 uppercase tracking-wider font-space border-l-2 border-b-2 border-[#7f1d1d]">
          {discountLabel}
        </div>
      ) : null}

      {/* Top Row: Icon + Category Badge / Quick View Arrow */}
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
              className={`border-2 text-[9px] sm:text-[11px] font-black px-2 sm:px-2.5 py-0.5 rounded-lg uppercase tracking-wider font-space cursor-pointer ${
                isSoldOut
                  ? 'border-neutral-400 text-neutral-600 bg-neutral-100'
                  : 'border-[#090D16] text-[#090D16] bg-white'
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
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg border-2 flex items-center justify-center transition-all duration-150 cursor-pointer ml-auto flex-shrink-0 ${
              isSoldOut
                ? 'bg-neutral-200 text-neutral-600 border-neutral-400 shadow-[2px_2px_0px_#9ca3af] hover:translate-x-px hover:translate-y-px hover:shadow-[1px_1px_0px_#9ca3af] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                : 'bg-white text-[#090D16] border-[#090D16] shadow-[2px_2px_0px_#090D16] hover:bg-[#DC2626] hover:text-white hover:border-[#DC2626] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#7f1d1d] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
            }`}
            title={t('product.view_details')}
          >
            <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 stroke-[2.5]" />
          </button>
        </div>

        {/* Product Title */}
        <h3
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className={`text-base sm:text-[18px] font-black tracking-tight leading-snug uppercase cursor-pointer transition-colors mt-2 font-display line-clamp-2 min-h-[44px] flex items-center ${
            isSoldOut ? 'text-neutral-600' : 'text-[#090D16] group-hover:text-[#DC2626]'
          }`}
        >
          {localized.name}
        </h3>

        {/* Price Row */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-2.5 cursor-pointer"
        >
          <span
            className={`text-2xl sm:text-[28px] font-black tracking-tight font-space ${
              isSoldOut ? 'text-neutral-500' : 'text-[#DC2626]'
            }`}
          >
            {displayPrice}
          </span>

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

        {/* Stock / Progress Bar */}
        {isSoldOut ? (
          <div className="mt-3.5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-neutral-700">{product.soldCount}</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-black text-neutral-600 bg-neutral-200 border-2 border-neutral-400 px-2 py-0.5 rounded-md uppercase font-space">
                {soldOutLabel}
              </span>
            </div>
            <div className="w-full bg-neutral-300 h-1.5 rounded-sm overflow-hidden border border-neutral-400">
              <div className="bg-neutral-500 h-full w-full" />
            </div>
          </div>
        ) : (
          <div className="mt-3.5 space-y-1.5">
            <div className="flex justify-between items-center text-[10px] sm:text-[11px] font-bold">
              <span className="text-neutral-500">
                {t('product.sold')} <span className="text-[#090D16] font-black">{product.soldCount}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black text-emerald-800 bg-emerald-100 border-2 border-emerald-700 px-2 py-0.5 rounded-md font-space">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                {t('product.ready_stock')}
              </span>
            </div>
            <div className="w-full bg-neutral-200 h-1.5 rounded-sm overflow-hidden border border-neutral-300">
              <div
                className="bg-[#DC2626] h-full"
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
        <div className="pt-4 mt-3 border-t-2 border-neutral-300 flex items-center gap-2">
          <button
            type="button"
            disabled
            onClick={(e) => { e.stopPropagation(); }}
            className="flex-1 py-2.5 sm:py-3 rounded-lg bg-neutral-300 text-neutral-600 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space border-2 border-neutral-400"
          >
            <span>{soldOutLabel}</span>
          </button>

          <button
            type="button"
            disabled
            onClick={(e) => { e.stopPropagation(); }}
            className="p-2.5 sm:p-3 rounded-lg bg-neutral-200 text-neutral-400 cursor-not-allowed border-2 border-neutral-400"
            title={soldOutLabel}
          >
            <ShoppingCart className="w-4 h-4 text-neutral-400" />
          </button>
        </div>
      ) : (
        <div className="pt-4 mt-3 border-t-2 border-[#090D16] flex items-center gap-2">
          {/* BUY NOW — Neobrutalist primary CTA */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBuyNow(product);
            }}
            className="flex-1 py-2.5 sm:py-3 px-4 rounded-lg bg-[#DC2626] text-white text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#090D16] transition-all duration-150 cursor-pointer font-space"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>{t('product.buy')}</span>
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-white text-[#090D16] border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:bg-[#090D16] hover:text-white hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#DC2626] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#090D16] transition-all duration-150 cursor-pointer flex-shrink-0 flex items-center justify-center group/cart"
            title={t('product.add_cart')}
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
