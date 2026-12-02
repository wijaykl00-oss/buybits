import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  UploadCloud,
  FileImage,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Search,
  Check,
  Send,
  ExternalLink,
  CreditCard,
  Building2,
  Smartphone,
  Trash2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { Order, USDT_BEP20_WALLET_ADDRESS } from '../types';
import { formatIdr, formatPriceByLanguage, formatUsdt } from '../services/currencyService';
import {
  lookupOrder,
  submitPaymentProof,
  validateProofImageFileClient,
  PROOF_FILE_INPUT_ACCEPT,
} from '../services/orderService';
import { ModalPortal } from './ModalPortal';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

interface UploadProofModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialOrder?: Order | null;
  initialOrderNumber?: string;
  onProofSubmitted?: (order: Order) => void;
}

const POPULAR_PAYMENT_SOURCES = [
  'BCA',
  'Bank Mandiri',
  'BRI',
  'BNI',
  'BSI',
  'GoPay',
  'DANA',
  'OVO',
  'ShopeePay',
  'SeaBank',
  'QRIS Bank Lainnya',
];

export const UploadProofModal: React.FC<UploadProofModalProps> = ({
  isOpen,
  onClose,
  initialOrder,
  initialOrderNumber,
  onProofSubmitted,
}) => {
  const { language, t } = useLanguage();
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;

  const [orderQuery, setOrderQuery] = useState(initialOrderNumber || initialOrder?.orderNumber || '');
  const [activeOrder, setActiveOrder] = useState<Order | null>(initialOrder || null);
  const [isSearchingOrder, setIsSearchingOrder] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Form Fields
  const [senderName, setSenderName] = useState(initialOrder?.customerName || '');
  const [senderBank, setSenderBank] = useState('BCA');
  const [customBank, setCustomBank] = useState('');
  const [transferAmount, setTransferAmount] = useState<string>('');
  const [notes, setNotes] = useState('');

  // Image Upload State
  const [proofImageBase64, setProofImageBase64] = useState<string>('');
  const [imageFileName, setImageFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Sync state with props
  useEffect(() => {
    if (isOpen) {
      const order = initialOrder || (initialOrderNumber ? lookupOrder(initialOrderNumber) : null);
      if (order) {
        setActiveOrder(order);
        setOrderQuery(order.orderNumber);
        setSenderName(order.customerName || '');
        setTransferAmount(
          order.paymentCurrency === 'USDT' && order.totalUsdt
            ? Number(order.totalUsdt).toFixed(2)
            : order.finalTotalIdr.toString()
        );
      } else if (initialOrderNumber) {
        setOrderQuery(initialOrderNumber);
      }
      setSubmitSuccess(false);
      setSubmitError(null);
      setIsSubmitting(false);
    }
  }, [isOpen, initialOrder, initialOrderNumber]);

  // Support paste from clipboard
  useEffect(() => {
    if (!isOpen) return;

    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const blob = items[i].getAsFile();
          if (blob) {
            processFile(blob);
          }
          break;
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearchOrder = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!orderQuery.trim()) return;

    setIsSearchingOrder(true);
    setSearchError(null);

    try {
      // Look up locally first
      const local = lookupOrder(orderQuery.trim());
      if (local) {
        setActiveOrder(local);
        setSenderName(local.customerName);
        setTransferAmount(
          local.paymentCurrency === 'USDT' && local.totalUsdt
            ? Number(local.totalUsdt).toFixed(2)
            : local.finalTotalIdr.toString()
        );
        setIsSearchingOrder(false);
        return;
      }

      // Try server
      const res = await fetch(`/api/orders/${encodeURIComponent(orderQuery.trim())}`);
      const data = await res.json();
      if (res.ok && data.success && data.order) {
        setActiveOrder(data.order);
        setSenderName(data.order.customerName);
        setTransferAmount(
          data.order.paymentCurrency === 'USDT' && data.order.totalUsdt
            ? Number(data.order.totalUsdt).toFixed(2)
            : data.order.finalTotalIdr.toString()
        );
      } else {
        setSearchError(
          pick({
            id: 'Nomor Order / Invoice tidak ditemukan. Mohon cek kembali.',
            en: 'Order / Invoice number not found. Please verify and try again.',
            zh: '未找到该订单号，请核对后重试。',
            ms: 'Nombor Pesanan / Invois tidak dijumpai. Sila semak semula.',
          })
        );
      }
    } catch (err: any) {
      setSearchError(
        err.message ||
          pick({
            id: 'Gagal mencari data pesanan.',
            en: 'Failed to find order data.',
            zh: '查询订单数据失败。',
            ms: 'Gagal mencari data pesanan.',
          })
      );
    } finally {
      setIsSearchingOrder(false);
    }
  };

  const processFile = (file: File) => {
    const check = validateProofImageFileClient(file);
    if (!check.valid) {
      setSubmitError(
        check.reason === 'TOO_LARGE'
          ? pick({
              id: 'Ukuran foto terlalu besar. Maksimal 5MB.',
              en: 'Photo file size is too large. Maximum 5MB.',
              zh: '照片文件过大，最大限制 5MB。',
              ms: 'Saiz fail foto terlalu besar. Maksimum 5MB.',
            })
          : pick({
              id: 'Hanya file foto atau screenshot gambar transaksi yang diperbolehkan (bukan SVG/dokumen).',
              en: 'Only photo or screenshot image files of your transaction are allowed.',
              zh: '仅允许上传交易截图或照片文件（不支持 SVG/文档）。',
              ms: 'Hanya fail foto atau tangkap layar transaksi dibenarkan.',
            })
      );
      return;
    }

    setSubmitError(null);

    setImageFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setProofImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) {
      setSubmitError(
        pick({
          id: 'Silakan masukkan dan pilih No. Order / Invoice terlebih dahulu.',
          en: 'Please enter and select Order / Invoice number first.',
          zh: '请先输入并查询订单号。',
          ms: 'Sila masukkan dan pilih No. Pesanan / Invois terlebih dahulu.',
        })
      );
      return;
    }

    if (!proofImageBase64) {
      setSubmitError(
        pick({
          id: 'Wajib mengunggah foto / screenshot struk bukti pembayaran.',
          en: 'Please upload a transfer receipt photo / screenshot.',
          zh: '必须上传付款凭证或转账截图。',
          ms: 'Wajib memuat naik foto / tangkap layar bukti pembayaran.',
        })
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const isUsdtOrder = activeOrder.paymentCurrency === 'USDT' && (activeOrder.totalUsdt ?? 0) > 0;
    const amountVal = isUsdtOrder
      ? parseFloat(transferAmount.replace(/[^0-9.]/g, '')) || activeOrder.totalUsdt
      : parseInt(transferAmount.replace(/[^0-9]/g, ''), 10) || activeOrder.finalTotalIdr;

    try {
      const updatedOrder = await submitPaymentProof(activeOrder.id, {
        imageUrl: proofImageBase64,
        senderName: activeOrder.customerName || 'Pelanggan',
        senderBank: isUsdtOrder ? 'USDT (BEP20)' : 'QRIS Realtime',
        transferAmount: amountVal,
        notes: notes.trim(),
      });

      setActiveOrder(updatedOrder);
      setSubmitSuccess(true);
      setIsSubmitting(false);

      if (onProofSubmitted && updatedOrder) {
        setTimeout(() => {
          onProofSubmitted(updatedOrder);
        }, 1500);
      }
    } catch (err: any) {
      console.error('Failed to submit proof:', err);
      setSubmitError(err.message || 'Gagal mengirim bukti pembayaran.');
      setIsSubmitting(false);
    }
  };

  const isOrderPaid = activeOrder?.status === 'PAID';

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div className="modal-content bg-[#17171D] text-[#FFFFFF] rounded-2xl max-w-xl w-full p-4 sm:p-7 shadow-[0_0_45px_rgba(255,122,0,0.18)] border border-[rgba(255,122,0,0.32)] relative font-space">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 sm:top-5 right-4 sm:right-5 bg-[#111116] border border-white/15 text-[#A1A1AA] hover:border-[#FF7A00] hover:text-white p-1.5 rounded-lg transition-colors duration-150 cursor-pointer z-10"
        >
          <X className="w-5 h-5 stroke-[2.5]" />
        </button>

        {submitSuccess ? (
          /* SUCCESS STATE */
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div
              className={`w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto ${
                isOrderPaid
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.28)]'
                  : 'bg-[#FF7A00]/15 border-[#FF7A00]/45 text-[#FF9D24] shadow-[0_0_24px_rgba(255,122,0,0.28)]'
              }`}
            >
              <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
            </div>

            <div>
              <span
                className={`text-[10px] font-black border px-3 py-1 rounded-md uppercase tracking-wider font-space ${
                  isOrderPaid
                    ? 'text-emerald-400 bg-emerald-500/15 border-emerald-500/35'
                    : 'text-[#FF9D24] bg-[#FF7A00]/15 border-[#FF7A00]/40'
                }`}
              >
                {isOrderPaid
                  ? pick({
                      id: 'Pembayaran Terkonfirmasi (PAID)',
                      en: 'Payment Confirmed (PAID)',
                      zh: '付款已确认 (PAID)',
                      ms: 'Pembayaran Disahkan (PAID)',
                    })
                  : pick({
                      id: 'Menunggu Verifikasi Admin (PENDING)',
                      en: 'Awaiting Admin Verification (PENDING)',
                      zh: '等待管理员核验 (PENDING)',
                      ms: 'Menunggu Pengesahan Admin (PENDING)',
                    })}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#FFFFFF] uppercase tracking-tight mt-3 font-display">
                {pick({
                  id: 'Bukti Pembayaran Berhasil Diunggah!',
                  en: 'Payment Proof Uploaded Successfully!',
                  zh: '付款凭证上传成功！',
                  ms: 'Bukti Pembayaran Berjaya Dimuat Naik!',
                })}
              </h3>
              <p className="text-xs text-[#A1A1AA] max-w-md mx-auto mt-1 font-medium">
                {pick({
                  id: `Bukti pembayaran untuk Order `,
                  en: `Payment proof for Order `,
                  zh: `订单 `,
                  ms: `Bukti pembayaran untuk Pesanan `,
                })}
                <span className="font-black text-[#FF9D24] font-mono">
                  {activeOrder?.orderNumber}
                </span>{' '}
                {isOrderPaid
                  ? pick({
                      id: 'telah terkonfirmasi PAID. Akun digital dan kredensial Anda siap!',
                      en: 'has been confirmed PAID. Your digital account credentials are ready!',
                      zh: '已确认付款 (PAID)，您的数字账号凭据已就绪！',
                      ms: 'telah disahkan PAID. Akaun digital dan kredensial anda sedia!',
                    })
                  : pick({
                      id: 'telah disimpan dengan status PENDING dan sedang menunggu pemeriksaan manual Admin sebelum akun dikirim.',
                      en: 'has been saved with status PENDING and is awaiting manual Admin verification before account delivery.',
                      zh: '已保存（状态 PENDING），正在等待管理员人工核验后发放账号。',
                      ms: 'telah disimpan dengan status PENDING dan sedang menunggu pengesahan manual Admin sebelum akaun dihantar.',
                    })}
              </p>
            </div>

            <div className="bg-[#111116] rounded-xl p-4 border border-[rgba(255,122,0,0.28)] text-left text-xs space-y-1.5 font-space">
              <div className="flex justify-between">
                <span className="text-[#A1A1AA] font-bold">Order ID:</span>
                <span className="font-black font-mono text-[#FFFFFF]">{activeOrder?.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA] font-bold">
                  {pick({
                    id: 'Pelanggan:',
                    en: 'Customer:',
                    zh: '客户:',
                    ms: 'Pelanggan:',
                  })}
                </span>
                <span className="font-black text-[#FFFFFF]">{activeOrder?.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#A1A1AA] font-bold">
                  {pick({
                    id: 'Nominal:',
                    en: 'Amount:',
                    zh: '金额:',
                    ms: 'Jumlah:',
                  })}
                </span>
                <div className="text-right">
                  <span className="font-black text-emerald-400 font-mono block">
                    {activeOrder?.paymentCurrency === 'USDT' && activeOrder?.totalUsdt
                      ? formatUsdt(activeOrder.totalUsdt)
                      : formatPriceByLanguage(activeOrder?.finalTotalIdr || 0, language)}
                  </span>
                  {(activeOrder?.paymentCurrency === 'USDT' || language !== 'id') && (
                    <span className="text-[10px] text-[#A1A1AA] font-bold font-mono block">
                      ≈ {formatIdr(activeOrder?.finalTotalIdr || 0)}
                    </span>
                  )}
                  {activeOrder?.uniqueCode ? (
                    <span className="text-[9px] text-[#FF9D24] font-bold block font-space">
                      (biaya layanan: {activeOrder.uniqueCode})
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (onProofSubmitted && activeOrder) {
                    onProofSubmitted(activeOrder);
                  } else {
                    onClose();
                  }
                }}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#09090D] text-xs font-black uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all cursor-pointer font-space"
              >
                {isOrderPaid
                  ? pick({
                      id: 'Lihat Kredensial Akun Saya',
                      en: 'View My Account Credentials',
                      zh: '查看我的账号凭据',
                      ms: 'Lihat Kredensial Akaun Saya',
                    })
                  : pick({
                      id: 'Lihat Status Pesanan',
                      en: 'View Order Status',
                      zh: '查看订单状态',
                      ms: 'Lihat Status Pesanan',
                    })}
              </button>
            </div>
          </div>
        ) : (
          /* FORM STATE */
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF7A00] to-[#FF9D24] text-[#09090D] shadow-[0_0_18px_rgba(255,122,0,0.4)] flex items-center justify-center">
                  <UploadCloud className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#FF9D24] bg-[#111116] border border-[rgba(255,122,0,0.35)] px-2 py-0.5 rounded-md uppercase tracking-wider font-space">
                    {pick({
                      id: 'Konfirmasi Pembayaran',
                      en: 'Payment Confirmation',
                      zh: '付款确认',
                      ms: 'Pengesahan Pembayaran',
                    })}
                  </span>
                  <h3 className="text-lg sm:text-xl font-black text-[#FFFFFF] uppercase tracking-tight font-display mt-1">
                    {pick({
                      id: 'Upload Bukti Pembayaran',
                      en: 'Upload Payment Receipt',
                      zh: '上传付款凭证',
                      ms: 'Muat Naik Bukti Pembayaran',
                    })}
                  </h3>
                </div>
              </div>
              <p className="text-xs text-[#A1A1AA] mt-1.5 font-medium">
                {pick({
                  id: 'Sudah bayar via QRIS / Bank Transfer? Unggah screenshot struk pembayaran di sini agar pesanan Anda langsung diproses instan.',
                  en: 'Already paid via QRIS or Bank Transfer? Upload receipt screenshot here for instant order processing.',
                  zh: '已通过 QRIS 或银行转账支付？请在此上传付款回执截图以获得即时处理。',
                  ms: 'Sudah bayar melalui QRIS / Pindahan Bank? Muat naik tangkap layar resit pembayaran di sini untuk pemprosesan segera.',
                })}
              </p>
            </div>

            {/* ORDER LOOKUP SECTION */}
            <div className="p-3.5 bg-[#111116] rounded-xl border border-white/10">
              <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1.5 font-space">
                {pick({
                  id: '1. Nomor Order / Invoice Transaksi *',
                  en: '1. Order / Invoice Number *',
                  zh: '1. 订单号 / 发票号 *',
                  ms: '1. Nombor Pesanan / Invois Transaksi *',
                })}
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#FF7A00] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    placeholder="Contoh: AIS-123456"
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-[#17171D] border border-white/15 focus:border-[#FF7A00] rounded-lg focus:outline-hidden font-mono font-black text-[#FFFFFF] placeholder-[#A1A1AA]/60 transition-colors"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleSearchOrder()}
                  disabled={isSearchingOrder || !orderQuery.trim()}
                  className="chakra-btn-secondary px-4 py-2 disabled:opacity-50 text-xs font-black uppercase rounded-lg cursor-pointer font-space flex items-center gap-1.5"
                >
                  {isSearchingOrder ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#FF7A00]" />
                  ) : (
                    <span>
                      {pick({
                        id: 'Cek Order',
                        en: 'Check Order',
                        zh: '查询订单',
                        ms: 'Semak Pesanan',
                      })}
                    </span>
                  )}
                </button>
              </div>

              {searchError && (
                <div className="mt-2 p-2 bg-rose-500/15 border border-rose-500/40 rounded-lg text-[11px] text-rose-300 font-bold flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-rose-400" />
                  <span>{searchError}</span>
                </div>
              )}

              {/* Order Info Preview if loaded */}
              {activeOrder && (
                <div className="mt-2.5 p-2.5 bg-[#17171D] rounded-lg border border-[rgba(255,122,0,0.28)] text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-[#FFFFFF]">
                      {activeOrder.customerName}
                    </span>
                    <span className="text-[10px] font-black font-space px-2 py-0.5 rounded border border-[#FF7A00]/40 bg-[#FF7A00]/15 text-[#FF9D24]">
                      {activeOrder.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#A1A1AA] font-bold">
                    {activeOrder.items.map((it) => it.product.name).join(', ')}
                  </div>
                  <div className="flex justify-between items-center pt-1 border-t border-white/10">
                    <span className="text-[10px] text-[#A1A1AA] font-bold font-space">
                      {pick({
                        id: 'Total Harus Dibayar:',
                        en: 'Total Amount to Pay:',
                        zh: '应付总金额：',
                        ms: 'Jumlah Perlu Dibayar:',
                      })}
                    </span>
                    <span className="font-mono font-black text-[#FF9D24] text-sm">
                      {activeOrder.paymentCurrency === 'USDT' && activeOrder.totalUsdt
                        ? `${formatUsdt(activeOrder.totalUsdt)} (BEP20)`
                        : formatIdr(activeOrder.finalTotalIdr)}
                    </span>
                  </div>
                  {activeOrder.paymentMethodCode === 'USDT_BEP20' && (
                    <div className="text-[10px] font-mono text-[#A1A1AA] break-all pt-1">
                      Wallet BEP20: <b className="text-[#FFFFFF]">{activeOrder.cryptoWalletAddress || USDT_BEP20_WALLET_ADDRESS}</b>
                    </div>
                  )}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmitProof} className="space-y-3.5">
              {/* UPLOAD RECEIPT IMAGE DROPZONE */}
              <div>
                <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1 font-space">
                  {pick({
                    id: '2. Foto / Screenshot Bukti Struk Transfer (Wajib) *',
                    en: '2. Transfer Receipt Photo / Screenshot (Required) *',
                    zh: '2. 转账回执截图 / 照片（必填）*',
                    ms: '2. Foto / Tangkap Layar Bukti Pemindahan (Wajib) *',
                  })}
                </label>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileInputChange}
                  accept={PROOF_FILE_INPUT_ACCEPT}
                  className="hidden"
                />

                {proofImageBase64 ? (
                  /* Image Preview Card */
                  <div className="relative p-3 bg-[#111116] rounded-xl border border-emerald-500/45 flex items-center gap-3">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-[#17171D] border border-white/15 flex-shrink-0 flex items-center justify-center">
                      <img
                        src={proofImageBase64}
                        alt="Bukti Transfer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-black uppercase font-space">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 stroke-[3]" />
                        <span>
                          {pick({
                            id: 'Foto Siap Dikirim',
                            en: 'Photo Ready to Send',
                            zh: '凭证照片就绪',
                            ms: 'Foto Sedia Dihantar',
                          })}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#A1A1AA] truncate mt-0.5 font-mono font-bold">
                        {imageFileName || 'screenshot_pembayaran.png'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setProofImageBase64('');
                          setImageFileName('');
                        }}
                        className="text-[10px] text-rose-400 hover:text-rose-300 font-black uppercase tracking-wider mt-1 flex items-center gap-1 cursor-pointer font-space"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>
                          {pick({
                            id: 'Hapus & Ganti Foto',
                            en: 'Remove & Replace Photo',
                            zh: '删除并更换照片',
                            ms: 'Padam & Tukar Foto',
                          })}
                        </span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Dropzone */
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`p-5 rounded-xl border-2 border-dashed transition-all text-center cursor-pointer flex flex-col items-center justify-center gap-2 ${
                      isDragging
                        ? 'border-[#FF7A00] bg-[#FF7A00]/15'
                        : 'border-white/20 bg-[#111116] hover:border-[#FF7A00]/60'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#17171D] border border-[rgba(255,122,0,0.35)] text-[#FF7A00] flex items-center justify-center">
                      <FileImage className="w-6 h-6 stroke-[2.2]" />
                    </div>
                    <div>
                      <span className="text-xs font-black text-[#FFFFFF] block uppercase font-space">
                        {pick({
                          id: 'Pilih Gambar atau Tarik File ke Sini',
                          en: 'Select Image or Drag File Here',
                          zh: '点击选择或拖拽图片至此处',
                          ms: 'Pilih Imej atau Seret Fail ke Sini',
                        })}
                      </span>
                      <span className="text-[11px] text-[#A1A1AA] block mt-0.5 font-space">
                        {pick({
                          id: 'Semua foto bisa diupload maks. 5MB (Bisa juga ',
                          en: 'Any photo format allowed max 5MB (Or press ',
                          zh: '支持上传任意照片，最大 5MB（或按 ',
                          ms: 'Semua foto boleh dimuat naik maks. 5MB (Boleh juga ',
                        })}
                        <kbd className="px-1.5 py-0.5 bg-[#17171D] border border-white/15 rounded text-[10px] font-mono text-[#FF9D24]">Ctrl+V</kbd>
                        {pick({
                          id: ' paste screenshot)',
                          en: ' to paste screenshot)',
                          zh: ' 粘贴截图）',
                          ms: ' untuk tampal tangkap layar)',
                        })}
                      </span>
                    </div>
                    <span className="px-3 py-1 bg-[#17171D] text-[#FF9D24] border border-[rgba(255,122,0,0.35)] rounded-md text-[10px] font-black uppercase tracking-wider font-space">
                      {pick({
                        id: 'Pilih dari Galeri / Kamera',
                        en: 'Choose from Gallery / Camera',
                        zh: '从相册或相机选择',
                        ms: 'Pilih dari Galeri / Kamera',
                      })}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1 font-space">
                  {activeOrder?.paymentCurrency === 'USDT'
                    ? pick({
                        id: 'Nominal yang Ditransfer (USDT) *',
                        en: 'Transferred Amount (USDT) *',
                        zh: '转账金额 (USDT) *',
                        ms: 'Jumlah Dipindahkan (USDT) *',
                      })
                    : pick({
                        id: 'Nominal yang Ditransfer (IDR) *',
                        en: 'Transferred Amount (IDR) *',
                        zh: '转账金额 (IDR) *',
                        ms: 'Jumlah Dipindahkan (IDR) *',
                      })}
                </label>
                <input
                  type="text"
                  required
                  placeholder={activeOrder?.paymentCurrency === 'USDT' ? 'Contoh: 5.12' : 'Contoh: 85240'}
                  value={transferAmount}
                  onChange={(e) => setTransferAmount(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-mono font-black focus:outline-hidden transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black text-[#A1A1AA] uppercase mb-1 font-space">
                  {pick({
                    id: 'Catatan / Keterangan (Opsional)',
                    en: 'Notes / Remarks (Optional)',
                    zh: '备注信息（选填）',
                    ms: 'Nota / Keterangan (Pilihan)',
                  })}
                </label>
                <textarea
                  rows={2}
                  placeholder={pick({
                    id: 'Contoh: Sudah transfer dari BCA a.n Hendra jam 14:20',
                    en: 'e.g.: Transferred from bank under name Alex at 14:20',
                    zh: '例如：已于 14:20 完成转账',
                    ms: 'Contoh: Sudah pindah wang dari bank pada jam 14:20',
                  })}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#111116] border border-white/15 focus:border-[#FF7A00] rounded-xl text-[#FFFFFF] font-bold placeholder-[#A1A1AA]/60 focus:outline-hidden transition-colors"
                />
              </div>

              {submitError && (
                <div className="p-3 bg-rose-500/15 border border-rose-500/40 rounded-xl flex items-center gap-2 text-xs text-rose-300 font-bold">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !proofImageBase64}
                className="chakra-btn-primary w-full py-3.5 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 font-space"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>
                      {pick({
                        id: 'Mengirim & Memvalidasi Bukti Bayar...',
                        en: 'Sending & Validating Receipt...',
                        zh: '正在提交并核验凭证...',
                        ms: 'Menghantar & Mengesahkan Bukti Bayaran...',
                      })}
                    </span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>
                      {pick({
                        id: 'Kirim Bukti Pembayaran & Proses Pesanan',
                        en: 'Submit Payment Receipt & Process Order',
                        zh: '提交付款凭证并处理订单',
                        ms: 'Hantar Bukti Pembayaran & Proses Pesanan',
                      })}
                    </span>
                  </>
                )}
              </button>

              {/* Telegram Support Link */}
              <div className="p-2.5 bg-[#111116] border border-[#2AABEE]/30 rounded-xl flex items-center justify-between text-xs font-space">
                <div className="flex items-center gap-2 text-[#A1A1AA]">
                  <Send className="w-4 h-4 text-[#2AABEE]" />
                  <span className="text-[11px] font-bold">
                    {pick({
                      id: 'Butuh bantuan manual? CS siap 24/7 di Telegram',
                      en: 'Need manual help? 24/7 CS available on Telegram',
                      zh: '需要人工协助？Telegram 客服 24/7 全天候在线',
                      ms: 'Perlukan bantuan? Khidmat pelanggan 24/7 di Telegram',
                    })}
                  </span>
                </div>
                <a
                  href="https://t.me/buybitsofficial"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-black text-[#2AABEE] hover:underline flex items-center gap-1"
                >
                  <span>@buybitsofficial</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </ModalPortal>
  );
};
