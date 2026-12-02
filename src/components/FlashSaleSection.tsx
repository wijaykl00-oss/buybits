import React, { useState, useEffect, useMemo } from 'react';
import { Hourglass } from 'lucide-react';
import { Product } from '../types';
import { FlashSaleProductCard } from './FlashSaleProductCard';
import { getFlashSaleRotation } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { translateCategoryLabel } from '../i18n/productTranslations';

interface FlashSaleSectionProps {
  products: Product[];
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewAllFlashSale?: () => void;
  currencyMode: 'USD' | 'IDR';
  /**
   * compactMode=true  → homepage: hanya tampilkan max 6 produk berdasarkan rotasi 6 jam
   * compactMode=false → menu Flash Sale: tampilkan seluruh produk tanpa batasan
   */
  compactMode?: boolean;
}

type FlashSaleCategory = 'Semua' | 'ChatGPT' | 'Claude' | 'Gemini' | 'Cursor' | 'Higgsfield' | 'Kiro';

interface FlashSaleCountdownProps {
  initialSeconds: number;
  onBoundaryReached: () => void;
}

const FlashSaleCountdown: React.FC<FlashSaleCountdownProps> = React.memo(({
  initialSeconds,
  onBoundaryReached,
}) => {
  const { language, t } = useLanguage();
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    setTimeLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onBoundaryReached();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onBoundaryReached]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  const format2 = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="bg-[#09090D]/90 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-[rgba(255,122,0,0.40)] self-start lg:self-center shadow-[0_0_24px_rgba(255,122,0,0.18)] font-space min-w-[260px] sm:min-w-[285px]">
      <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-black text-[#A1A1AA] uppercase tracking-wider mb-3">
        <Hourglass className="w-3.5 h-3.5 text-[#FF7A00]" />
        <span>
          {language === 'zh' ? '下次轮换倒计时：'
            : language === 'en' ? 'NEXT ROTATION IN:'
            : language === 'ms' ? 'PUTARAN SETERUSNYA DALAM:'
            : 'ROTASI BERIKUTNYA DALAM:'}
        </span>
      </div>
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex flex-col items-center flex-1">
          <span className="w-full bg-[#17171D] text-[#FF9D24] font-mono text-2xl sm:text-3xl font-black py-2 rounded-xl border border-[rgba(255,122,0,0.28)] text-center shadow-inner">
            {format2(hours)}
          </span>
          <span className="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-wider mt-1.5">{t('flash.hours')}</span>
        </div>
        <span className="text-xl font-black text-[#FF7A00] -mt-5">:</span>
        <div className="flex flex-col items-center flex-1">
          <span className="w-full bg-[#17171D] text-[#FF9D24] font-mono text-2xl sm:text-3xl font-black py-2 rounded-xl border border-[rgba(255,122,0,0.28)] text-center shadow-inner">
            {format2(minutes)}
          </span>
          <span className="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-wider mt-1.5">{t('flash.minutes')}</span>
        </div>
        <span className="text-xl font-black text-[#FF7A00] -mt-5">:</span>
        <div className="flex flex-col items-center flex-1">
          <span className="w-full bg-[#17171D] text-[#FF9D24] font-mono text-2xl sm:text-3xl font-black py-2 rounded-xl border border-[rgba(255,122,0,0.28)] text-center shadow-inner">
            {format2(seconds)}
          </span>
          <span className="text-[9px] font-bold text-[#A1A1AA] uppercase tracking-wider mt-1.5">{t('flash.seconds')}</span>
        </div>
      </div>
    </div>
  );
});

