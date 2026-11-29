import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Lock,
  ShoppingCart,
  Headphones,
  ChevronLeft,
  ChevronRight,
  Info,
  AlertCircle,
  Check,
} from 'lucide-react';
import { Product, Review, User } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatUsd, formatIdr, convertUsdToIdr, convertIdrToUsd, formatPriceByLanguage } from '../data/products';
import { getReviewsForProduct } from '../data/reviews';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';
import { ModalPortal } from './ModalPortal';
import { localizeProduct, translateCategoryLabel } from '../i18n/productTranslations';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  currentUser: User | null;
  onOpenAuthModal: () => void;
  onAddReview: (productId: string, newReview: Review) => void;
  currencyMode: 'USD' | 'IDR';
  isFlashSaleActive?: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onBuyNow,
  currentUser,
  currencyMode,
  isFlashSaleActive = false,
}) => {
  const { language, t } = useLanguage();
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;

  const [activeTab, setActiveTab] = useState<'reviews' | 'description' | 'info'>('reviews');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);

  // Close on ESC key and prevent body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  // Reset tab and image index when a new product opens
  useEffect(() => {
    if (isOpen) {
      setActiveTab('reviews');
      setActiveImageIndex(0);
      setAddedFeedback(false);
      setSelectedTierIndex(0);
    }
  }, [isOpen, product?.id]);

  if (!isOpen || !product) return null;

  const localized = localizeProduct(product, language);
  const displayedReviews = getReviewsForProduct(localized, language);

  const activeTier = product.tiers?.[selectedTierIndex] || product.tiers?.[0];
  const activePriceIdr = activeTier?.price ?? product.priceIdr ?? (product.priceUsd ? convertUsdToIdr(product.priceUsd) : 0);
  const activePriceUsd = convertIdrToUsd(activePriceIdr);

  const activeProductWithTier: Product = {
    ...product,
    priceIdr: activePriceIdr,
    priceUsd: activePriceUsd,
    durationBadge: activeTier?.label ? activeTier.label.toUpperCase() : product.durationBadge,
    selectedTier: activeTier,
  };

  const isSoldOut = activePriceIdr <= 0 || product.availableStock === 0;
  const isFlashSaleEligible = !isSoldOut && isFlashSaleActive && product.category !== 'PRODUK AKUN';

  // Base promo & original in IDR (Single Source of Truth)
  const effectivePriceIdr =
    product.flashSalePriceUsd && !activeTier
      ? convertUsdToIdr(product.flashSalePriceUsd)
      : (isFlashSaleEligible && !product.discountPercent && !product.originalPriceIdr && !activeTier
          ? Math.round(activePriceIdr * 0.20)
          : activePriceIdr);

  const rawOriginalPriceIdr =
    product.originalPriceIdr ||
    (isFlashSaleEligible && !activeTier ? (product.originalPriceUsd ? convertUsdToIdr(product.originalPriceUsd) : activePriceIdr) : 0);

  // Formatted price strings using universal formatPriceByLanguage (Single Source of Truth)
  const displayPrice = formatPriceByLanguage(effectivePriceIdr, language);

  const originalDisplayPrice = rawOriginalPriceIdr > effectivePriceIdr
    ? formatPriceByLanguage(rawOriginalPriceIdr, language)
    : null;

  const discountPercent =
    product.discountPercent || (rawOriginalPriceIdr > effectivePriceIdr ? Math.round(((rawOriginalPriceIdr - effectivePriceIdr) / rawOriginalPriceIdr) * 100) : (isFlashSaleEligible ? 80 : 0));

  // Gallery images with boy characters
  const galleryImages = [
    '/foto/boy1.png',
    '/foto/boy2.png',
    '/foto/boy3.png',
    '/foto/boy4.png',
    '/hero-cards/boy-1.png',
  ];

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0));
  };

  const handleAddToCartClick = () => {
    if (isSoldOut) return;
    onAddToCart(activeProductWithTier);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  // Avatar background colors for reviewer initials (Red, Black, Dark Red theme)
  const avatarColors = [
    'bg-[#DC2626] text-white',
    'bg-[#090D16] text-white',
    'bg-[#7F1D1D] text-white',
    'bg-[#991B1B] text-white',
    'bg-[#450A0A] text-white',
    'bg-[#B91C1C] text-white',
  ];

  const reviewCountLabel = product.soldCount > 0 ? String(product.soldCount) : '2.5k';
  const totalReviewsCount = pick({
    id: `${reviewCountLabel} ulasan`,
    en: `${reviewCountLabel} reviews`,
    zh: `${reviewCountLabel} 条评价`,
    ms: `${reviewCountLabel} ulasan`,
  });

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      {/* Main Modal Card — Neobrutalism */}
      <div className="modal-content relative w-full max-w-4xl bg-[#FDFBF7] rounded-2xl shadow-[8px_8px_0px_#090D16] overflow-hidden border-2 border-[#090D16] flex flex-col font-space z-10">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-5 sm:right-5 w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] text-[#090D16] hover:bg-[#DC2626] hover:text-white transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none flex items-center justify-center cursor-pointer z-30"
          title="Tutup"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
        </button>

        {/* Scrollable Container for Modal Body */}
        <div className="overflow-y-auto slim-scrollbar flex-1">
          {/* TOP SECTION: TWO COLUMNS (GALLERY & PRODUCT INFO) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-8">
            {/* COLUMN 1: PRODUCT GALLERY */}
            <div className="flex flex-col gap-2.5 sm:gap-3">
              {/* Main Showcase Card */}
              <div className="relative h-44 xs:h-52 sm:h-64 md:h-auto md:aspect-square w-full rounded-2xl bg-[#DC2626] border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] p-3 sm:p-6 flex items-center justify-center overflow-hidden select-none group">
                {/* Brand Tag Badge */}
                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-md bg-white border-2 border-[#090D16] text-[9px] sm:text-[10px] font-black uppercase text-[#090D16] tracking-wider font-space shadow-[2px_2px_0px_#090D16]">
                    {product.categoryBadgeText || product.brand.toUpperCase()}
                  </span>
                </div>

                {/* Main Product Character Image */}
                <img
                  src={galleryImages[activeImageIndex]}
                  alt={localized.name}
                  className="w-auto h-auto max-h-[130px] xs:max-h-[160px] sm:max-h-[210px] md:max-h-none md:w-4/5 md:h-4/5 object-contain drop-shadow-md transition-all duration-200 transform group-hover:scale-105"
                />

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={handlePrevImage}
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border-2 border-[#090D16] text-[#090D16] shadow-[2px_2px_0px_#090D16] hover:bg-neutral-100 flex items-center justify-center transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  title="Gambar Sebelumnya"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white border-2 border-[#090D16] text-[#090D16] shadow-[2px_2px_0px_#090D16] hover:bg-neutral-100 flex items-center justify-center transition-all cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  title="Gambar Selanjutnya"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                </button>
              </div>

              {/* Thumbnails Row */}
              <div className="flex items-center gap-2 sm:gap-2.5">
                {galleryImages.slice(0, 3).map((img, idx) => {
                  const isActive = activeImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-white p-1 sm:p-1.5 flex items-center justify-center overflow-hidden transition-all duration-150 cursor-pointer border-2 ${
                        isActive
                          ? 'border-[#090D16] shadow-[3px_3px_0px_#DC2626] -translate-y-0.5'
                          : 'border-neutral-300 hover:border-[#090D16] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </button>
                  );
                })}

                {/* +2 Overflow Thumbnail */}
                <button
                  type="button"
                  onClick={() => setActiveImageIndex(3)}
                  className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-[#090D16] text-white font-black text-[11px] sm:text-xs flex items-center justify-center transition-all cursor-pointer border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] font-space ${
                    activeImageIndex >= 3 ? 'border-[#DC2626] shadow-[3px_3px_0px_#DC2626]' : 'hover:bg-[#DC2626]'
                  }`}
                  title="Lihat Gambar Lainnya"
                >
                  +2
                </button>
              </div>
            </div>

            {/* COLUMN 2: PRODUCT INFORMATION */}
            <div className="flex flex-col justify-between">
              <div>
                {/* Brand Logo & Product Name */}
                <div className="flex items-center gap-2.5 mb-2">
                  <BrandLogo brand={product.brand} size="md" />
                  <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight font-display uppercase">
                    {localized.name}
                  </h2>
                </div>

                {/* Short Description */}
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium mb-3">
                  {localized.description}
                </p>

                {/* Rating Row */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-neutral-800 font-space">
                    {product.rating || 4.9} ({totalReviewsCount})
                  </span>
                </div>

                {/* Price Row: Large Red IDR, Strikethrough Original, Discount Pill */}
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                  <span className="text-3xl sm:text-4xl font-black text-red-600 font-space tracking-tight">
                    {displayPrice}
                  </span>

                  {currencyMode === 'IDR' || language === 'id' ? (
                    <span className="text-xs sm:text-sm font-semibold text-neutral-400 font-space">
                      (~{formatUsd(convertIdrToUsd(effectivePriceIdr))})
                    </span>
                  ) : (
                    <span className="text-xs sm:text-sm font-semibold text-neutral-400 font-space">
                      (~{formatIdr(effectivePriceIdr)})
                    </span>
                  )}

                  {discountPercent > 0 && originalDisplayPrice && (
                    <span className="text-sm sm:text-base text-neutral-400 line-through font-space">
                      {originalDisplayPrice}
                    </span>
                  )}

                  {discountPercent > 0 && (
                    <span className="bg-[#DC2626] text-white text-[11px] font-black px-2.5 py-0.5 rounded-md font-space border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
                      -{discountPercent}%
                    </span>
                  )}
                </div>

                {/* Tiers / Package Selection (if product has tiers) */}
                {product.tiers && product.tiers.length > 0 && (
                  <div className="mb-4">
                    <label className="block text-[11px] font-black uppercase text-[#090D16] mb-1.5 font-space tracking-wide">
                      {pick({
                        id: 'Pilihan Paket & Durasi:',
                        en: 'Package & Duration Options:',
                        zh: '套餐与时长选择：',
                        ms: 'Pilihan Pakej & Tempoh:',
                      })}
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {product.tiers.map((tier, idx) => {
                        const isSelected = selectedTierIndex === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedTierIndex(idx)}
                            className={`p-2 sm:p-2.5 rounded-xl border-2 text-left font-space transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#090D16] bg-red-50 text-[#090D16] shadow-[3px_3px_0px_#DC2626] -translate-x-0.5 -translate-y-0.5'
                                : 'border-neutral-300 bg-white text-neutral-700 hover:border-[#090D16] hover:bg-neutral-50 shadow-[1px_1px_0px_#090D16]'
                            }`}
                          >
                            <span className="block text-xs font-black truncate">{tier.label}</span>
                            <span className="block text-[11px] font-bold text-[#DC2626] mt-0.5">
                              {formatPriceByLanguage(tier.price, language)}
                            </span>
                            {tier.note && (
                              <span className="inline-block text-[9px] font-bold text-[#991B1B] bg-red-100 px-1.5 py-0.2 rounded border border-red-300 mt-1">
                                {tier.note}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Stock Indicator */}
                <div className="mb-4">
                  {isSoldOut ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-neutral-600 bg-neutral-200 border-2 border-neutral-400 px-3 py-1 rounded-md font-space">
                      {pick({
                        id: 'Habis Terjual (Sold Out)',
                        en: 'Sold Out',
                        zh: '已售罄 (Sold Out)',
                        ms: 'Habis Dijual (Sold Out)',
                      })}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#991B1B] bg-red-50 px-3 py-1 rounded-md border-2 border-[#7F1D1D] shadow-[2px_2px_0px_#7F1D1D] font-space">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#DC2626]" />
                      {pick({
                        id: 'In Stock · Tersedia Sekarang',
                        en: 'In Stock · Available Now',
                        zh: '现货 · 立即开通',
                        ms: 'Dalam Stok · Tersedia Sekarang',
                      })}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons & Trust Indicators */}
              <div className="space-y-4 pt-1">
                {/* Purchase Buttons Row */}
                {isSoldOut ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-3.5 rounded-xl bg-neutral-300 text-neutral-600 text-xs font-black uppercase tracking-wider cursor-not-allowed font-space border-2 border-neutral-400"
                  >
                    SOLD OUT / HABIS TERJUAL
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    {/* BUY NOW Button */}
                    <button
                      type="button"
                      onClick={() => {
                        onBuyNow(activeProductWithTier);
                        onClose();
                      }}
                      className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_#090D16] transition-all duration-150 cursor-pointer font-space"
                    >
                      <Zap className="w-4 h-4 fill-current" />
                      <span>BUY NOW</span>
                    </button>

                    {/* ADD TO CART Button */}
                    <button
                      type="button"
                      onClick={handleAddToCartClick}
                      className="w-full sm:flex-1 py-3.5 px-6 rounded-xl bg-white hover:bg-neutral-50 text-[#090D16] border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] text-xs sm:text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_#090D16] transition-all duration-150 cursor-pointer font-space relative"
                    >
                      {addedFeedback ? (
                        <>
                          <Check className="w-4 h-4 text-[#DC2626] stroke-[3]" />
                          <span className="text-[#DC2626] font-black">DITAMBAHKAN!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
                          <span>ADD TO CART</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Trust Badges */}
                <div className="flex items-center justify-center sm:justify-start gap-2 sm:gap-3 pt-2 text-[11px] sm:text-xs font-black text-[#090D16] flex-wrap font-space">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>
                      {pick({
                        id: '100% Aman',
                        en: '100% Secure',
                        zh: '100% 安全保障',
                        ms: '100% Selamat',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
                    <Zap className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>
                      {pick({
                        id: 'Instant Delivery',
                        en: 'Instant Delivery',
                        zh: '即时发货',
                        ms: 'Penghantaran Pantas',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16]">
                    <Headphones className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span>
                      {pick({
                        id: '24/7 Support',
                        en: '24/7 Support',
                        zh: '24/7 全天候支持',
                        ms: 'Sokongan 24/7',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM SECTION: TABS NAVIGATION */}
          <div className="border-t-2 border-[#090D16]">
            <div className="border-b-2 border-[#090D16] px-4 sm:px-8 flex items-center gap-4 sm:gap-8 text-xs sm:text-sm font-black font-space bg-[#F5F2EA] overflow-x-auto no-scrollbar whitespace-nowrap">
              <button
                type="button"
                onClick={() => setActiveTab('description')}
                className={`py-3.5 transition-colors relative cursor-pointer uppercase ${
                  activeTab === 'description'
                    ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                    : 'text-neutral-600 hover:text-[#090D16]'
                }`}
              >
                <span>
                  {pick({
                    id: 'Deskripsi',
                    en: 'Description',
                    zh: '商品描述',
                    ms: 'Penerangan',
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`py-3.5 transition-colors relative cursor-pointer uppercase ${
                  activeTab === 'reviews'
                    ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                    : 'text-neutral-600 hover:text-[#090D16]'
                }`}
              >
                <span>
                  {pick({
                    id: `Customer Reviews (${reviewCountLabel})`,
                    en: `Customer Reviews (${reviewCountLabel})`,
                    zh: `客户评价 (${reviewCountLabel})`,
                    ms: `Ulasan Pelanggan (${reviewCountLabel})`,
                  })}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('info')}
                className={`py-3.5 transition-colors relative cursor-pointer uppercase ${
                  activeTab === 'info'
                    ? 'text-[#DC2626] border-b-2 border-[#DC2626]'
                    : 'text-neutral-600 hover:text-[#090D16]'
                }`}
              >
                <span>
                  {pick({
                    id: 'Informasi Produk',
                    en: 'Product Info',
                    zh: '产品信息',
                    ms: 'Maklumat Produk',
                  })}
                </span>
              </button>
            </div>

            {/* TAB CONTENT 1: CUSTOMER REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="p-5 sm:p-8 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
                  {/* Left Column: Rating Summary */}
                  <div className="md:col-span-4 flex flex-col items-center md:items-start justify-center pr-0 md:pr-4">
                    <div className="flex flex-col items-center md:items-start">
                      <div className="text-4xl sm:text-5xl font-black text-neutral-900 font-space leading-none mb-2">
                        {product.rating || 4.9}
                      </div>

                      <div className="flex text-amber-400 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>

                      <div className="text-xs text-neutral-500 font-medium mb-4">
                        {pick({
                          id: `dari ${totalReviewsCount}`,
                          en: `from ${totalReviewsCount}`,
                          zh: `基于 ${totalReviewsCount}`,
                          ms: `daripada ${totalReviewsCount}`,
                        })}
                      </div>
                    </div>

                    {/* Star Distribution Breakdown */}
                    <div className="w-full space-y-1.5 text-xs font-bold text-neutral-700">
                      <div className="flex items-center gap-2">
                        <span className="w-6 text-right font-space">5 ★</span>
                        <div className="flex-1 bg-neutral-200 border border-[#090D16] h-2.5 rounded-sm overflow-hidden">
                          <div className="bg-[#DC2626] h-full w-[92%]" />
                        </div>
                        <span className="w-8 text-right font-space text-neutral-800 font-black">92%</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 text-right font-space">4 ★</span>
                        <div className="flex-1 bg-neutral-200 border border-[#090D16] h-2.5 rounded-sm overflow-hidden">
                          <div className="bg-[#DC2626] h-full w-[6%]" />
                        </div>
                        <span className="w-8 text-right font-space text-neutral-800 font-black">6%</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 text-right font-space">3 ★</span>
                        <div className="flex-1 bg-neutral-200 border border-[#090D16] h-2.5 rounded-sm overflow-hidden">
                          <div className="bg-[#DC2626] h-full w-[1%]" />
                        </div>
                        <span className="w-8 text-right font-space text-neutral-800 font-black">1%</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 text-right font-space">2 ★</span>
                        <div className="flex-1 bg-neutral-200 border border-[#090D16] h-2.5 rounded-sm overflow-hidden">
                          <div className="bg-neutral-400 h-full w-[1%]" />
                        </div>
                        <span className="w-8 text-right font-space text-neutral-800 font-black">1%</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 text-right font-space">1 ★</span>
                        <div className="flex-1 bg-neutral-200 border border-[#090D16] h-2.5 rounded-sm overflow-hidden">
                          <div className="bg-neutral-400 h-full w-[0%]" />
                        </div>
                        <span className="w-8 text-right font-space text-neutral-800 font-black">0%</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Scrollable Reviews List */}
                  <div className="md:col-span-8 border-t-2 md:border-t-0 md:border-l-2 border-[#090D16] pt-5 md:pt-0 md:pl-6">
                    <div className="max-h-[230px] sm:max-h-[260px] overflow-y-auto slim-scrollbar pr-3 space-y-3">
                      {displayedReviews.length === 0 ? (
                        <div className="py-10 px-4 text-center flex flex-col items-center justify-center space-y-2.5">
                          <div className="w-12 h-12 rounded-xl bg-white border-2 border-[#090D16] shadow-[2px_2px_0px_#090D16] flex items-center justify-center text-neutral-400">
                            <Star className="w-6 h-6 stroke-[1.5]" />
                          </div>
                          <h4 className="text-sm font-black text-[#090D16] font-display uppercase">
                            {{
                              id: 'Belum Ada Ulasan untuk Produk Ini',
                              en: 'No Reviews Yet for This Product',
                              zh: '该商品暂无评价',
                              ms: 'Belum Ada Ulasan untuk Produk Ini',
                            }[language]}
                          </h4>
                          <p className="text-xs text-neutral-600 max-w-sm">
                            {{
                              id: 'Jadilah pelanggan pertama yang memberikan ulasan setelah menyelesaikan pesanan!',
                              en: 'Be the first buyer to leave a review after completing your order!',
                              zh: '成为完成订单后首位留下评价的用户！',
                              ms: 'Jadilah pembeli pertama yang memberi ulasan selepas membuat pesanan!',
                            }[language]}
                          </p>
                        </div>
                      ) : (
                        displayedReviews.map((rev, idx) => {
                          const initial = rev.userName.charAt(0).toUpperCase();
                          const colorClass = avatarColors[idx % avatarColors.length];

                          return (
                            <div key={rev.id || idx} className="p-3 rounded-xl border-2 border-[#090D16] bg-white shadow-[2px_2px_0px_#090D16] space-y-1.5">
                              {/* Reviewer Header */}
                              <div className="flex items-center gap-2.5">
                                {/* Initial Badge or Avatar */}
                                <div
                                  className={`w-8 h-8 rounded-lg border-2 border-[#090D16] flex items-center justify-center font-black text-xs shadow-[1px_1px_0px_#090D16] font-space flex-shrink-0 ${colorClass}`}
                                >
                                  {initial}
                                </div>

                                <div className="flex-1 min-w-0">
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    <h4 className="text-xs sm:text-sm font-black text-[#090D16] truncate font-space">
                                      {rev.userName}
                                    </h4>
                                    <span className="inline-flex items-center gap-1 text-[10px] font-black text-[#991B1B] bg-red-100 border border-red-300 px-1.5 py-0.2 rounded font-space">
                                      <Check className="w-3 h-3 text-[#DC2626] stroke-[3]" />
                                      Verified Purchase
                                    </span>
                                    <span className="text-[10px] text-neutral-400 font-space">
                                      · {rev.date}
                                    </span>
                                  </div>

                                  <div className="flex text-amber-500 mt-0.5">
                                    {[...Array(rev.rating || 5)].map((_, i) => (
                                      <Star key={i} className="w-3 h-3 fill-current" />
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Review Comment Text */}
                              <p className="text-xs text-neutral-800 leading-relaxed font-medium">
                                {rev.comment}
                              </p>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Disclaimer */}
                <div className="mt-5 pt-3 border-t-2 border-[#090D16] flex items-center justify-center gap-1.5 text-[11px] text-neutral-600 text-center font-bold font-space">
                  <AlertCircle className="w-3.5 h-3.5 text-[#DC2626] flex-shrink-0" />
                  <span>
                    {{
                      id: 'Ulasan ini adalah contoh tampilan. Data ulasan dapat bervariasi tergantung produk dan pelanggan.',
                      en: 'These reviews are sample representations. Review data may vary depending on the product and customer.',
                      zh: '此评价仅为界面效果展示，实际评价内容可能根据商品及买家有所不同。',
                      ms: 'Ulasan ini adalah contoh paparan. Data ulasan mungkin berbeza bergantung pada produk dan pelanggan.',
                    }[language]}
                  </span>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: DESKRIPSI */}
            {activeTab === 'description' && (
              <div className="p-5 sm:p-8 pt-6 space-y-4">
                <div>
                  <h4 className="text-xs font-black uppercase text-neutral-400 tracking-wider mb-2 font-space">
                    {pick({
                      id: 'Tentang Produk Ini',
                      en: 'About This Product',
                      zh: '关于此商品',
                      ms: 'Tentang Produk Ini',
                    })}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {localized.description}
                  </p>
                </div>

                {localized.features && localized.features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-black uppercase text-neutral-400 tracking-wider mb-2 font-space">
                      {pick({
                        id: 'Fitur & Keunggulan',
                        en: 'Features & Benefits',
                        zh: '功能与优势',
                        ms: 'Ciri & Kelebihan',
                      })}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {localized.features.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-neutral-800 font-medium">
                          <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT 3: INFORMASI PRODUK */}
            {activeTab === 'info' && (
              <div className="p-5 sm:p-8 pt-6 space-y-4">
                <h4 className="text-xs font-black uppercase text-neutral-400 tracking-wider mb-2 font-space">
                  {pick({
                    id: 'Spesifikasi & Syarat Layanan',
                    en: 'Specifications & Terms of Service',
                    zh: '规格与服务条款',
                    ms: 'Spesifikasi & Terma Perkhidmatan',
                  })}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-space">
                  <div className="bg-white p-3.5 rounded-xl border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16]">
                    <span className="text-[10px] uppercase font-black text-neutral-500 block mb-0.5">
                      {pick({
                        id: 'Durasi Akun',
                        en: 'Account Duration',
                        zh: '账号时长',
                        ms: 'Tempoh Akaun',
                      })}
                    </span>
                    <span className="font-black text-base text-[#090D16]">{localized.durationBadge || '30 Hari'}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16]">
                    <span className="text-[10px] uppercase font-black text-neutral-500 block mb-0.5">
                      {pick({
                        id: 'Kategori',
                        en: 'Category',
                        zh: '商品分类',
                        ms: 'Kategori',
                      })}
                    </span>
                    <span className="font-black text-base text-[#090D16]">{translateCategoryLabel(product.category, language)}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16]">
                    <span className="text-[10px] uppercase font-black text-neutral-500 block mb-0.5">
                      {pick({
                        id: 'Garansi',
                        en: 'Warranty',
                        zh: '售后质保',
                        ms: 'Jaminan',
                      })}
                    </span>
                    <span className="font-black text-base text-[#090D16]">{localized.warrantyText || 'Garansi Penuh 30 Hari'}</span>
                  </div>
                  <div className="bg-white p-3.5 rounded-xl border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16]">
                    <span className="text-[10px] uppercase font-black text-neutral-500 block mb-0.5">
                      {pick({
                        id: 'Waktu Pengiriman',
                        en: 'Delivery Time',
                        zh: '发货时效',
                        ms: 'Masa Penghantaran',
                      })}
                    </span>
                    <span className="font-black text-base text-[#090D16]">{localized.deliveryTime || 'Instant 1-3 Menit'}</span>
                  </div>
                </div>

                {product.specs && Object.keys(product.specs).length > 0 && (
                  <div className="pt-2 font-space">
                    <h5 className="text-[11px] font-black text-[#090D16] uppercase mb-2">Detail Spesifikasi:</h5>
                    <div className="space-y-1.5">
                      {Object.entries(product.specs).map(([key, val]) => (
                        <div key={key} className="flex justify-between text-xs py-1.5 px-2 bg-white border border-[#090D16] rounded-md">
                          <span className="text-neutral-600 font-bold">{key}:</span>
                          <span className="font-black text-[#090D16]">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};
