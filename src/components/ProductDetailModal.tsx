import React, { useState } from 'react';
import {
  X,
  Star,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Lock,
  ShoppingCart,
  MessageSquare,
  Sparkles,
  Send,
  UserCheck,
} from 'lucide-react';
import { Product, Review, User } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatUsd, formatIdr, convertUsdToIdr } from '../data/products';
import { getReviewsForProduct } from '../data/reviews';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';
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
  onOpenAuthModal,
  onAddReview,
  currencyMode,
  isFlashSaleActive = false,
}) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  const [userRating, setUserRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  if (!isOpen || !product) return null;

  const localized = localizeProduct(product, language);
  const displayedReviews = getReviewsForProduct(localized, language);
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;

  const isSoldOut = product.priceUsd < 2;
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

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !reviewComment.trim()) return;

    setIsSubmittingReview(true);
    setTimeout(() => {
      const newRev: Review = {
        id: `rev-${Date.now()}`,
        userName: currentUser.name,
        userCity: 'Indonesia',
        avatar: currentUser.avatar,
        rating: userRating,
        date: 'Baru saja',
        comment: reviewComment.trim(),
        isVerified: true,
        productVariant: product.durationBadge,
      };

      onAddReview(product.id, newRev);
      setReviewComment('');
      setIsSubmittingReview(false);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-neutral-200 overflow-hidden relative">
        {/* Header Bar */}
        <div className="p-4 sm:p-6 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
          <div className="flex items-center gap-3">
            <BrandLogo brand={product.brand} size="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-neutral-900 text-white uppercase tracking-wider">
                  {translateCategoryLabel(product.category, language)}
                </span>
                <span className="bg-[#c3f53b] text-neutral-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {localized.durationBadge}
                </span>
                {isSoldOut ? (
                  <span className="bg-neutral-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase font-space">
                    {pick({ id: 'HABIS TERJUAL', en: 'SOLD OUT', zh: '已售罄', ms: 'HABIS DIJUAL' })}
                  </span>
                ) : isFlashSaleActive ? (
                  <span className="bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase animate-pulse">
                    FLASH SALE -80%
                  </span>
                ) : null}
              </div>
              <h2 className="text-lg sm:text-xl font-black text-neutral-900 uppercase tracking-tight mt-0.5">
                {localized.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-neutral-800 hover:bg-neutral-200/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs (Details / Reviews) */}
        <div className="flex border-b border-neutral-200 bg-white px-6">
          <button
            onClick={() => setActiveTab('details')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
              activeTab === 'details'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            {pick({
              id: 'Spesifikasi & Garansi',
              en: 'Specs & Warranty',
              zh: '规格与质保',
              ms: 'Spesifikasi & Jaminan',
            })}
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'reviews'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-neutral-500 hover:text-neutral-800'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>
              {pick({
                id: `Ulasan Pembeli (${displayedReviews.length})`,
                en: `Customer Reviews (${displayedReviews.length})`,
                zh: `买家评价 (${displayedReviews.length})`,
                ms: `Ulasan Pembeli (${displayedReviews.length})`,
              })}
            </span>
            <span className="bg-amber-100 text-amber-900 text-[10px] px-1.5 py-0.2 rounded-full font-bold">
              ★ {product.rating}
            </span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {activeTab === 'details' ? (
            <>
              {/* Highlight Guarantee Box */}
              <div className="bg-[#f8f9ff] border border-red-100 rounded-2xl p-4 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-neutral-900 uppercase tracking-tight">
                    {pick({
                      id: 'Jaminan Akun Private & Legal 100%',
                      en: '100% Legal & Private Account Guarantee',
                      zh: '100% 正版独享账号保障',
                      ms: 'Jaminan Akaun Peribadi & Sah 100%',
                    })}
                  </h4>
                  <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                    {pick({
                      id: 'Akun personal langsung dari kami dengan email dan password eksklusif milik Anda. Tanpa sharing, tanpa limit gangguan dari pengguna lain, dan bergaransi penuh penggantian akun baru selama periode aktif.',
                      en: 'Direct personal account with exclusive credentials. No shared usage, no disruption limits, and protected by full replacement warranty throughout the active period.',
                      zh: '为您提供专属个人邮箱与密码的独享账号。绝不共享，无他人干扰限制，并在整个有效期内享有全额换新质保。',
                      ms: 'Akaun peribadi terus daripada kami dengan e-mel dan kata laluan eksklusif milik anda. Tiada perkongsian, tiada had gangguan, dan dilindungi jaminan penggantian penuh sepanjang tempoh aktif.',
                    })}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-black text-neutral-900 uppercase tracking-wider mb-2 font-space">
                  {pick({
                    id: 'Deskripsi Layanan',
                    en: 'Service Description',
                    zh: '服务说明',
                    ms: 'Penerangan Perkhidmatan',
                  })}
                </h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {localized.description}{' '}
                  {pick({
                    id: 'Langganan ini mencakup akses langsung ke antarmuka web, API, atau IDE sesuai paket yang Anda pilih. Nikmati kecepatan komputasi server prioritas tertinggi tanpa antre.',
                    en: 'This subscription includes direct access to web, API, or IDE environments. Experience top priority high-speed server computing without queue delays.',
                    zh: '此订阅包含直接访问网页端、API 或 IDE 开发环境的权限，享受最高优先级高速算力服务，无需排队等待。',
                    ms: 'Langganan ini merangkumi akses terus ke antara muka web, API atau IDE mengikut pakej pilihan anda. Nikmati kelajuan pengkomputeran pelayan keutamaan tertinggi tanpa beratur.',
                  })}
                </p>
              </div>

              {/* Key Features List */}
              <div>
                <h4 className="text-xs font-black text-neutral-900 uppercase tracking-wider mb-2.5 font-space">
                  {t('detail.features')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {localized.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-neutral-700 bg-neutral-50 p-2.5 rounded-xl border border-neutral-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications Table */}
              <div>
                <h4 className="text-xs font-black text-neutral-900 uppercase tracking-wider mb-2.5 font-space">
                  {pick({
                    id: 'Spesifikasi Teknis',
                    en: 'Technical Specifications',
                    zh: '技术规格',
                    ms: 'Spesifikasi Teknikal',
                  })}
                </h4>
                <div className="bg-neutral-50 rounded-2xl p-3 border border-neutral-200 divide-y divide-neutral-200/60">
                  {Object.entries(localized.specs).map(([k, v]) => (
                    <div
                      key={k}
                      className="py-2 px-1 flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-neutral-500">{k}</span>
                      <span className="font-black text-neutral-900">{v}</span>
                    </div>
                  ))}
                  <div className="py-2 px-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-500">
                      {pick({
                        id: 'Metode Pengiriman',
                        en: 'Delivery Method',
                        zh: '发货方式',
                        ms: 'Kaedah Penghantaran',
                      })}
                    </span>
                    <span className="font-bold text-red-600 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> {localized.deliveryTime}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* Reviews Tab */
            <div className="space-y-6">
              {/* Rating Summary Header */}
              <div className="bg-amber-50/60 border border-amber-200/70 rounded-2xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-amber-400 text-neutral-950 flex flex-col items-center justify-center font-black">
                    <span className="text-lg leading-none">{product.rating}</span>
                    <span className="text-[9px] uppercase">/ 5.0</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-amber-500 fill-amber-500"
                        />
                      ))}
                    </div>
                    <p className="text-xs font-bold text-amber-950 mt-1">
                      {pick({
                        id: `Berdasarkan ${product.soldCount} pembelian terverifikasi`,
                        en: `Based on ${product.soldCount} verified purchases`,
                        zh: `基于 ${product.soldCount} 笔已验证订单`,
                        ms: `Berdasarkan ${product.soldCount} pembelian disahkan`,
                      })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="space-y-3">
                {displayedReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={rev.avatar}
                          alt={rev.userName}
                          className="w-8 h-8 rounded-full object-cover border border-neutral-300"
                        />
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-neutral-900">
                              {rev.userName}
                            </span>
                            {rev.isVerified && (
                              <span className="inline-flex items-center gap-0.5 text-[9px] font-black bg-emerald-100 text-emerald-800 px-1.5 py-0.2 rounded-full">
                                <UserCheck className="w-2.5 h-2.5" />
                                {pick({
                                  id: 'Pembeli Terverifikasi',
                                  en: 'Verified Buyer',
                                  zh: '已验证买家',
                                  ms: 'Pembeli Disahkan',
                                })}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-neutral-400">
                            {rev.userCity} • {rev.date}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center text-amber-500">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-current"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-neutral-700 leading-relaxed font-medium">
                      "{rev.comment}"
                    </p>

                    {rev.productVariant && (
                      <span className="inline-block text-[10px] font-semibold text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                        {pick({ id: 'Varian:', en: 'Variant:', zh: '规格:', ms: 'Varian:' })} {rev.productVariant}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Review Box / Gate for Logged In User */}
              <div className="bg-white rounded-2xl border-2 border-dashed border-neutral-300 p-4">
                <h4 className="text-xs font-black text-neutral-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>{t('detail.write_review')}</span>
                </h4>

                {currentUser ? (
                  <form onSubmit={handleSubmitReview} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-neutral-700">
                        Rating:
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setUserRating(star)}
                            className="p-1 text-amber-400 hover:scale-110 transition-transform"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= userRating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-neutral-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <textarea
                      required
                      rows={3}
                      placeholder={pick({
                        id: 'Bagikan pengalaman Anda menggunakan akun ini (pengiriman, kestabilan, kecepatan)...',
                        en: 'Share your experience using this account (delivery, stability, speed)...',
                        zh: '分享您使用此账号的体验（发货速度、稳定性、响应速度）...',
                        ms: 'Kongsi pengalaman anda menggunakan akaun ini (penghantaran, kestabilan, kelajuan)...',
                      })}
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      className="w-full text-xs p-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                    />

                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-neutral-500 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <b>{currentUser.name}</b>
                      </span>
                      <button
                        type="submit"
                        disabled={isSubmittingReview || !reviewComment.trim()}
                        className="px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer font-space"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isSubmittingReview ? t('detail.submitting') : t('detail.submit_review')}</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-4 space-y-2">
                    <p className="text-xs text-neutral-600">
                      {t('detail.need_login')}
                    </p>
                    <button
                      type="button"
                      onClick={onOpenAuthModal}
                      className="px-5 py-2 rounded-full bg-[#1c1d22] hover:bg-neutral-900 text-white text-xs font-black uppercase tracking-wider shadow-sm cursor-pointer font-space"
                    >
                      {t('nav.sign_in')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer (Sticky Price & Action Buttons) */}
        <div className="p-4 sm:p-5 border-t border-neutral-200 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-baseline gap-2">
            <div>
              <span className="text-[10px] block font-bold text-neutral-400 uppercase tracking-wider font-space">
                {pick({ id: 'Total Harga', en: 'Total Price', zh: '总价', ms: 'Jumlah Harga' })}
              </span>
              <div className="flex flex-wrap items-baseline gap-1.5 font-space">
                <span className="text-2xl sm:text-3xl font-black text-red-600">
                  {displayPrice}
                </span>
                {currencyMode === 'IDR' && (
                  <span className="text-xs font-semibold text-neutral-400">
                    (~{formatUsd(effectivePriceUsd)})
                  </span>
                )}
                <span className="text-xs font-bold text-neutral-500">
                  {product.priceUnit}
                </span>
                {(isFlashSaleActive || product.discountPercent) && (
                  <span className="text-xs text-neutral-400 line-through">
                    {originalDisplayPrice}
                  </span>
                )}
              </div>
            </div>
          </div>

          {isSoldOut ? (
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                disabled
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-neutral-400 text-white text-xs font-black uppercase tracking-wider cursor-not-allowed font-space shadow-none opacity-90"
              >
                {pick({ id: 'HABIS TERJUAL (SOLD OUT)', en: 'SOLD OUT', zh: '商品已售罄 (SOLD OUT)', ms: 'HABIS DIJUAL (SOLD OUT)' })}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="flex-1 sm:flex-none px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-50 text-neutral-800 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer font-space"
              >
                <ShoppingCart className="w-4 h-4 text-red-600" />
                <span>+ {t('nav.cart')}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onBuyNow(product);
                  onClose();
                }}
                className="flex-1 sm:flex-none px-7 py-3.5 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 active:scale-95 text-white text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md shadow-red-600/30 cursor-pointer font-space"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>{t('product.buy')}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