const CategoryChipIcon: React.FC<{ cat: FlashSaleCategory; active: boolean }> = ({ cat, active }) => {
  const strokeColor = active ? '#09090D' : '#A1A1AA';
  switch (cat) {
    case 'Semua':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 flex-shrink-0">
          <path
            d="M12 12m-8 0a8 8 0 1 0 16 0a6 6 0 1 0 -12 0a3.5 3.5 0 1 0 7 0"
            stroke={active ? '#09090D' : '#FF7A00'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ChatGPT':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" className="w-3.5 h-3.5 flex-shrink-0">
          <circle cx="12" cy="12" r="8" />
          <path d="M8 12a4 4 0 0 1 8 0" />
        </svg>
      );
    case 'Claude':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke={active ? '#09090D' : '#FF7A00'} strokeWidth="2.4" strokeLinecap="round" className="w-3.5 h-3.5 flex-shrink-0">
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
        </svg>
      );
    case 'Gemini':
      return (
        <svg viewBox="0 0 24 24" fill={active ? '#09090D' : '#60A5FA'} className="w-3.5 h-3.5 flex-shrink-0">
          <path d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z" />
        </svg>
      );
    case 'Cursor':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke={strokeColor} strokeWidth="2" className="w-3.5 h-3.5 flex-shrink-0">
          <path d="m21 16-9 5-9-5V8l9-5 9 5v8Z" />
          <path d="m3 8 9 5 9-5" />
        </svg>
      );
    case 'Higgsfield':
      return (
        <span className={`text-[11px] font-black leading-none ${active ? 'text-[#09090D]' : 'text-[#A1A1AA]'}`}>H</span>
      );
    case 'Kiro':
      return (
        <span className={`text-[11px] font-black leading-none ${active ? 'text-[#09090D]' : 'text-[#A1A1AA]'}`}>K</span>
      );
    default:
      return null;
  }
};

