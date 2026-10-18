import React from 'react';

interface ImageShieldProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number | string;
  height?: number | string;
  mode?: 'img' | 'background';
  aspectRatio?: string;
}

/**
 * ImageShield Component
 * Protects website images against right-click "Save Image As...", drag-to-desktop,
 * and mobile long-press context menus.
 * 
 * Features:
 * 1. Invisible Click-Shield Overlay: Transparent absolute layer intercepts long-press & touch events.
 * 2. Pointer-events none on actual media: Disables browser-level asset grabbers.
 * 3. Supports CSS background-image mode for maximum obfuscation.
 * 4. Inline contextmenu & dragstart suppression.
 */
export const ImageShield: React.FC<ImageShieldProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  width,
  height,
  mode = 'img',
  aspectRatio,
}) => {
  if (mode === 'background') {
    return (
      <div
        className={`relative overflow-hidden select-none ${className}`}
        style={{
          width,
          height,
          aspectRatio,
          backgroundImage: `url("${src}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        aria-label={alt}
        role="img"
      >
        {/* Invisible Click-Shield Overlay */}
        <div
          className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto"
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative inline-block overflow-hidden select-none ${className}`}
      style={{ width, height, aspectRatio }}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Underlying Real Image with Disabled Pointer and Drag */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onContextMenu={(e) => e.preventDefault()}
        className={`pointer-events-none select-none transition-all duration-200 ${imgClassName}`}
        style={{
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none',
        }}
      />

      {/* Invisible Click-Shield Overlay sitting directly above the image */}
      <div
        className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto cursor-default"
        aria-hidden="true"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      />
    </div>
  );
};
