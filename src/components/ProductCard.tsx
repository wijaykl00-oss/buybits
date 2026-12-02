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

export const ProductCard: React.FC<ProductCardProps> = React.memo(({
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

  // Dynamic price display based on active language (Single Source of Truth)
  const displayPrice = formatPriceByLanguage(baseIdr, language);

  const originalDisplayPrice = originalIdr > baseIdr
    ? formatPriceByLanguage(originalIdr, language)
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
      className={`rounded-2xl p-4 sm:p-5 border flex flex-col justify-between relative group overflow-hidden transition-all duration-200 cursor-pointer select-none ${
        isSoldOut
          ? 'bg-[#131318] border-white/10 opacity-75'
          : 'bg-[#17171D] border-[rgba(255,122,0,0.20)] hover:border-[#FF7A00] hover:scale-[1.015] shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_0_24px_rgba(255,122,0,0.22)]'
      }`}
    >
      {/* Top Right Corner Tag */}
      {isSoldOut ? (
        <div className="absolute top-0 right-0 bg-[#111116] text-[#A1A1AA] text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-xl z-10 uppercase tracking-wider font-space border-l border-b border-white/10">
          {soldOutLabel}
        </div>
      ) : hasDiscount && discountLabel ? (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] text-[10px] sm:text-[11px] font-black px-3 py-1 rounded-bl-xl z-10 uppercase tracking-wider font-space">
          {discountLabel}
        </div>
      ) : null}

      <div>
        {/* Top Row: Brand Logo + Arrow ↗ */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div
            className="cursor-pointer p-0.5 rounded-xl bg-[#111116] border border-white/10"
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
            className="w-8 h-8 rounded-full bg-[#111116] hover:bg-[#FF7A00] text-[#FF9D24] hover:text-[#09090D] border border-[rgba(255,122,0,0.35)] flex items-center justify-center transition-colors duration-150 cursor-pointer ml-auto flex-shrink-0"
            title={t('product.view_details')}
          >
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Badges Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2">
          <span
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="border border-white/15 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space bg-[#111116] text-[#FFFFFF]"
          >
            {product.categoryBadgeText || translateCategoryLabel(product.category, language)}
          </span>

          {product.durationBadge && (
            <span
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="bg-[#111116] text-[#FF9D24] border border-[rgba(255,122,0,0.35)] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider font-space"
            >
              {product.durationBadge}
            </span>
          )}

          {product.categoryBadgeText === 'BEST SELLER' && (
            <span className="bg-[#A51D24] text-[#FFFFFF] text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase font-space">
              BEST SELLER
            </span>
          )}

          {isFlashSaleEligible && (
            <span className="bg-[#FF7A00]/15 text-[#FF9D24] border border-[#FF7A00]/35 text-[10px] font-black px-2 py-0.5 rounded-full uppercase flex items-center gap-1 font-space">
              <Zap className="w-3 h-3 fill-[#FF7A00] text-[#FF7A00]" />
              <span>FLASH SALE</span>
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
            isSoldOut ? 'text-[#A1A1AA]' : 'text-[#FFFFFF] group-hover:text-[#FF9D24]'
          }`}
        >
          {localized.name}
        </h3>

        {/* Tagline */}
        <p
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-xs text-[#A1A1AA] line-clamp-2 mt-1 leading-relaxed min-h-[36px]"
        >
          {localized.tagline || localized.description}
        </p>

        {/* Trust Badge */}
        <div className="mt-2.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t('product.private_no_sharing')}</span>
          </div>
        </div>

        {/* Rating and Stock Row */}
        <div className="flex items-center justify-between text-xs font-bold text-[#A1A1AA] pt-2.5 mt-2.5 border-t border-white/10 font-space">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-[#FF9D24] text-[#FF9D24]" />
            <span className="text-[#FFFFFF] font-black">{product.rating ? product.rating : 0}</span>
          </div>
          <div>
            <span className="text-[#A1A1AA] font-medium">{t('product.remaining')} </span>
            <span className={`font-black ${isSoldOut ? 'text-[#A51D24]' : 'text-[#FF9D24]'}`}>
              {product.availableStock ?? 5}
            </span>
          </div>
        </div>

        {/* Price Row */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex flex-wrap items-baseline gap-2 mt-2 cursor-pointer"
        >
          <span
            className={`text-xl sm:text-2xl font-black tracking-tight font-space ${
              isSoldOut ? 'text-[#A1A1AA]' : 'text-[#FFFFFF]'
            }`}
          >
            {displayPrice}
          </span>

          <span className="text-xs text-[#A1A1AA] font-bold font-space">
            {product.priceUnit || '/bln'}
          </span>

          {hasDiscount && originalDisplayPrice && (
            <span className="text-xs text-[#FF7A00]/80 line-through font-space">
              {originalDisplayPrice}
            </span>
          )}
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="pt-3 mt-3 border-t border-white/10 flex items-center gap-2">
        {isSoldOut ? (
          <>
            <button
              type="button"
              disabled
              onClick={(e) => { e.stopPropagation(); }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#111116] text-neutral-500 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-not-allowed font-space border border-white/10"
            >
              <span>{soldOutLabel}</span>
            </button>

            <button
              type="button"
              disabled
              onClick={(e) => { e.stopPropagation(); }}
              className="w-10 h-10 rounded-xl bg-[#111116] text-neutral-500 cursor-not-allowed border border-white/10 flex items-center justify-center flex-shrink-0"
              title={soldOutLabel}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onBuyNow(product);
              }}
              className="chakra-btn-primary flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-[13px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer font-space"
            >
              <span>{isFlashSaleEligible ? 'Beli Diskon' : t('product.buy')}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="chakra-btn-secondary w-10 h-10 rounded-xl text-[#FF9D24] cursor-pointer flex-shrink-0 flex items-center justify-center"
              title={t('product.add_cart')}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
});
