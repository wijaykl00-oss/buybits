import React from 'react';
import { ShieldCheck, Zap, Award, Lock, Headphones, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../i18n/translations';

export const TrustSection: React.FC = () => {
  const { language } = useLanguage();
  const pick = <T,>(map: Record<Language, T>): T => map[language] ?? map.id;

  const trustPillars = [
    {
      icon: ShieldCheck,
      title: pick({
        id: 'Legal & Private Accounts',
        en: 'Legal & Private Accounts',
        zh: '正版独享私有账号',
        ms: 'Akaun Sah & Peribadi',
      }),
      description: pick({
        id: '100% akun private legal dengan email eksklusif dan keamanan sandi penuh, bukan akun curian atau shared ilegal.',
        en: '100% legal private accounts with dedicated email & password control, never hacked or illegally shared.',
        zh: '100% 正版官方账号，独享邮箱与独立密码管理，绝非盗号或非法混用。',
        ms: '100% akaun sah peribadi dengan e-mel eksklusif & kata laluan sendiri, bukan akaun curian atau kongsi haram.',
      }),
      badge: pick({
        id: '100% Dedicated',
        en: '100% Dedicated',
        zh: '独享专有',
        ms: '100% Khusus',
      }),
    },
    {
      icon: Zap,
      title: pick({
        id: 'Instant Delivery',
        en: 'Instant Delivery',
        zh: '极速自动交付',
        ms: 'Penghantaran Pantas',
      }),
      description: pick({
        id: 'Kredensial akun atau lisensi API langsung dikirim otomatis dalam 1-3 menit setelah pembayaran QRIS terkonfirmasi.',
        en: 'Account credentials or API keys are automatically delivered in 1-3 minutes once payment is verified.',
        zh: '付款完成后系统自动发货，1-3 分钟内即可收到账号凭证或 API 密钥。',
        ms: 'Akaun atau kunci API dihantar secara automatik dalam 1-3 minit selepas bayaran disahkan.',
      }),
      badge: pick({
        id: '1-3 Menit',
        en: '1-3 Minutes',
        zh: '1-3 分钟',
        ms: '1-3 Minit',
      }),
    },
    {
      icon: Award,
      title: pick({
        id: 'Full Warranty',
        en: 'Full Warranty',
        zh: '全周期售后质保',
        ms: 'Jaminan Penuh',
      }),
      description: pick({
        id: 'Garansi aktif selama durasi langganan. Pergantian akun instan atau perbaikan jika terjadi kendala teknis.',
        en: 'Guaranteed support for your entire active subscription. Instant account replacement if any technical issue arises.',
        zh: '订阅期内享受全周期售后保障，遇到技术问题直接极速换新或排查。',
        ms: 'Jaminan sepanjang tempoh langganan. Penggantian akaun pantas jika terdapat sebarang isu teknikal.',
      }),
      badge: pick({
        id: 'Garansi Penuh',
        en: 'Full Replacement',
        zh: '保障护航',
        ms: 'Jaminan Penuh',
      }),
    },
    {
      icon: Lock,
      title: pick({
        id: 'Secure QRIS Payment',
        en: 'Secure QRIS Payment',
        zh: '安全 Dynamic QRIS 支付',
        ms: 'Bayaran QRIS Selamat',
      }),
      description: pick({
        id: 'Standar Bank Indonesia (EMVCo) dengan kode nominal unik 3 digit, aman, otomatis tanpa upload bukti berbelit.',
        en: 'Bank Indonesia standard (EMVCo) with unique 3-digit verification code for instant automated reconciliation.',
        zh: '符合印尼央行标准，具备 3 位随机安全验证码，自动对账无需繁琐确认。',
        ms: 'Piawaian Bank Indonesia dengan kod unik 3 digit untuk pengesahan automatik dan selamat.',
      }),
      badge: pick({
        id: 'Bank Indonesia',
        en: 'EMVCo QRIS',
        zh: '银联/QRIS',
        ms: 'Bank Indonesia',
      }),
    },
    {
      icon: Headphones,
      title: pick({
        id: '24/7 Customer Support',
        en: '24/7 Customer Support',
        zh: '24 小时客服在线',
        ms: 'Khidmat Pelanggan 24/7',
      }),
      description: pick({
        id: 'Tim customer care siap melayani konsultasi pembelian, panduan login, hingga klaim garansi via Telegram @buybitsofficial.',
        en: 'Our support team is always ready for purchase guidance, login setup, and warranty assistance via Telegram @buybitsofficial.',
        zh: '专业客服团队随时解答选购疑问、登录配置与售后换新，Telegram @buybitsofficial 实时响应。',
        ms: 'Pasukan sokongan sedia membantu panduan pembelian, cara log masuk dan tuntutan waranti melalui Telegram @buybitsofficial.',
      }),
      badge: pick({
        id: '@buybitsofficial',
        en: '@buybitsofficial',
        zh: '专属客服',
        ms: '@buybitsofficial',
      }),
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-neutral-900 text-white relative overflow-hidden border-t border-neutral-800">
      {/* Subtle Ambient Red Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-black text-red-400 bg-red-950/60 border border-red-800/60 px-3.5 py-1 rounded-full uppercase tracking-wider font-space">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {pick({
              id: 'STANDAR KUALITAS BUYBITS',
              en: 'BUYBITS QUALITY STANDARDS',
              zh: 'BUYBITS 卓越服务标准',
              ms: 'PIAWAIAN KUALITI BUYBITS',
            })}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black uppercase tracking-tight mt-3 text-white">
            {pick({
              id: 'MENGAPA RIBUAN PELANGGAN MEMILIH KAMI?',
              en: 'WHY THOUSANDS OF BUYERS CHOOSE US',
              zh: '为何数千名开发者与用户选择我们？',
              ms: 'MENGAPA RIBUAN PELANGGAN MEMILIH KAMI?',
            })}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-2">
            {pick({
              id: 'Komitmen kami memberikan layanan produk akun digital dan AI terbaik dengan keamanan dan kenyamanan maksimal.',
              en: 'Our commitment to providing top-tier digital AI accounts with maximum reliability and security.',
              zh: '专注为您提供最高品质、安全可靠的数字账号与 AI 工具支持。',
              ms: 'Komitmen kami memberikan akaun digital & AI terbaik dengan jaminan keselamatan maksimum.',
            })}
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-800/80 hover:bg-neutral-800 border border-neutral-700/80 hover:border-red-500/50 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 group shadow-lg"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-500/20 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-colors flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-neutral-900 text-neutral-300 border border-neutral-700 font-space">
                    {pillar.badge}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-black uppercase text-white tracking-tight mb-2 group-hover:text-red-400 transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