export const FlashSaleSection: React.FC<FlashSaleSectionProps> = React.memo(({
  products,
  onQuickView,
  onBuyNow,
  onAddToCart,
  currencyMode,
  compactMode = false,
}) => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<FlashSaleCategory>('Semua');

  // ---- Rotation state (recalculates only at 6h boundary or products update) ----
  const [rotationInfo, setRotationInfo] = useState(() => getFlashSaleRotation(products));

  useEffect(() => {
    setRotationInfo(getFlashSaleRotation(products));
  }, [products]);

  const handleRotationBoundary = React.useCallback(() => {
    setRotationInfo(getFlashSaleRotation(products));
  }, [products]);

  const categories: FlashSaleCategory[] = [
    'Semua', 'ChatGPT', 'Claude', 'Gemini', 'Cursor', 'Higgsfield', 'Kiro',
  ];

  const matchesCategory = (p: Product, cat: FlashSaleCategory): boolean => {
    if (cat === 'Semua') return true;
    const brand = (p.brand || '').toLowerCase();
    const name = (p.name || '').toLowerCase();
    const category = (p.category || '').toLowerCase();
    switch (cat) {
      case 'ChatGPT': return brand === 'chatgpt' || name.includes('chatgpt') || category.includes('chatgpt');
      case 'Claude':  return brand === 'claude'  || name.includes('claude')  || category.includes('claude');
      case 'Gemini':  return brand === 'google'  || name.includes('gemini')  || category.includes('gemini');
      case 'Cursor':  return brand === 'cursor'  || name.includes('cursor')  || category.includes('cursor');
      case 'Higgsfield': return brand === 'higgsfield' || name.includes('higgsfield') || category.includes('higgsfield');
      case 'Kiro':    return brand === 'kiro'    || name.includes('kiro')    || category.includes('kiro');
      default: return true;
    }
  };

  /**
   * displayList logic:
   * - Homepage (compactMode=true): gunakan max 6 produk dari rotasi, lalu filter kategori
   * - Menu Flash Sale (compactMode=false): tampilkan SELURUH produk, lalu filter kategori
   */
  const displayList = useMemo(() => {
    const sourceList = compactMode ? rotationInfo.displayedProducts : products;
    if (selectedCategory === 'Semua') return sourceList;
    return sourceList.filter((p) => matchesCategory(p, selectedCategory));
  }, [compactMode, rotationInfo.displayedProducts, products, selectedCategory]);

  return (
    <section id="flash-sale-section" className="py-8 sm:py-14 bg-[#09090D] text-[#FFFFFF] relative overflow-hidden border-b border-[rgba(255,122,0,0.20)]">
      {/* Subtle Bottom-Right Hokage Rock Silhouette Atmospheric Accent */}
      <div className="hidden lg:block absolute bottom-0 right-0 w-[440px] h-[210px] pointer-events-none opacity-15 z-0">
        <img
          src="/naruto/konoha-dark-bg.jpg"
          alt=""
          decoding="async"
          className="w-full h-full object-cover object-center select-none"
          style={{
            maskImage: 'radial-gradient(ellipse at bottom right, rgba(0,0,0,0.9) 10%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at bottom right, rgba(0,0,0,0.9) 10%, transparent 75%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* CINEMATIC NARUTO DARK CHAKRA MEGA FLASH SALE BANNER */}
        <div className="relative rounded-[20px] bg-gradient-to-r from-[#111116] via-[#260D11] to-[#1A0E0A] p-6 sm:p-9 border border-[#FF7A00]/55 shadow-[0_0_32px_rgba(255,122,0,0.18)] overflow-hidden mb-8">
          {/* Dark Konoha Backdrop inside Banner */}
          <img
            src="/naruto/konoha-dark-bg.jpg"
            alt=""
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right opacity-35 pointer-events-none select-none"
          />

          {/* Fire & Crimson Dark Chakra Vignette Gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, rgba(9,9,13,0.94) 0%, rgba(17,17,22,0.82) 38%, rgba(165,29,36,0.35) 68%, rgba(9,9,13,0.88) 100%)',
            }}
          />

          {/* Warm Orange Chakra Glow Behind Center-Right Naruto */}
          <div
            className="hidden sm:block absolute top-1/2 left-[60%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[280px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(255,122,0,0.42) 0%, rgba(165,29,36,0.22) 48%, transparent 72%)',
            }}
          />

          {/* Subtle Stylized Akatsuki Red Clouds & Ninja Shuriken */}
          <svg
            viewBox="0 0 120 60"
            fill="none"
            className="hidden sm:block w-28 h-14 absolute -top-2 -left-3 text-[#A51D24]/75 pointer-events-none"
          >
            <path
              d="M14 44c-6 0-11-4-11-10s5-10 11-10c2-7 9-12 17-12 9 0 17 7 18 16 4-1 9 2 9 7 0 5-4 9-9 9H14Z"
              fill="currentColor"
              stroke="#FF7A00"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            viewBox="0 0 120 60"
            fill="none"
            className="hidden sm:block w-24 h-12 absolute -bottom-2 right-4 text-[#A51D24]/75 pointer-events-none"
          >
            <path
              d="M14 44c-6 0-11-4-11-10s5-10 11-10c2-7 9-12 17-12 9 0 17 7 18 16 4-1 9 2 9 7 0 5-4 9-9 9H14Z"
              fill="currentColor"
              stroke="#FF7A00"
              strokeWidth="1.5"
            />
          </svg>
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="hidden md:block w-7 h-7 absolute top-5 right-6 text-[#A1A1AA]/65 pointer-events-none"
          >
            <path
              d="M18 2L22 14L34 18L22 22L18 34L14 22L2 18L14 14L18 2Z"
              fill="currentColor"
            />
            <circle cx="18" cy="18" r="3" fill="#09090D" />
          </svg>

          {/* Subtle Konoha Spiral Seal Top Center */}
          <svg
            viewBox="0 0 80 80"
            fill="none"
            className="hidden md:block w-20 h-20 absolute top-3 left-[41%] text-white/[0.08] pointer-events-none"
          >
            <path
              d="M40 40m-28 0a28 28 0 1 0 56 0a20 20 0 1 0 -40 0a12 12 0 1 0 24 0"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>

          {/* Center-Right Naruto Kurama Chakra Action Figure (Desktop/Tablet) */}
          <div className="hidden lg:flex items-end justify-center absolute inset-y-0 right-[26%] w-[320px] pointer-events-none z-[5]">
            <img
              src="/naruto/naruto-chakra-action.png"
              alt="Naruto Kurama Chakra Flash Sale"
              decoding="async"
              className="h-[104%] w-auto object-contain object-bottom drop-shadow-[0_0_24px_rgba(255,122,0,0.45)] select-none"
            />
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            {/* Left: Rotation Badge, Headline & Supporting Line */}
            <div className="space-y-3 max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#09090D]/85 text-[#FFFFFF] text-[10px] sm:text-xs font-black tracking-wider uppercase font-space border border-[#FF7A00]/40 shadow-[0_0_12px_rgba(255,122,0,0.18)]">
                <span className="text-[#FF7A00]">🔥</span>
                <span>
                  {compactMode
                    ? (language === 'zh' ? '每 6 小时轮换 • 全场直降 80%'
                      : language === 'en' ? 'ROTATES EVERY 6 HOURS • FLAT 80% OFF'
                      : language === 'ms' ? 'PUTARAN SETIAP 6 JAM • DISKAUN FLAT 80%'
                      : 'ROTASI 6 JAM SEKALI • DISKON FLAT 80%')
                    : (language === 'zh' ? '全部产品 • 全场直降 80%'
                      : language === 'en' ? 'ALL PRODUCTS • FLAT 80% OFF'
                      : language === 'ms' ? 'SEMUA PRODUK • DISKAUN FLAT 80%'
                      : 'SEMUA PRODUK • DISKON FLAT 80%')
                  }
                </span>
              </div>

              {/* Main Headline */}
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#FFFFFF] font-display leading-[1.02] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                MEGA{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A00] to-[#FF9D24]">
                  FLASH SALE
                </span>{' '}
                <span className="block sm:inline text-[#FFFFFF]">
                  80% OFF
                </span>
              </h2>

              {/* Supporting Copy */}
              <p className="text-xs sm:text-sm font-bold text-[#A1A1AA]">
                {compactMode
                  ? (language === 'zh' ? '限时超值闪购，千万别错过！'
                    : language === 'en' ? "Don't miss out on today's limited ninja deals!"
                    : language === 'ms' ? 'Jangan sampai terlepas tawaran terhad ini!'
                    : 'Jangan sampai kelewatan!')
                  : (language === 'zh' ? `共 ${products.length} 款产品`
                    : language === 'en' ? `${products.length} products available`
                    : language === 'ms' ? `${products.length} produk tersedia`
                    : `${products.length} produk tersedia`)
                }
              </p>
            </div>

            {/* Right: Ninja Mission Countdown Timer */}
            {compactMode && (
              <FlashSaleCountdown
                initialSeconds={rotationInfo.secondsRemaining}
                onBoundaryReached={handleRotationBoundary}
              />
            )}
          </div>
        </div>

        {/* CATEGORY NAVIGATION PILLS */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-6 no-scrollbar font-space">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all duration-150 cursor-pointer whitespace-nowrap border flex items-center gap-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#FF7A00] to-[#FF9D24] text-[#09090D] border-[#FF9D24] shadow-[0_0_18px_rgba(255,122,0,0.45)]'
                    : 'bg-[#111116]/90 text-[#A1A1AA] border-[#272732] hover:border-[#FF7A00]/60 hover:text-[#FFFFFF]'
                }`}
              >
                <CategoryChipIcon cat={cat} active={isSelected} />
                <span>{translateCategoryLabel(cat, language)}</span>
              </button>
            );
          })}
        </div>

        {/* PRODUCT CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {displayList.map((product) => (
            <FlashSaleProductCard
              key={`flash-card-${product.id}`}
              product={product}
              onQuickView={onQuickView}
              onBuyNow={onBuyNow}
              onAddToCart={onAddToCart}
              currencyMode={currencyMode}
            />
          ))}
        </div>

        {/* Empty State */}
        {displayList.length === 0 && (
          <div className="bg-[#17171D] rounded-2xl p-8 text-center mt-8 border border-[rgba(255,122,0,0.20)]">
            <p className="text-sm font-bold text-[#A1A1AA] uppercase font-space">
              {t('flash.empty', { category: translateCategoryLabel(selectedCategory, language) })}
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('Semua')}
              className="chakra-btn-primary mt-3 px-4 py-2 text-xs font-black rounded-full uppercase cursor-pointer"
            >
              {t('home.view_all_products')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
});
