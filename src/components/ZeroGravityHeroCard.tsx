import React, { useState, useCallback, useMemo } from 'react';
import { Product } from '../types';

export interface ZeroGravityHeroCardData {
  title: string;
  badge: string;
  isRed: boolean;
  product?: Product;
  boySprite: string;
  cardIndex: number;
  floatDuration: number;
  emblemType?: 'claude' | 'openai';
}

interface ZeroGravityHeroCardProps {
  card: ZeroGravityHeroCardData;
  onClick?: () => void;
}

interface BubbleConfig {
  id: number;
  size: number;
  left: number;
  duration: number;
  delay: number;
}

export const ZeroGravityHeroCard: React.FC<ZeroGravityHeroCardProps> = React.memo(({ card }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  // Unique procedural bubbles for each card (pure GPU-composited CSS animations)
  const bubbles: BubbleConfig[] = useMemo(() => {
    const idx = card.cardIndex;
    return [
      {
        id: 1,
        size: 13 + (idx * 3) % 7,
        left: 14 + (idx * 17) % 28,
        duration: 5.0 + idx * 0.4,
        delay: -1.2 * idx,
      },
      {
        id: 2,
        size: 9 + (idx * 2) % 5,
        left: 56 + (idx * 13) % 30,
        duration: 4.1 + idx * 0.3,
        delay: -2.1 * idx,
      },
      {
        id: 3,
        size: 16 + (idx * 4) % 8,
        left: 32 + (idx * 19) % 32,
        duration: 5.8 + idx * 0.45,
        delay: -0.8 * idx,
      },
    ];
  }, [card.cardIndex]);

  // Exact design-system alternating themes: Akatsuki Red (#D9252A) vs Midnight Navy (#101321)
  const bgClasses = card.isRed
    ? 'bg-[#D9252A] text-[#FFFDF8] border-2 border-[#171717] shadow-[4px_4px_0px_#171717]'
    : 'bg-[#101321] text-[#FFFDF8] border-2 border-[#171717] shadow-[4px_4px_0px_#171717]';

  const isOpenAi = card.emblemType === 'openai';

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${bgClasses} min-w-[132px] xs:min-w-[144px] sm:min-w-[158px] md:min-w-0 snap-center rounded-2xl p-2.5 sm:p-4 aspect-[4/5] flex flex-col items-center justify-between text-center cursor-default transition-transform duration-150 hover:-translate-y-1 relative flex-shrink-0 md:flex-shrink overflow-hidden group select-none`}
    >
      {/* Subtle Konoha Swirl Watermark & Zero-Gravity Chakra Motifs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Konoha Spiral Accent (subtle editorial stroke) */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className={`w-28 h-28 absolute -top-4 -right-4 ${
            card.isRed ? 'text-[#9F181D]/35' : 'text-white/[0.06]'
          }`}
        >
          <path
            d="M60 60m-42 0a42 42 0 1 0 84 0a32 32 0 1 0 -64 0a22 22 0 1 0 44 0a12 12 0 1 0 -24 0"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>

        {/* Center Subtle Brand Motif behind Naruto */}
        <div className="absolute inset-0 flex items-center justify-center opacity-15">
          {isOpenAi ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`w-14 h-14 sm:w-20 sm:h-20 ${card.isRed ? 'text-white' : 'text-[#F28C28]'}`}
            >
              <path d="M19.34 9.5a5.5 5.5 0 0 0-.49-3.9 5.57 5.57 0 0 0-4.9-2.76 5.8 5.8 0 0 0-2.31.48 5.53 5.53 0 0 0-4.3-2.18 5.6 5.6 0 0 0-5.32 3.86 5.52 5.52 0 0 0 .91 5.48 5.5 5.5 0 0 0-.49 3.9 5.57 5.57 0 0 0 4.9 2.76c.79 0 1.57-.16 2.31-.48a5.53 5.53 0 0 0 4.3 2.18 5.6 5.6 0 0 0 5.32-3.86 5.52 5.52 0 0 0-.91-5.48Z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              className={`w-14 h-14 sm:w-20 sm:h-20 ${card.isRed ? 'text-white' : 'text-[#F28C28]'}`}
            >
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
            </svg>
          )}
        </div>
      </div>

      {/* Zero-Gravity Bubbles & Subtle Twinkling Chakra Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {bubbles.map((b) => (
          <img
            key={b.id}
            src="/hero-cards/bubble.svg"
            alt=""
            decoding="async"
            style={{
              position: 'absolute',
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              bottom: '-25px',
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            }}
            className="zg-bubble select-none opacity-65"
          />
        ))}

        {/* Small Decorative Stars */}
        <div
          className={`absolute transition-opacity duration-200 ${
            isHovered ? 'opacity-100' : 'opacity-65'
          }`}
          style={{
            top: `${12 + (card.cardIndex * 5) % 18}%`,
            right: `${12 + (card.cardIndex * 7) % 20}%`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className={`w-3 h-3 ${card.isRed ? 'fill-[#FFFDF8]' : 'fill-[#F28C28]'}`}
          >
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        <div
          className="absolute opacity-45"
          style={{
            bottom: '26%',
            left: `${12 + (card.cardIndex * 6) % 16}%`,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-[#FFFDF8]">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>
      </div>

      {/* Floating Naruto Uzumaki Chibi Pose Illustration */}
      <div className="w-full flex-1 flex items-center justify-center relative z-20 pointer-events-none pt-1">
        <div
          style={{ animationDuration: `${card.floatDuration}s` }}
          className="zg-boy w-full h-full flex items-center justify-center relative"
        >
          <img
            src={card.boySprite}
            alt={`Naruto Uzumaki - ${card.title}`}
            decoding="async"
            className="w-[82%] h-[82%] sm:w-[88%] sm:h-[88%] max-h-[115px] xs:max-h-[130px] sm:max-h-[175px] object-contain filter drop-shadow-[0_4px_4px_rgba(0,0,0,0.28)] select-none"
          />
        </div>
      </div>

      {/* Product Logo + Product Title Bottom Row */}
      <div className="w-full pt-1.5 relative z-30 pointer-events-none flex items-center justify-center gap-1.5">
        {isOpenAi ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 text-[#FFFDF8] flex-shrink-0"
          >
            <path d="M19.34 9.5a5.5 5.5 0 0 0-.49-3.9 5.57 5.57 0 0 0-4.9-2.76 5.8 5.8 0 0 0-2.31.48 5.53 5.53 0 0 0-4.3-2.18 5.6 5.6 0 0 0-5.32 3.86 5.52 5.52 0 0 0 .91 5.48 5.5 5.5 0 0 0-.49 3.9 5.57 5.57 0 0 0 4.9 2.76c.79 0 1.57-.16 2.31-.48a5.53 5.53 0 0 0 4.3 2.18 5.6 5.6 0 0 0 5.32-3.86 5.52 5.52 0 0 0-.91-5.48Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F28C28"
            strokeWidth="2.8"
            strokeLinecap="round"
            className="w-3.5 h-3.5 flex-shrink-0"
          >
            <line x1="12" y1="2" x2="12" y2="22" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
            <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
          </svg>
        )}
        <span className="text-[10px] sm:text-xs font-black tracking-wider uppercase font-space truncate text-[#FFFDF8]">
          {card.title}
        </span>
      </div>
    </div>
  );
});
