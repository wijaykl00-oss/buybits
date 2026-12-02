import React from 'react';
import { ArrowUpRight, ShoppingCart, Zap, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { formatPriceByLanguage } from '../services/currencyService';
import { localizeProduct } from '../i18n/productTranslations';

interface FlashSaleProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  currencyMode: 'USD' | 'IDR';
}

export const FlashSaleProductCard: React.FC<FlashSaleProductCardProps> = React.memo(({
  product: rawProduct,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode,
}) => {
  const { language, t } = useLanguage();
  const product = localizeProduct(rawProduct, language);
  const isSoldOut = (product.availableStock ?? 0) <= 0;
  const baseIdr = product.priceIdr || 0;
  const originalIdr = product.originalPriceIdr || baseIdr;

  // Single Source of Truth currency formatting
  const displayPromoPrice = formatPriceByLanguage(baseIdr, language);
  const displayNormalPrice = formatPriceByLanguage(originalIdr, language);

  const discountText = product.discountPercent
    ? `-${product.discountPercent}%`
    : originalIdr > baseIdr
      ? `-${Math.round(((originalIdr - baseIdr) / originalIdr) * 100)}%`
      : null;

  return (
    <div
      id={`flash-card-${product.id}`}
      onClick={() => onQuickView(product)}
      className="bg-[#17171D] rounded-2xl border border-[rgba(255,122,0,0.20)] hover:border-[#FF7A00] shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:shadow-[0_0_24px_rgba(255,122,0,0.22)] p-5 flex flex-col justify-between relative cursor-pointer select-none group transition-all duration-200 hover:scale-[1.015] overflow-hidden"
    >
      {/* Top Right Corner: Orange Gradient Discount Pill */}
      {discountText && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] font-black text-xs px-3.5 py-1.5 rounded-bl-xl font-space tracking-tight z-10 shadow-[0_2px_10px_rgba(255,122,0,0.3)]">
          {discountText}
        </div>
      )}

      {/* Top Right: Circular Chakra Arrow Button ↗ */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onQuickView(product);
        }}
        className="absolute top-9 right-3.5 w-8 h-8 rounded-full bg-[#111116] hover:bg-[#FF7A00] border border-[rgba(255,122,0,0.35)] text-[#FF9D24] hover:text-[#09090D] flex items-center justify-center cursor-pointer transition-colors z-10"
        title={t('product.view_details')}
      >
        <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
      </button>

      <div>
        {/* Top Left: Brand Logo */}
        <div
          className="cursor-pointer inline-block mb-3 p-0.5 rounded-xl bg-[#111116] border border-white/10"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
        >
          <BrandLogo brand={product.brand} size="md" />
        </div>

        {/* Row 1: Badges Row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2 font-space pr-10">
          <span className="bg-[#111116] text-[#FFFFFF] border border-white/15 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider">
            {t('product.best_seller')}
          </span>

          {product.durationBadge && (
            <span className="bg-[#111116] text-[#FF9D24] border border-[rgba(255,122,0,0.35)] rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase">
              {product.durationBadge}
            </span>
          )}

          <span className="bg-[#A51D24] text-[#FFFFFF] rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase">
            {product.categoryBadgeText || t('product.best_seller')}
          </span>
        </div>

        {/* Row 2: FLASH SALE Pill Badge */}
        <div className="mb-2">
          <span className="bg-[#FF7A00]/15 text-[#FF9D24] border border-[#FF7A00]/35 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase inline-flex items-center gap-1 font-space">
            <Zap className="w-3 h-3 fill-[#FF7A00] text-[#FF7A00]" />
            <span>{t('product.flash_sale')}</span>
          </span>
        </div>

        {/* Product Title */}
        <h3
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-lg sm:text-xl font-black tracking-tight leading-snug uppercase text-[#FFFFFF] font-display line-clamp-1 mt-2.5 group-hover:text-[#FF9D24] transition-colors"
        >
          {product.name}
        </h3>

        {/* Product Description */}
        <p
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-xs text-[#A1A1AA] font-medium leading-relaxed mt-1 line-clamp-2"
        >
          {product.description || 'Akun premium kualitas terbaik dengan garansi aktif dan proses instan.'}
        </p>

        {/* Security / Privacy Feature Badge */}
        <div className="mt-2.5">
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-3 py-1 rounded-full text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t('product.private_no_sharing')}</span>
          </span>
        </div>

        {/* Rating & Stock Sisa Row */}
        <div className="flex items-center justify-between text-xs mt-3.5 pt-1 font-space">
          <div className="flex items-center gap-1">
            <span className="text-[#FF9D24] text-sm">★</span>
            <span className="font-extrabold text-[#FFFFFF]">{product.rating ? product.rating.toFixed(1) : '4.8'}</span>
          </div>

          <div className="text-[#A1A1AA] font-medium">
            {isSoldOut ? (
              <span className="font-black text-[#A51D24]">{t('product.sold_out')}</span>
            ) : (
              <span>
                {t('product.remaining')} <strong className="font-black text-[#FF9D24]">{product.availableStock ?? 4}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Price Row */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex items-baseline gap-1.5 mt-2 cursor-pointer flex-wrap"
        >
          <span className="text-2xl sm:text-3xl font-black text-[#FFFFFF] font-space tracking-tight">
            {displayPromoPrice}
          </span>

          <span className="text-xs text-[#A1A1AA] font-bold font-space">
            /{product.durationBadge?.toLowerCase() || (language === 'zh' ? '月' : 'bln')}
          </span>

          {originalIdr > baseIdr && (
            <span className="text-xs text-[#FF7A00]/80 line-through font-space ml-1">
              {displayNormalPrice}
            </span>
          )}
        </div>
      </div>

      {/* Subtle Divider */}
      <div>
        <div className="w-full h-px bg-white/10 my-3.5" />

        {/* Bottom Action Row */}
        <div className="flex items-center gap-2">
          {isSoldOut ? (
            <>
              <button
                type="button"
                disabled
                onClick={(e) => e.stopPropagation()}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#111116] text-neutral-500 text-xs font-black uppercase tracking-wider border border-white/10 cursor-not-allowed flex items-center justify-center font-space"
              >
                <span>{t('product.sold_out')}</span>
              </button>

              <button
                type="button"
                disabled
                onClick={(e) => e.stopPropagation()}
                className="w-11 h-11 rounded-xl bg-[#111116] text-neutral-500 border border-white/10 flex items-center justify-center flex-shrink-0 cursor-not-allowed"
                title={t('product.sold_out')}
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </>
          ) : (
            <>
              {/* Gradient Orange Buy Pill */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onBuyNow(product);
                }}
                className="chakra-btn-primary flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-[13px] font-black uppercase tracking-wider cursor-pointer font-space flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 fill-[#09090D] text-[#09090D]" />
                <span>{t('product.buy_discount')}</span>
              </button>

              {/* Secondary Dark Cart Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="chakra-btn-secondary w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer text-[#FF9D24]"
                title={t('product.add_cart')}
              >
                <ShoppingCart className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
});
