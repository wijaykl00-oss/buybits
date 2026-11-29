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

export const FlashSaleProductCard: React.FC<FlashSaleProductCardProps> = ({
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

  return (
    <div
      id={`flash-card-${product.id}`}
      onClick={() => onQuickView(product)}
      className="bg-white rounded-[26px] border-[2.5px] border-black shadow-[5px_5px_0px_#0A0D14] p-5 flex flex-col justify-between relative cursor-pointer select-none group transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#0A0D14] overflow-hidden"
    >
      {/* Top Right Corner: Attached Red Discount Pill */}
      {discountText && (
        <div className="absolute top-0 right-0 bg-[#E52332] text-white font-black text-xs px-3.5 py-1.5 rounded-bl-2xl border-l-[2.5px] border-b-[2.5px] border-black font-space tracking-tight z-10">
          {discountText}
        </div>
      )}

      {/* Top Right: Circular Red Arrow Button ↗ with Black Border & Shadow */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onQuickView(product);
        }}
        className="absolute top-8 right-3.5 w-9 h-9 rounded-full bg-[#E52332] hover:bg-[#d01c2b] border-[2px] border-black shadow-[2px_2px_0px_#000000] flex items-center justify-center text-white cursor-pointer hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all z-10"
        title={t('product.view_details')}
      >
        <ArrowUpRight className="w-4 h-4 stroke-[3]" />
      </button>

      <div>
        {/* Top Left: Brand Logo */}
        <div
          className="cursor-pointer inline-block mb-3"
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
        >
          <BrandLogo brand={product.brand} size="md" />
        </div>

        {/* Row 1: Badges Row (BEST SELLER / DURATION / CATEGORY) */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2 font-mono pr-12">
          {/* White Pill: BEST SELLER or PROMO */}
          <span className="bg-white text-black border-[2px] border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider shadow-[1px_1px_0px_#000]">
            {t('product.best_seller')}
          </span>

          {/* Dark Maroon Pill: Duration (e.g. 1BLN / 6BLN) */}
          {product.durationBadge && (
            <span className="bg-[#450A0A] text-white border-[2px] border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[1px_1px_0px_#000]">
              {product.durationBadge}
            </span>
          )}

          {/* Deep Red Pill: Secondary Badge */}
          {product.categoryBadgeText ? (
            <span className="bg-[#8B1A1E] text-white border-[2px] border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[1px_1px_0px_#000]">
              {product.categoryBadgeText}
            </span>
          ) : (
            <span className="bg-[#8B1A1E] text-white border-[2px] border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase shadow-[1px_1px_0px_#000]">
              {t('product.best_seller')}
            </span>
          )}
        </div>

        {/* Row 2: FLASH SALE Pill Badge */}
        <div className="mb-2">
          <span className="bg-[#0F1014] text-[#E52332] border-[2px] border-black rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase inline-flex items-center gap-1 font-mono shadow-[1px_1px_0px_#000]">
            <Zap className="w-3 h-3 fill-[#E52332] text-[#E52332]" />
            <span>{t('product.flash_sale')}</span>
          </span>
        </div>

        {/* Product Title */}
        <h3
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-lg sm:text-xl font-black tracking-tight leading-snug uppercase text-black font-display line-clamp-1 mt-2.5 group-hover:text-[#E52332] transition-colors"
        >
          {product.name}
        </h3>

        {/* Product Description */}
        <p
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="text-xs text-neutral-600 font-medium leading-relaxed mt-1 line-clamp-2"
        >
          {product.description || 'Akun premium kualitas terbaik dengan garansi aktif dan proses instan.'}
        </p>

        {/* Security / Privacy Feature Badge */}
        <div className="mt-2.5">
          <span className="inline-flex items-center gap-1.5 bg-[#FFF1F2] border border-[#FFA4A8] text-[#991B1B] px-3 py-1 rounded-full text-[11px] font-bold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E52332]" />
            <span>{t('product.private_no_sharing')}</span>
          </span>
        </div>

        {/* Rating & Stock Sisa Row */}
        <div className="flex items-center justify-between text-xs mt-3.5 pt-1 font-space">
          <div className="flex items-center gap-1">
            <span className="text-[#E52332] text-sm">★</span>
            <span className="font-extrabold text-black">{product.rating ? product.rating.toFixed(1) : '4.8'}</span>
          </div>

          <div className="text-neutral-500 font-medium">
            {isSoldOut ? (
              <span className="font-black text-rose-600">{t('product.sold_out')}</span>
            ) : (
              <span>
                {t('product.remaining')} <strong className="font-black text-[#991B1B]">{product.availableStock ?? 4}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Price Row: Promo Price & Duration & Strikethrough Normal Price */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="flex items-baseline gap-1.5 mt-2 cursor-pointer flex-wrap"
        >
          <span className="text-2xl sm:text-3xl font-black text-[#E52332] font-space tracking-tight">
            {displayPromoPrice}
          </span>

          <span className="text-xs text-neutral-500 font-bold font-space">
            /{product.durationBadge?.toLowerCase() || (language === 'zh' ? '月' : 'bln')}
          </span>

          {originalIdr > baseIdr && (
            <span className="text-xs text-neutral-400 line-through font-space ml-1">
              {displayNormalPrice}
            </span>
          )}
        </div>
      </div>

      {/* Solid Black Horizontal Divider */}
      <div>
        <div className="w-full h-[2px] bg-black my-3.5" />

        {/* Bottom Action Row: Black BELI DISKON Pill & Red Circular Cart Button */}
        <div className="flex items-center gap-2">
          {isSoldOut ? (
            <>
              <button
                type="button"
                disabled
                onClick={(e) => e.stopPropagation()}
                className="flex-1 py-2.5 px-4 rounded-full bg-neutral-200 text-neutral-500 text-xs font-black uppercase tracking-wider border-2 border-neutral-400 cursor-not-allowed flex items-center justify-center font-space"
              >
                <span>{t('product.sold_out')}</span>
              </button>

              <button
                type="button"
                disabled
                onClick={(e) => e.stopPropagation()}
                className="w-11 h-11 rounded-full bg-neutral-200 text-neutral-400 border-2 border-neutral-300 flex items-center justify-center flex-shrink-0 cursor-not-allowed"
                title={t('product.sold_out')}
              >
                <ShoppingCart className="w-5 h-5 text-neutral-400" />
              </button>
            </>
          ) : (
            <>
              {/* Black CTA Pill: BELI DISKON with Red Neo-Brutalist Shadow */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onBuyNow(product);
                }}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#0B0D13] hover:bg-black text-white text-xs sm:text-[13px] font-black uppercase tracking-wider border-2 border-black shadow-[3px_3px_0px_#E52332] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#E52332] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all cursor-pointer font-space flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5 fill-[#E52332] text-[#E52332]" />
                <span>{t('product.buy_discount')}</span>
              </button>

              {/* Red Circular Cart Button with Black Neo-Brutalist Shadow */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
                className="w-11 h-11 rounded-full bg-[#E52332] hover:bg-[#d01c2b] text-white border-2 border-black shadow-[3px_3px_0px_#000000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#000000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all flex items-center justify-center flex-shrink-0 cursor-pointer"
                title={t('product.add_cart')}
              >
                <ShoppingCart className="w-5 h-5 text-white" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
