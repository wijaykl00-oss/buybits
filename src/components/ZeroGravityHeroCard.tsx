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

  // Alternating Dark Chakra themes: Crimson Ember (#280B0F / #A51D24) vs Midnight Dark (#17171D)
  const bgClasses = card.isRed
    ? 'bg-gradient-to-b from-[#2A0D12] via-[#1C0A0F] to-[#111116] text-[#FFFFFF] border border-[#A51D24]/60 hover:border-[#FF7A00] shadow-[0_8px_24px_rgba(165,29,36,0.25)] hover:shadow-[0_0_24px_rgba(255,122,0,0.3)]'
    : 'bg-[#17171D] text-[#FFFFFF] border border-[rgba(255,122,0,0.22)] hover:border-[#FF7A00] shadow-[0_8px_24px_rgba(0,0,0,0.45)] hover:shadow-[0_0_24px_rgba(255,122,0,0.25)]';

  const isOpenAi = card.emblemType === 'openai';

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`${bgClasses} min-w-[132px] xs:min-w-[144px] sm:min-w-[158px] md:min-w-0 snap-center rounded-2xl p-2.5 sm:p-4 aspect-[4/5] flex flex-col items-center justify-between text-center cursor-default transition-all duration-200 hover:scale-[1.02] relative flex-shrink-0 md:flex-shrink overflow-hidden group select-none`}
    >
      {/* Subtle Konoha Swirl Watermark & Zero-Gravity Chakra Motifs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Konoha Spiral Accent */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className={`w-28 h-28 absolute -top-4 -right-4 ${
            card.isRed ? 'text-[#FF7A00]/15' : 'text-[#FF7A00]/10'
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
              className="w-14 h-14 sm:w-20 sm:h-20 text-[#FF9D24]"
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
              className="w-14 h-14 sm:w-20 sm:h-20 text-[#FF7A00]"
            >
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
              <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
            </svg>
          )}
        </div>
      </div>

      {/* Zero-Gravity Bubbles & Subtle Chakra Stars */}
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
            className="zg-bubble select-none opacity-45"
          />
        ))}

        {/* Small Chakra Sparkle Stars */}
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
            className="w-3 h-3 fill-[#FF9D24]"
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
          <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-[#FF7A00]">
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
            className="w-[82%] h-[82%] sm:w-[88%] sm:h-[88%] max-h-[115px] xs:max-h-[130px] sm:max-h-[175px] object-contain filter drop-shadow-[0_6px_12px_rgba(255,122,0,0.22)] select-none"
          />
        </div>
      </div>

      {/* Product Logo + Product Title Bottom Row */}
      <div className="w-full pt-1.5 relative z-30 pointer-events-none flex items-center justify-center gap-1.5">
        {isOpenAi ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FF9D24"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5 flex-shrink-0"
          >
            <path d="M19.34 9.5a5.5 5.5 0 0 0-.49-3.9 5.57 5.57 0 0 0-4.9-2.76 5.8 5.8 0 0 0-2.31.48 5.53 5.53 0 0 0-4.3-2.18 5.6 5.6 0 0 0-5.32 3.86 5.52 5.52 0 0 0 .91 5.48 5.5 5.5 0 0 0-.49 3.9 5.57 5.57 0 0 0 4.9 2.76c.79 0 1.57-.16 2.31-.48a5.53 5.53 0 0 0 4.3 2.18 5.6 5.6 0 0 0 5.32-3.86 5.52 5.52 0 0 0-.91-5.48Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FF7A00"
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
        <span className="text-[10px] sm:text-xs font-black tracking-wider uppercase font-space truncate text-[#FFFFFF]">
          {card.title}
        </span>
      </div>
    </div>
  );
});
