import React from 'react';

interface KuthuVilakkuProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const KuthuVilakku: React.FC<KuthuVilakkuProps> = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-10 h-28',
    md: 'w-14 h-40 sm:w-16 sm:h-48',
    lg: 'w-20 h-56 sm:w-24 sm:h-64',
  };

  return (
    <div className={`relative flex flex-col items-center select-none ${sizeClasses[size]} ${className}`}>
      {/* Flame with flickering animation & warm glow */}
      <div className="relative -mb-1 z-10">
        {/* Glow halo */}
        <div className="absolute -inset-3 bg-amber-400/30 rounded-full blur-md animate-pulse" />
        
        {/* Main flame */}
        <svg viewBox="0 0 20 30" className="w-5 h-8 sm:w-6 sm:h-9 animate-flame">
          <defs>
            <radialGradient id="flameInner" cx="50%" cy="80%" r="60%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#FEF08A" />
              <stop offset="70%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#DC2626" />
            </radialGradient>
          </defs>
          <path
            d="M10 2 C10 2, 16 12, 16 20 C16 25, 13 28, 10 28 C7 28, 4 25, 4 20 C4 12, 10 2, 10 2 Z"
            fill="url(#flameInner)"
          />
        </svg>
      </div>

      {/* Brass Lamp (Kuthu Vilakku) Body SVG */}
      <svg
        viewBox="0 0 60 140"
        className="w-full h-full drop-shadow-[0_4px_8px_rgba(180,120,30,0.3)]"
        fill="none"
      >
        <defs>
          <linearGradient id="brassGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A67C1E" />
            <stop offset="25%" stopColor="#E6C466" />
            <stop offset="50%" stopColor="#FFF2A1" />
            <stop offset="75%" stopColor="#E6C466" />
            <stop offset="100%" stopColor="#8A6310" />
          </linearGradient>
        </defs>

        {/* Top finial / Annam Bird or Crown */}
        <circle cx="30" cy="12" r="3.5" fill="url(#brassGold)" />
        <path d="M25 15 C25 15, 30 13, 35 15 L32 20 L28 20 Z" fill="url(#brassGold)" />

        {/* Oil Bowl (Thagadu) */}
        <ellipse cx="30" cy="24" rx="20" ry="5" fill="url(#brassGold)" />
        <path d="M10 24 C14 34, 46 34, 50 24 Z" fill="url(#brassGold)" />

        {/* Upper Ring Neck */}
        <ellipse cx="30" cy="34" rx="10" ry="3" fill="url(#brassGold)" />
        <rect x="27" y="34" width="6" height="12" fill="url(#brassGold)" rx="1" />

        {/* Middle Central Kalasam Bulb */}
        <ellipse cx="30" cy="52" rx="13" ry="8" fill="url(#brassGold)" />
        <ellipse cx="30" cy="50" rx="10" ry="4" fill="#6B4D0B" opacity="0.3" />

        {/* Lower Pillar / Stem */}
        <rect x="27" y="60" width="6" height="35" fill="url(#brassGold)" rx="1" />
        <ellipse cx="30" cy="76" rx="9" ry="3" fill="url(#brassGold)" />

        {/* Bottom Tiered Base (Peedam) */}
        <ellipse cx="30" cy="98" rx="16" ry="4" fill="url(#brassGold)" />
        <path d="M14 98 C14 104, 46 104, 46 98 L48 108 L12 108 Z" fill="url(#brassGold)" />
        <ellipse cx="30" cy="108" rx="22" ry="5" fill="url(#brassGold)" />
        <path d="M8 108 C8 116, 52 116, 52 108 L55 120 L5 120 Z" fill="url(#brassGold)" />
        <ellipse cx="30" cy="120" rx="27" ry="6" fill="url(#brassGold)" />
      </svg>
    </div>
  );
};
