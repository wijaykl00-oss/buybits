import React, { useEffect } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Order } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface OrderSuccessModalProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  isOpen,
  onClose,
}) => {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (isOpen && order) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (err) {
        // Safe fallback
      }
    }
  }, [isOpen, order]);

  if (!isOpen || !order) return null;

  const whatsappUrl = `https://wa.me/6285124935573?text=${encodeURIComponent(
    {
      id: `Halo Admin, saya sudah membayar pesanan #${order.orderNumber}. Mau ambil akun saya.`,
      en: `Hello Admin, I have paid for order #${order.orderNumber}. I would like to receive my account.`,
      zh: `您好管理员，我已完成订单 #${order.orderNumber} 的付款，请发送我的账号。`,
      ms: `Helo Admin, saya telah membayar pesanan #${order.orderNumber}. Saya ingin menerima akaun saya.`,
    }[language]
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#FDFBF7] rounded-2xl max-w-xl w-full p-5 sm:p-7 border-2 border-[#090D16] shadow-[8px_8px_0px_#090D16] relative my-auto">
        {/* Top Success Header */}
        <div className="text-center pb-4 border-b-2 border-[#090D16]">
          <div className="w-14 h-14 rounded-xl bg-emerald-100 border-2 border-[#090D16] text-emerald-700 flex items-center justify-center mx-auto mb-3 shadow-[3px_3px_0px_#090D16]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-black text-emerald-800 bg-emerald-200 border-2 border-[#090D16] px-3 py-0.5 rounded-md uppercase tracking-wider font-space">
            {t('order_success.paid_badge')}
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-[#090D16] uppercase tracking-tight font-display mt-2">
            {t('order_success.title')}
          </h3>
          <p className="text-xs text-neutral-600 mt-1">
            No. Invoice:{' '}
            <span className="font-bold text-[#090D16] font-mono bg-white px-2 py-0.5 border border-[#090D16] rounded-md">
              #{order.orderNumber}
            </span>{' '}
            • {order.createdAt}
          </p>
        </div>

        {/* Claim Account via WhatsApp Section */}
        <div className="my-5 p-6 rounded-xl bg-emerald-50 border-2 border-[#090D16] text-center flex flex-col items-center shadow-[4px_4px_0px_#090D16]">
          <div className="w-14 h-14 rounded-xl bg-emerald-500 border-2 border-[#090D16] text-white flex items-center justify-center shadow-[3px_3px_0px_#090D16] mb-3">
            <MessageCircle className="w-7 h-7" />
          </div>
          <h4 className="text-base sm:text-lg font-black text-[#090D16] uppercase font-display mb-2">
            {t('order_success.claim_title')}
          </h4>
          <p className="text-xs text-neutral-700 mb-4 max-w-md font-medium">
            {t('order_success.claim_desc')}
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider border-2 border-[#090D16] shadow-[4px_4px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer font-space"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>{t('order_success.claim_btn')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Bottom Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer text-center font-space"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t('order_success.claim_btn')}</span>
          </a>

          <button
            onClick={onClose}
            className="w-full px-5 py-3.5 rounded-xl bg-[#090D16] hover:bg-neutral-800 text-white text-xs font-black uppercase tracking-wider border-2 border-[#090D16] shadow-[3px_3px_0px_#090D16] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#090D16] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all cursor-pointer text-center font-space"
          >
            {{ id: 'Selesai & Simpan', en: 'Done & Close', zh: '完成并关闭', ms: 'Selesai & Tutup' }[language]}
          </button>
        </div>
      </div>
    </div>
  );
};
