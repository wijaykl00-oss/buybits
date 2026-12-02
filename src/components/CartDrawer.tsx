import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Plus, Minus, Clock, RotateCcw } from 'lucide-react';
import { CartItem } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatUsd, formatIdr, formatUsdAsIdr, convertUsdToIdr, convertIdrToUsd, formatPriceByLanguage, ALL_PRODUCTS, FLASH_SALE_PRODUCTS } from '../data/products';
import { useExchangeRate, formatUsdt } from '../services/currencyService';
import {
  computeCartSignature,
  getPendingCheckoutDraft,
  clearPendingCheckoutDraft,
  getRemainingSecondsFromIso,
  PendingCheckoutDraft,
} from '../services/orderService';
import { useLanguage } from '../context/LanguageContext';
import { localizeProduct } from '../i18n/productTranslations';
import { Language } from '../i18n/translations';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
  currencyMode: 'USD' | 'IDR';
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  currencyMode,
}) => {
  const { language, t } = useLanguage();
  const { rate: currentExchangeRate, rates } = useExchangeRate();
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;
  const [savedDraft, setSavedDraft] = useState<PendingCheckoutDraft | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const draft = getPendingCheckoutDraft();
    const currentSig = computeCartSignature(items);
    if (draft && draft.cartSignature === currentSig) {
      setSavedDraft(draft);
    } else {
      setSavedDraft(null);
    }
  }, [isOpen, items]);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const totalIdr = items.reduce((sum, item) => {
    const catalogProduct =
      FLASH_SALE_PRODUCTS.find((p) => p.id === item.product.id) ||
      ALL_PRODUCTS.find((p) => p.id === item.product.id) ||
      item.product;
    const baseIdr =
      item.product.selectedTier?.price ??
      item.finalPriceIdr ??
      catalogProduct.priceIdr ??
      item.product.priceIdr ??
      convertUsdToIdr(item.finalPriceUsd);
    return sum + baseIdr * item.quantity;
  }, 0);
  const totalUsd = convertIdrToUsd(totalIdr);

  return createPortal(
    <div className="fixed inset-0 z-[99999] overflow-hidden animate-in fade-in duration-200">
      <div
        className="absolute inset-0 bg-black/60 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10 h-full">
        <div className="w-screen max-w-md bg-[#111116] border-l border-[rgba(255,122,0,0.28)] shadow-[-12px_0px_40px_rgba(0,0,0,0.7)] flex flex-col h-full text-[#FFFFFF]">
          {/* Cart Header */}
          <div className="p-5 border-b border-[rgba(255,122,0,0.25)] flex items-center justify-between bg-gradient-to-r from-[#2A0D12] via-[#1A0B10] to-[#111116]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF7A00] to-[#FF9D24] text-[#09090D] shadow-[0_0_14px_rgba(255,122,0,0.45)] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#FFFFFF] uppercase tracking-tight font-display">
                  {t('cart.title')}
                </h3>
                <p className="text-[11px] text-[#A1A1AA] font-bold">
                  {t('cart.selected_items', { count: items.length })}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-white/15 bg-[#17171D] text-[#A1A1AA] hover:border-[#FF7A00] hover:text-white transition-colors duration-150 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto slim-scrollbar p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-[#17171D] border border-[rgba(255,122,0,0.28)] shadow-[0_0_20px_rgba(255,122,0,0.12)] flex items-center justify-center text-[#FF7A00]">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-black text-[#FFFFFF] uppercase font-display">
                  {t('cart.empty_title')}
                </h4>
                <p className="text-xs text-[#A1A1AA] max-w-xs">
                  {t('cart.empty_desc')}
                </p>
                <button
                  onClick={onClose}
                  className="chakra-btn-primary px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer mt-2 font-space"
                >
                  {t('cart.start_shopping')}
                </button>
              </div>
            ) : (
              items.map((item) => {
                const catalogProduct =
                  FLASH_SALE_PRODUCTS.find((p) => p.id === item.product.id) ||
                  ALL_PRODUCTS.find((p) => p.id === item.product.id) ||
                  item.product;
                const localizedProduct = localizeProduct(catalogProduct, language);
                const itemBaseIdr =
                  item.product.selectedTier?.price ??
                  item.finalPriceIdr ??
                  catalogProduct.priceIdr ??
                  item.product.priceIdr ??
                  convertUsdToIdr(item.finalPriceUsd);
                const itemUnitFormatted = formatPriceByLanguage(itemBaseIdr, language);
                const itemTotalFormatted = formatPriceByLanguage(itemBaseIdr * item.quantity, language);

                const itemKey = item.product.selectedTier
                  ? `${item.product.id}-${item.product.selectedTier.label}`
                  : item.product.id;

                return (
                  <div
                    key={itemKey}
                    className="p-3.5 rounded-xl bg-[#17171D] border border-[rgba(255,122,0,0.22)] hover:border-[#FF7A00]/60 flex items-center gap-3 relative group transition-colors"
                  >
                    <div className="p-0.5 rounded-lg bg-[#111116] border border-white/10">
                      <BrandLogo brand={item.product.brand} size="sm" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-black text-[#FFFFFF] uppercase truncate font-display">
                          {localizedProduct.name}
                        </h4>
                        {item.isFlashSale && (
                          <span className="text-[9px] font-black bg-[#A51D24] text-white px-1.5 py-0.5 rounded-md border border-white/10">
                            -80%
                          </span>
                        )}
                      </div>

                      <span className="text-[10px] font-semibold text-[#A1A1AA] block">
                        {item.product.selectedTier?.label || localizedProduct.durationBadge}
                      </span>

                      <div className="flex items-center justify-between mt-2">
                        <div>
                          <span className="text-xs font-black text-[#FF9D24]">
                            {itemTotalFormatted}
                          </span>
                          {item.quantity > 1 && (
                            <span className="text-[10px] text-[#A1A1AA]/80 block font-space">
                              ({itemUnitFormatted} / item)
                            </span>
                          )}
                        </div>

                        {/* Quantity Counter */}
                        <div className="flex items-center border border-white/15 rounded-lg bg-[#111116] overflow-hidden">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="p-1.5 hover:bg-[#FF7A00] hover:text-[#09090D] text-[#A1A1AA] transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-black text-[#FFFFFF] border-x border-white/15">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="p-1.5 hover:bg-[#FF7A00] hover:text-[#09090D] text-[#A1A1AA] transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-[#A1A1AA] hover:text-[#FF7A00] p-1.5 transition-colors cursor-pointer border border-transparent hover:border-[#FF7A00]/40 rounded-lg"
                      title="Hapus item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[rgba(255,122,0,0.25)] bg-[#09090D] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#A1A1AA] font-medium">
                  <span>
                    {{
                      id: 'Subtotal (IDR):',
                      en: 'Subtotal (USD):',
                      zh: '商品小计 (CNY):',
                      ms: 'Jumlah Kecil (MYR):',
                    }[language] || 'Subtotal:'}
                  </span>
                  <span className="font-black text-[#FFFFFF]">{formatPriceByLanguage(totalIdr, language)}</span>
                </div>
                <div className="flex justify-between text-[#A1A1AA]">
                  <span>
                    {{
                      id: `Kurs ($1 = ${formatIdr(currentExchangeRate)}):`,
                      en: `Rate ($1 = ${formatIdr(currentExchangeRate)}):`,
                      zh: `参考汇率 (1 CNY ≈ ${formatIdr(Math.round(currentExchangeRate / (rates?.USD_CNY || 6.67)))}):`,
                      ms: `Kadar Tukaran (1 MYR ≈ ${formatIdr(Math.round(currentExchangeRate / (rates?.USD_MYR || 4.12)))}):`,
                    }[language]}
                  </span>
                  <span className="font-black text-[#FF9D24]">
                    {{
                      id: 'Otomatis QRIS',
                      en: 'Auto QRIS',
                      zh: '自动 QRIS',
                      ms: 'QRIS Automatik',
                    }[language]}
                  </span>
                </div>
                <div className="flex justify-between items-baseline text-[#FFFFFF] pt-2 border-t border-white/10">
                  <div>
                    <span className="text-sm font-black block font-space">
                      {{
                        id: 'Total Bayar:',
                        en: 'Total Payment:',
                        zh: '应付总额:',
                        ms: 'Jumlah Bayaran:',
                      }[language] || 'Total:'}
                    </span>
                    {language !== 'id' && (
                      <span className="text-[10px] text-[#A1A1AA] font-bold font-space">
                        (Konversi QRIS: {formatIdr(totalIdr)})
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-base sm:text-lg text-[#FF9D24] font-mono font-black block">
                      {formatPriceByLanguage(totalIdr, language)}
                    </span>
                    {language !== 'id' && (
                      <span className="text-[11px] text-[#A1A1AA] font-bold block font-space font-mono">
                        ≈ {formatIdr(totalIdr)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Saved Unpaid Order / Checkout Draft Card */}
              {savedDraft && (
                <div className="p-3 rounded-xl bg-[#FF7A00]/10 border border-[#FF7A00]/40 space-y-2 text-xs font-space">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-black text-[#FF9D24] uppercase text-[11px]">
                      <Clock className="w-3.5 h-3.5 text-[#FF7A00]" />
                      {savedDraft.activeOrder
                        ? pick({
                            id: `Belum Dibayar • #${savedDraft.activeOrder.orderNumber}`,
                            en: `Unpaid Order • #${savedDraft.activeOrder.orderNumber}`,
                            zh: `待支付订单 • #${savedDraft.activeOrder.orderNumber}`,
                            ms: `Belum Dibayar • #${savedDraft.activeOrder.orderNumber}`,
                          })
                        : pick({
                            id: 'Draf Pemesanan Tersimpan',
                            en: 'Saved Checkout Draft',
                            zh: '已保存结账草稿',
                            ms: 'Draf Pesanan Disimpan',
                          })}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        clearPendingCheckoutDraft();
                        setSavedDraft(null);
                      }}
                      className="inline-flex items-center gap-1 text-[10px] font-black text-[#A1A1AA] hover:text-[#FF7A00] cursor-pointer"
                      title="Hapus draf pesanan"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{pick({ id: 'Reset', en: 'Reset', zh: '重置', ms: 'Reset' })}</span>
                    </button>
                  </div>

                  <div className="text-[11px] text-[#FFFFFF] font-bold space-y-0.5">
                    {savedDraft.activeOrder ? (
                      <>
                        <div>
                          {savedDraft.activeOrder.paymentCurrency === 'USDT' && savedDraft.activeOrder.totalUsdt
                            ? `${formatUsdt(savedDraft.activeOrder.totalUsdt)} (USDT BEP20)`
                            : `${formatIdr(savedDraft.activeOrder.finalTotalIdr)} (QRIS)`}
                          {' · '}
                          <span className="text-[#FF9D24] font-mono">
                            {Math.floor(getRemainingSecondsFromIso(savedDraft.activeOrder.expiresAt, 0) / 60)}m tersisa
                          </span>
                        </div>
                        <div className="text-[10px] text-[#A1A1AA] truncate">
                          {savedDraft.activeOrder.customerName} ({savedDraft.activeOrder.customerEmail})
                        </div>
                      </>
                    ) : (
                      <div className="text-[10px] text-[#A1A1AA] truncate">
                        {savedDraft.customerName || 'Pelanggan'} • {savedDraft.customerEmail || 'Email tersimpan'} ({savedDraft.paymentMethod === 'USDT_BEP20' ? 'USDT BEP20' : 'QRIS'})
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="bg-[#17171D] border border-emerald-500/35 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  {{
                    id: 'Instant Delivery ke Email & WhatsApp setelah bayar.',
                    en: 'Instant automated delivery to Email & WhatsApp.',
                    zh: '付款后自动极速发送至您的邮箱和 WhatsApp。',
                    ms: 'Penghantaran automatik segera ke E-mel & WhatsApp selepas bayar.',
                  }[language]}
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="chakra-btn-primary w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer font-space"
              >
                <span>
                  {savedDraft?.activeOrder
                    ? pick({
                        id: `Lanjutkan Pembayaran (#${savedDraft.activeOrder.orderNumber})`,
                        en: `Resume Payment (#${savedDraft.activeOrder.orderNumber})`,
                        zh: `继续支付 (#${savedDraft.activeOrder.orderNumber})`,
                        ms: `Teruskan Pembayaran (#${savedDraft.activeOrder.orderNumber})`,
                      })
                    : savedDraft
                    ? pick({
                        id: 'Lanjutkan Checkout Tersimpan',
                        en: 'Resume Saved Checkout',
                        zh: '继续已保存结账',
                        ms: 'Teruskan Checkout Disimpan',
                      })
                    : `${t('cart.checkout_btn')} (${formatPriceByLanguage(totalIdr, language)})`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
