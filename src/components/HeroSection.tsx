import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Star,
} from 'lucide-react';
import { Product } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { ZeroGravityHeroCard, ZeroGravityHeroCardData } from './ZeroGravityHeroCard';

interface HeroSectionProps {
  onShopNow: () => void;
  onSelectProduct: (product: Product) => void;
  onHowToOrder: () => void;
  products: Product[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onSelectProduct,
  onHowToOrder,
  products,
}) => {
  const { language, t } = useLanguage();

  const claudePro = products.find((p) => p.name.toLowerCase().includes('claude pro')) || products[0];
  const claudeMax5x = products.find((p) => p.name.toLowerCase().includes('claude max 5x')) || products[1];
  const claudeMax20x = products.find((p) => p.name.toLowerCase().includes('claude max 20x')) || products[2];

  const heroCards: ZeroGravityHeroCardData[] = [
    {
      title: 'CLAUDE PRO',
      badge: { id: '1 BULAN', en: '1 MONTH', zh: '1个月', ms: '1 BULAN' }[language],
      isRed: true,
      product: claudePro,
      boySprite: '/naruto/naruto-card-1.png',
      cardIndex: 1,
      floatDuration: 3.8,
      emblemType: 'claude',
    },
    {
      title: 'CLAUDE PRO',
      badge: { id: '3 BULAN', en: '3 MONTHS', zh: '3个月', ms: '3 BULAN' }[language],
      isRed: false,
      product: claudePro,
      boySprite: '/naruto/naruto-card-2.png',
      cardIndex: 2,
      floatDuration: 4.3,
      emblemType: 'openai',
    },
    {
      title: 'CLAUDE MAX 5X',
      badge: 'PROMO',
      isRed: true,
      product: claudeMax5x,
      boySprite: '/naruto/naruto-card-3.png',
      cardIndex: 3,
      floatDuration: 3.6,
      emblemType: 'claude',
    },
    {
      title: 'CLAUDE MAX 5X',
      badge: 'EXCLUSIVE',
      isRed: false,
      product: claudeMax5x,
      boySprite: '/naruto/naruto-card-4.png',
      cardIndex: 4,
      floatDuration: 4.5,
      emblemType: 'openai',
    },
    {
      title: 'CLAUDE MAX 20X',
      badge: 'VIP',
      isRed: true,
      product: claudeMax20x,
      boySprite: '/naruto/naruto-card-5.png',
      cardIndex: 5,
      floatDuration: 4.0,
      emblemType: 'claude',
    },
  ];

  return (
    <section className="w-full bg-[#09090D] pt-4 sm:pt-8 pb-6 sm:pb-11 border-b border-[rgba(255,122,0,0.20)] relative overflow-hidden">
      {/* Dark Konoha Hokage Rock Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src="/naruto/konoha-dark-bg.jpg"
          alt=""
          decoding="async"
          className="w-full h-full object-cover object-right-top opacity-30 sm:opacity-40 select-none"
          style={{
            maskImage: 'linear-gradient(to left, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 88%)',
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 88%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,13,0.4) 0%, rgba(9,9,13,0.65) 55%, #09090D 100%)',
          }}
        />
        {/* Subtle Ambient Orange Chakra Aura */}
        <div
          className="hidden sm:block absolute -top-24 right-12 w-96 h-96 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(255,122,0,0.14) 0%, rgba(165,29,36,0.06) 45%, transparent 72%)',
          }}
        />
      </div>

      {/* Subtle Chakra Ember Particles & Ninja Atmospheric Vectors */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
        {/* Crisp Ninja Shuriken Accent */}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="hidden md:block w-6 h-6 absolute top-14 right-8 text-[#FF7A00]/65"
        >
          <path
            d="M18 2L22 14L34 18L22 22L18 34L14 22L2 18L14 14L18 2Z"
            fill="currentColor"
          />
          <circle cx="18" cy="18" r="3" fill="#09090D" />
        </svg>

        {/* Subtle CSS Floating Chakra Embers */}
        <span className="chakra-ember w-1.5 h-1.5 rounded-full bg-[#FF7A00] absolute top-24 right-1/3" />
        <span className="chakra-ember w-2 h-2 rounded-full bg-[#FF9D24] absolute top-44 right-1/4" style={{ animationDelay: '-2.2s' }} />
        <span className="chakra-ember w-1.5 h-1.5 rounded-full bg-[#FF7A00] absolute bottom-48 right-12" style={{ animationDelay: '-4.1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Two-Column Dark Chakra Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
          {/* LEFT COLUMN: Editorial Headline, Stats & CTAs */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Marketplace Label */}
            <div className="inline-flex items-center gap-2 bg-[#17171D] border border-[rgba(255,122,0,0.35)] px-3 py-1 rounded-full shadow-[0_0_14px_rgba(255,122,0,0.12)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-3.5 h-3.5 text-[#FF7A00] flex-shrink-0"
              >
                <path
                  d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
                  fill="currentColor"
                />
              </svg>
              <span className="text-[10px] sm:text-xs font-black text-[#FF9D24] tracking-[0.12em] uppercase font-space">
                {t('hero.trusted_marketplace')}
              </span>
            </div>

            {/* Large Headline */}
            <div>
              <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl lg:text-[48px] font-black text-[#FFFFFF] tracking-tight leading-[1.08] uppercase break-words">
                {t('hero.title_part1')}{' '}
                <span className="inline-flex items-center justify-center align-middle mx-1 px-2.5 py-0.5 sm:px-3 sm:py-1 bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] rounded-lg shadow-[0_0_16px_rgba(255,122,0,0.4)]">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[3]" />
                </span>{' '}
                {t('hero.title_part2')}
              </h1>

              <p className="text-xs sm:text-sm text-[#A1A1AA] mt-3 max-w-xl font-medium leading-relaxed">
                {{
                  id: 'Penyedia Akun AI Resmi & Tools Digital Terpercaya — Akun Private, Legal, Bergaransi Penuh 30 Hari & Pengiriman Instan Otomatis.',
                  en: 'Official & Trusted AI Accounts Marketplace — Private, 100% Legal, 30-Day Full Warranty & Instant Automated Delivery.',
                  zh: '官方正版 AI 账号与开发工具精选商城 — 独享私有、合规质保、秒级自动发货与 24 小时售后支持。',
                  ms: 'Pasaran Akaun AI & Alat Digital Rasmi Terpercaya — Akaun Peribadi, Sah, Waranti Penuh 30 Hari & Penghantaran Automatik.',
                }[language]}
              </p>
            </div>

            {/* Customer Stats & Primary/Secondary CTAs Row */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5">
              {/* 3 Stat Cards Capsule */}
              <div className="grid grid-cols-3 bg-[#17171D] border border-[rgba(255,122,0,0.22)] rounded-xl overflow-hidden divide-x divide-white/10">
                <div className="text-center px-3 sm:px-4 py-2.5">
                  <div className="text-base sm:text-xl font-black text-[#FFFFFF] font-space leading-none flex items-center justify-center gap-1">
                    <span className="text-[#FF7A00] text-xs">⚡</span>
                    <span>3K+</span>
                  </div>
                  <div className="text-[8px] sm:text-[10px] text-[#A1A1AA] font-bold uppercase tracking-wider mt-1">
                    {t('hero.customers')}
                  </div>
                </div>
                <div className="text-center px-3 sm:px-4 py-2.5">
                  <div className="text-base sm:text-xl font-black text-[#FFFFFF] font-space leading-none flex items-center justify-center gap-1">
                    <span className="text-[#FF9D24] text-xs">✔</span>
                    <span>2K+</span>
                  </div>
                  <div className="text-[8px] sm:text-[10px] text-[#A1A1AA] font-bold uppercase tracking-wider mt-1">
                    {t('hero.orders')}
                  </div>
                </div>
                <div className="text-center px-3 sm:px-4 py-2.5">
                  <div className="text-base sm:text-xl font-black text-[#FFFFFF] font-space flex items-center justify-center gap-1 leading-none">
                    <span>4.9</span>
                    <span className="text-[#FF7A00] text-xs sm:text-sm font-black">★</span>
                  </div>
                  <div className="text-[8px] sm:text-[10px] text-[#A1A1AA] font-bold uppercase tracking-wider mt-1">
                    {t('hero.rating')}
                  </div>
                </div>
              </div>

              {/* Primary (Gradient Orange) & Secondary (Dark Chakra) CTA Buttons */}
              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={onShopNow}
                  id="hero-btn-shop-now"
                  className="chakra-btn-primary flex-1 sm:flex-none px-5 sm:px-7 py-3 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#FF9D24]/60 cursor-pointer font-space"
                >
                  <span>{t('hero.shop_now')}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[3]" />
                </button>

                <button
                  onClick={onHowToOrder}
                  id="hero-btn-how-to-order"
                  className="chakra-btn-secondary flex-1 sm:flex-none px-4 sm:px-5 py-3 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center cursor-pointer font-space"
                >
                  <span>{t('hero.how_to_order')}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Naruto Chibi with Glowing Orange Chakra Ring */}
          <div className="lg:col-span-5 flex items-center justify-center relative py-2 sm:py-0">
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[320px] lg:h-[320px] flex items-center justify-center">
              <svg
                viewBox="0 0 320 320"
                fill="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <circle
                  cx="160"
                  cy="168"
                  r="116"
                  fill="#17171D"
                  fillOpacity="0.45"
                  stroke="#FF7A00"
                  strokeWidth="6"
                  strokeDasharray="20 10"
                />
                <circle
                  cx="160"
                  cy="168"
                  r="96"
                  stroke="#A51D24"
                  strokeWidth="2.5"
                  strokeOpacity="0.6"
                />
                <path d="M258 48L278 30" stroke="#FF7A00" strokeWidth="4" strokeLinecap="round" />
                <path d="M274 72L298 64" stroke="#FF9D24" strokeWidth="4" strokeLinecap="round" />
                <path d="M236 34L244 12" stroke="#A51D24" strokeWidth="3.5" strokeLinecap="round" />
              </svg>

              <img
                src="/naruto/hero-naruto.png"
                alt="Naruto Uzumaki - Buybits Official Maskot"
                decoding="async"
                className="relative z-10 w-[88%] h-[88%] object-contain drop-shadow-[0_0_24px_rgba(255,122,0,0.28)] select-none"
              />
            </div>
          </div>
        </div>

        {/* 5-Card Naruto Chibi Showcase Row */}
        <div className="mt-4 sm:mt-6 flex md:grid md:grid-cols-5 gap-3 sm:gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0 no-scrollbar snap-x relative z-20">
          {heroCards.map((card, idx) => (
            <ZeroGravityHeroCard key={idx} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};
