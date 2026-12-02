import React, { useState } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Package,
  Calendar,
  Send,
  UploadCloud,
  FileImage,
  MessageCircle,
} from 'lucide-react';
import { Order } from '../types';
import { formatIdr, formatPriceByLanguage, formatUsdt } from '../services/currencyService';
import { lookupOrder, saveOrderToLocalStore } from '../services/orderService';
import { useLanguage } from '../context/LanguageContext';
import { ModalPortal } from './ModalPortal';

interface OrderLookupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenUploadProof?: (order: Order) => void;
}

export const OrderLookupModal: React.FC<OrderLookupModalProps> = ({
  isOpen,
  onClose,
  onOpenUploadProof,
}) => {
  const { language, t } = useLanguage();
  const [orderQuery, setOrderQuery] = useState('');
  const [emailQuery, setEmailQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderQuery.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);
    setSearchedOrder(null);

    try {
      // Try server lookup first so admin approvals/rejections sync immediately
      const url = `/api/orders/${encodeURIComponent(orderQuery.trim())}${
        emailQuery.trim() ? `?email=${encodeURIComponent(emailQuery.trim())}` : ''
      }`;
      const res = await fetch(url).catch(() => null);

      if (res && res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.success && data?.order) {
          saveOrderToLocalStore(data.order);
          setSearchedOrder(data.order);
          setIsLoading(false);
          return;
        }
      }

      // Fallback to local persistent store if server unavailable or order only in localStorage
      const local = lookupOrder(orderQuery.trim(), emailQuery.trim());
      if (local) {
        setSearchedOrder(local);
        setIsLoading(false);
        return;
      }

      const errData = res ? await res.json().catch(() => null) : null;
      throw new Error(
        errData?.error || 'Pesanan tidak ditemukan. Periksa kembali No. Order / Email Anda.'
      );
    } catch (err: any) {
      setErrorMessage(err.message || 'Gagal mencari data pesanan.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'FULFILLED':
      case 'PAID':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-900 bg-emerald-100 border-2 border-emerald-700 px-3 py-1 rounded-md uppercase tracking-wider font-space shadow-[2px_2px_0px_#15803d]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {status === 'FULFILLED' ? t('order_lookup.status_fulfilled') : t('order_lookup.status_paid')}
          </span>
        );
      case 'PENDING':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-900 bg-amber-100 border-2 border-amber-600 px-3 py-1 rounded-md uppercase tracking-wider font-space shadow-[2px_2px_0px_#d97706]">
            <Clock className="w-3.5 h-3.5 animate-spin" />
            {t('order_lookup.status_pending')}
          </span>
        );
      case 'EXPIRED':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-neutral-600 bg-neutral-200 border-2 border-neutral-400 px-3 py-1 rounded-md uppercase tracking-wider font-space shadow-[2px_2px_0px_#737373]">
            {t('order_lookup.status_expired')}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-black text-rose-900 bg-rose-100 border-2 border-rose-600 px-3 py-1 rounded-md uppercase tracking-wider font-space shadow-[2px_2px_0px_#e11d48]">
            <AlertCircle className="w-3.5 h-3.5" />
            {status}
          </span>
        );
    }
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div className="modal-content bg-[#FFFDF8] rounded-2xl max-w-2xl w-full p-4 sm:p-7 shadow-[6px_6px_0px_#171717] border-2 border-[#171717] relative font-space">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-5 right-4 sm:right-5 bg-[#F5F0E6] border-2 border-[#171717] shadow-[2px_2px_0px_#171717] text-[#171717] hover:bg-[#D9252A] hover:text-white p-1.5 rounded-lg transition-colors duration-150 cursor-pointer active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 text-[#D9252A] bg-[#F5F0E6] border-2 border-[#171717] shadow-[2px_2px_0px_#171717] px-2.5 py-0.5 rounded-full mb-2">
            <Package className="w-4 h-4 text-[#F28C28]" />
            <span className="text-[11px] font-black uppercase tracking-wider font-space">
              {t('order_lookup.badge')}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-[#101321] uppercase tracking-tight font-display">
            {t('order_lookup.title')}
          </h3>
          <p className="text-xs text-neutral-600 mt-1 font-medium">
            {t('order_lookup.subtitle')}
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleLookup} className="space-y-3 mb-5 bg-white p-3.5 sm:p-4 rounded-xl border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-black text-[#090D16] uppercase mb-1 font-space">
                {t('order_lookup.order_id_label')}
              </label>
              <input
                type="text"
                required
                placeholder={t('order_lookup.order_id_placeholder')}
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-white border-2 border-[#090D16] rounded-lg text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-[#090D16] uppercase mb-1 font-space">
                {t('order_lookup.email_label')}
              </label>
              <input
                type="email"
                placeholder="email@anda.com"
                value={emailQuery}
                onChange={(e) => setEmailQuery(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs bg-white border-2 border-[#090D16] rounded-lg text-[#090D16] font-bold placeholder-neutral-400 focus:outline-hidden shadow-[2px_2px_0px_#090D16]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#090D16] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#090D16] flex items-center justify-center gap-2 cursor-pointer transition-all duration-150 disabled:opacity-50 font-space"
          >
            {isLoading ? (
              <span>{t('order_lookup.btn_searching')}</span>
            ) : (
              <>
                <Search className="w-3.5 h-3.5" />
                <span>{t('order_lookup.btn_search')}</span>
              </>
            )}
          </button>
        </form>

        {/* Error Feedback */}
        {errorMessage && (
          <div className="p-4 bg-rose-100 border-2 border-rose-600 rounded-xl flex items-center gap-2.5 text-xs text-rose-900 font-bold mb-5 shadow-[3px_3px_0px_#e11d48]">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Order Details View */}
        {searchedOrder && (
          <div className="space-y-4 animate-in fade-in duration-150 max-h-[48vh] overflow-y-auto pr-1">
            <div className="p-4 rounded-xl bg-white border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b-2 border-neutral-200">
                <div>
                  <span className="text-[10px] font-black text-neutral-500 uppercase font-space">
                    {t('order_lookup.invoice_number')}
                  </span>
                  <h4 className="text-base font-black text-[#090D16] font-mono">
                    {searchedOrder.orderNumber}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] text-neutral-500 mt-0.5 font-bold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{searchedOrder.createdAt}</span>
                  </div>
                </div>
                <div>{getStatusBadge(searchedOrder.status)}</div>
              </div>

              {/* Customer & Total Info */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div>
                  <span className="text-[10px] font-black text-neutral-500 block uppercase font-space">
                    {t('order_lookup.buyer')}
                  </span>
                  <span className="font-bold text-[#090D16]">
                    {searchedOrder.customerName}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-black text-neutral-500 block uppercase font-space">
                    Email
                  </span>
                  <span className="font-mono text-[#090D16] text-[11px] font-bold">
                    {searchedOrder.customerEmail}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-black text-neutral-500 block uppercase font-space">
                    {t('order_lookup.total_paid')}
                  </span>
                  <span className="font-black text-[#DC2626] font-mono block">
                    {searchedOrder.paymentCurrency === 'USDT' && searchedOrder.totalUsdt
                      ? `${formatUsdt(searchedOrder.totalUsdt)} (BEP20)`
                      : formatPriceByLanguage(searchedOrder.finalTotalIdr, language)}
                  </span>
                  {(searchedOrder.paymentCurrency === 'USDT' || language !== 'id') && (
                    <span className="text-[10px] text-neutral-500 font-bold font-mono block">
                      ≈ {formatIdr(searchedOrder.finalTotalIdr)}
                    </span>
                  )}
                  {searchedOrder.uniqueCode > 0 && (
                    <span className="text-[9px] text-amber-800 font-bold block font-space">
                      (biaya layanan: {searchedOrder.uniqueCode})
                    </span>
                  )}
                </div>
              </div>

              {/* Items Purchased */}
              <div className="pt-2 border-t-2 border-neutral-200">
                <span className="text-[10px] font-black text-[#090D16] uppercase block mb-1.5 font-space">
                  {t('order_lookup.ordered_products')} ({searchedOrder.items.length}):
                </span>
                <div className="space-y-1.5">
                  {searchedOrder.items.map((it, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between bg-white p-2 rounded-lg border-2 border-[#090D16] text-xs font-space"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-black text-[#090D16]">
                          {it.product.name}
                        </span>
                        <span className="text-[10px] text-neutral-600 font-bold">
                          x{it.quantity}
                        </span>
                      </div>
                      <span className="font-bold text-neutral-700">
                        {it.product.durationBadge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload Proof Call To Action for PENDING or REJECTED Orders */}
              {(searchedOrder.status === 'PENDING' || searchedOrder.status === 'REJECTED') && (
                <div className="p-3 bg-red-50 border-2 border-[#090D16] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-2.5 shadow-[2px_2px_0px_#090D16]">
                  <div className="text-left">
                    <span className="text-xs font-black text-[#DC2626] block font-space">
                      {searchedOrder.status === 'REJECTED'
                        ? 'Pembayaran Ditolak — Silakan Unggah Bukti Baru'
                        : t('order_lookup.already_paid_q')}
                    </span>
                    <span className="text-[11px] text-neutral-700 font-medium">
                      {searchedOrder.status === 'REJECTED' && searchedOrder.rejectionReason
                        ? `Alasan: ${searchedOrder.rejectionReason}`
                        : t('order_lookup.already_paid_desc')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenUploadProof) {
                        onOpenUploadProof(searchedOrder);
                      }
                    }}
                    className="w-full sm:w-auto px-4 py-2 bg-[#DC2626] hover:bg-[#b91c1c] text-white rounded-lg border-2 border-[#090D16] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-[2px_2px_0px_#090D16] hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none cursor-pointer font-space flex-shrink-0"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>
                      {searchedOrder.status === 'REJECTED'
                        ? 'Unggah Bukti Baru'
                        : t('order_lookup.upload_proof_btn')}
                    </span>
                  </button>
                </div>
              )}

              {/* Uploaded Payment Proof Receipt Preview if exists */}
              {searchedOrder.paymentProof && (
                <div className="p-3 bg-emerald-50 border-2 border-emerald-700 rounded-xl space-y-2 shadow-[2px_2px_0px_#15803d]">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-emerald-900 uppercase font-space flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      {{ id: 'Bukti Pembayaran Tersimpan:', en: 'Saved Payment Receipt:', zh: '已保存的付款凭证：', ms: 'Bukti Pembayaran Disimpan:' }[language]}
                    </span>
                    <span className="text-[10px] text-neutral-600 font-mono font-bold">
                      {new Date(searchedOrder.paymentProof.uploadedAt).toLocaleTimeString(language === 'id' ? 'id-ID' : language === 'zh' ? 'zh-CN' : language === 'ms' ? 'ms-MY' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-white p-2.5 rounded-lg border-2 border-[#090D16]">
                    <img
                      src={searchedOrder.paymentProof.imageUrl}
                      alt="Bukti Transfer"
                      className="w-12 h-12 object-cover rounded-md border border-[#090D16] flex-shrink-0"
                    />
                    <div className="text-xs font-space">
                      <div className="font-bold text-[#090D16]">
                        {{ id: 'Pengirim:', en: 'Sender:', zh: '付款人：', ms: 'Pengirim:' }[language]} {searchedOrder.paymentProof.senderName} ({searchedOrder.paymentProof.senderBank})
                      </div>
                      <div className="text-[11px] text-neutral-600 font-mono font-bold">
                        {{ id: 'Nominal:', en: 'Amount:', zh: '金额：', ms: 'Jumlah:' }[language]}{' '}
                        {searchedOrder.paymentCurrency === 'USDT'
                          ? formatUsdt(searchedOrder.paymentProof.transferAmount || searchedOrder.totalUsdt || 0)
                          : formatIdr(searchedOrder.paymentProof.transferAmount || searchedOrder.finalTotalIdr)}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* WhatsApp Claim Account Section for PAID / FULFILLED Orders */}
            {(searchedOrder.status === 'PAID' || searchedOrder.status === 'FULFILLED') && (
              <div className="p-5 rounded-xl bg-emerald-100 border-2 border-emerald-700 text-center flex flex-col items-center shadow-[4px_4px_0px_#15803d] space-y-2">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 border-2 border-[#090D16] text-white flex items-center justify-center shadow-[2px_2px_0px_#090D16]">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h4 className="text-sm sm:text-base font-black text-[#090D16] uppercase font-display mb-2">
                  {t('order_lookup.claim_now_title')}
                </h4>
                <a
                  href={`https://wa.me/6285124935573?text=${encodeURIComponent(
                    {
                      id: `Halo Admin, saya ingin mengambil akun untuk pesanan #${searchedOrder.orderNumber}.`,
                      en: `Hello Admin, I would like to claim my account credentials for order #${searchedOrder.orderNumber}.`,
                      zh: `您好管理员，我想领取订单 #${searchedOrder.orderNumber} 的账号凭据。`,
                      ms: `Helo Admin, saya ingin menuntut kredensial akaun untuk pesanan #${searchedOrder.orderNumber}.`,
                    }[language]
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:translate-x-1 active:translate-y-1 active:shadow-none text-white font-black text-xs uppercase tracking-wider border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] transition-all flex items-center justify-center gap-2 cursor-pointer font-space"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>{t('order_lookup.claim_whatsapp_btn')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </ModalPortal>
  );
};
