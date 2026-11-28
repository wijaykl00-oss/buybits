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

  // Find Claude products or fallback
  const claudePro = products.find((p) => p.name.toLowerCase().includes('claude pro')) || products[0];
  const claudeMax5x = products.find((p) => p.name.toLowerCase().includes('claude max 5x')) || products[1];
  const claudeMax20x = products.find((p) => p.name.toLowerCase().includes('claude max 20x')) || products[2];

  // Red & Black Alternating Antigravity Hero Cards
  const heroCards: ZeroGravityHeroCardData[] = [
    {
      title: 'CLAUDE PRO',
      badge: { id: '1 BULAN', en: '1 MONTH', zh: '1个月', ms: '1 BULAN' }[language],
      isRed: true,
      product: claudePro,
      boySprite: '/foto/boy1.png',
      cardIndex: 1,
      floatDuration: 3.8,
    },
    {
      title: 'CLAUDE PRO',
      badge: { id: '3 BULAN', en: '3 MONTHS', zh: '3个月', ms: '3 BULAN' }[language],
      isRed: false,
      product: claudePro,
      boySprite: '/foto/boy2.png',
      cardIndex: 2,
      floatDuration: 4.2,
    },
    {
      title: 'CLAUDE MAX 5X',
      badge: 'PROMO',
      isRed: true,
      product: claudeMax5x,
      boySprite: '/foto/boy3.png',
      cardIndex: 3,
      floatDuration: 3.5,
    },
    {
      title: 'CLAUDE MAX 5X',
      badge: 'EXCLUSIVE',
      isRed: false,
      product: claudeMax5x,
      boySprite: '/foto/boy4.png',
      cardIndex: 4,
      floatDuration: 4.5,
    },
    {
      title: 'CLAUDE MAX 20X',
      badge: 'VIP',
      isRed: true,
      product: claudeMax20x,
      boySprite: '/foto/boy1.png',
      cardIndex: 5,
      floatDuration: 3.9,
    },
  ];

  return (
    <div className="w-full bg-[#F6F3EC] pt-3 sm:pt-7 pb-5 sm:pb-10 border-b border-[#E2DDD2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Top Tag & Decorative Sparkle */}
        <div className="flex items-center justify-between mb-2 sm:mb-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* 8-pointed Red Star Icon */}
            <div className="text-red-600 flex-shrink-0">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="w-4 h-4 sm:w-6 sm:h-6 animate-pulse"
              >
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
                <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
              </svg>
            </div>
            <span className="text-[10px] xs:text-xs font-black text-neutral-700 tracking-[0.12em] sm:tracking-[0.2em] uppercase font-space truncate">
              {t('hero.trusted_marketplace')}
            </span>
          </div>

          {/* Right Decorative Star */}
          <div className="hidden sm:block text-neutral-800 flex-shrink-0">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 sm:w-5 sm:h-5 opacity-60 text-red-600"
            >
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
        </div>

        {/* Main Responsive Distinctive Headline & Subtitle */}
        <div className="max-w-5xl">
          <h1 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#111111] tracking-tight leading-[1.1] sm:leading-[1.04] uppercase break-words">
            {t('hero.title_part1')}{' '}
            <span className="inline-flex items-center justify-center align-middle mx-1 px-2 py-0.5 sm:px-3.5 sm:py-1.5 bg-red-600 text-white rounded-full border border-neutral-900 sm:border-2 shadow-sm transform hover:rotate-6 transition-transform">
              <ArrowRight className="w-3 h-3 sm:w-5 sm:h-5 stroke-[3]" />
            </span>{' '}
            {t('hero.title_part2')}
          </h1>
          <p className="text-[11px] sm:text-sm text-neutral-600 mt-1.5 sm:mt-2.5 max-w-2xl font-medium leading-relaxed">
            {{
              id: 'Penyedia Akun AI Resmi & Tools Digital Terpercaya — Akun Private, Legal, Bergaransi Penuh 30 Hari & Pengiriman Instan Otomatis.',
              en: 'Official & Trusted AI Accounts Marketplace — Private, 100% Legal, 30-Day Full Warranty & Instant Automated Delivery.',
              zh: '官方正版 AI 账号与开发工具精选商城 — 独享私有、合规质保、秒级自动发货与 24 小时售后支持。',
              ms: 'Pasaran Akaun AI & Alat Digital Rasmi Terpercaya — Akaun Peribadi, Sah, Waranti Penuh 30 Hari & Penghantaran Automatik.',
            }[language]}
          </p>
        </div>

        {/* Stats and Action Buttons Row */}
        <div className="mt-4 sm:mt-6 flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-6 pt-0.5 sm:pt-1">
          {/* Left Stats Counter (Clean Capsule Grid) */}
          <div className="grid grid-cols-3 sm:flex items-center gap-1.5 xs:gap-3 sm:gap-6 divide-x divide-neutral-300 bg-white/80 backdrop-blur-xs p-2 sm:px-4 sm:py-2.5 rounded-2xl border border-[#E2DDD2] shadow-2xs">
            <div className="text-center sm:text-left">
              <div className="text-base xs:text-lg sm:text-2xl font-black text-neutral-900 font-space leading-none">
                3K+
              </div>
              <div className="text-[8px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider mt-0.5 sm:mt-1">
                {t('hero.customers')}
              </div>
            </div>

            <div className="text-center sm:text-left pl-1.5 xs:pl-3 sm:pl-6">
              <div className="text-base xs:text-lg sm:text-2xl font-black text-neutral-900 font-space leading-none">
                2K+
              </div>
              <div className="text-[8px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider mt-0.5 sm:mt-1">
                {t('hero.orders')}
              </div>
            </div>

            <div className="text-center sm:text-left pl-1.5 xs:pl-3 sm:pl-6">
              <div className="text-base xs:text-lg sm:text-2xl font-black text-neutral-900 font-space flex items-center justify-center sm:justify-start gap-1 leading-none">
                <span>4.9</span>
                <span className="text-red-600 text-xs sm:text-sm font-black">★</span>
              </div>
              <div className="text-[8px] sm:text-[10px] text-neutral-500 font-bold uppercase tracking-wider mt-0.5 sm:mt-1">
                {t('hero.rating')}
              </div>
            </div>
          </div>

          {/* Right Action CTA Buttons (Full Width on Mobile) */}
          <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto">
            <button
              onClick={onShopNow}
              id="hero-btn-shop-now"
              className="flex-1 md:flex-none px-4 sm:px-8 py-2.5 sm:py-3.5 rounded-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 sm:gap-2 shadow-[0_4px_16px_rgba(220,38,38,0.35)] hover:shadow-[0_8px_25px_rgba(220,38,38,0.5)] active:scale-98 transition-all cursor-pointer font-space"
            >
              <span>{t('hero.shop_now')}</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
            </button>

            <button
              onClick={onHowToOrder}
              id="hero-btn-how-to-order"
              className="flex-1 md:flex-none px-3.5 sm:px-6 py-2.5 sm:py-3.5 rounded-full bg-white hover:bg-neutral-50 border-2 border-neutral-800 text-neutral-900 font-black text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center transition-all cursor-pointer shadow-2xs font-space"
            >
              <span>{t('hero.how_to_order')}</span>
            </button>
          </div>
        </div>

        {/* Showcase Cards: Touch Swipe Snap on Mobile & Grid on Desktop */}
        <div className="mt-4 sm:mt-8 flex md:grid md:grid-cols-5 gap-2.5 sm:gap-4 overflow-x-auto md:overflow-visible pb-2 md:pb-0 no-scrollbar snap-x">
          {heroCards.map((card, idx) => (
            <ZeroGravityHeroCard
              key={idx}
              card={card}
              onClick={() => card.product && onSelectProduct(card.product)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
