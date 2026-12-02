import React from 'react';

interface ChakraLoaderProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Naruto Dark Chakra rotating shuriken & orange chakra ring loading indicator.
 */
export const ChakraLoader: React.FC<ChakraLoaderProps> = ({
  label = 'Mengumpulkan Chakra...',
  size = 'md',
  className = '',
}) => {
  const dim = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-14 h-14' : 'w-10 h-10';
  const inner = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-5 h-5';

  return (
    <div className={`flex flex-col items-center justify-center gap-3 select-none ${className}`}>
      <div className={`relative ${dim} flex items-center justify-center`}>
        {/* Outer Spinning Orange Chakra Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-[#FF7A00]/20 border-t-[#FF7A00] border-r-[#FF9D24] animate-spin shadow-[0_0_16px_rgba(255,122,0,0.3)]" />

        {/* Inner Rotating Ninja Shuriken */}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className={`${inner} shuriken-spin text-[#FF9D24]`}
          aria-hidden="true"
        >
          <path
            d="M18 2L21.5 14.5L34 18L21.5 21.5L18 34L14.5 21.5L2 18L14.5 14.5L18 2Z"
            fill="currentColor"
          />
          <circle cx="18" cy="18" r="3" fill="#09090D" />
        </svg>
      </div>

      {label && (
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#A1A1AA] font-space">
          {label}
        </span>
      )}
    </div>
  );
};
