import React from 'react';

interface KolamDividerProps {
  label?: string;
  subLabel?: string;
}

export const KolamDivider: React.FC<KolamDividerProps> = ({ label, subLabel }) => {
  return (
    <div className="flex flex-col items-center justify-center my-8 select-none">
      <div className="flex items-center gap-3 w-full max-w-lg px-4">
        {/* Left flourish line */}
        <div className="flex-1 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#800020]" />
        
        {/* Center Kolam SVG Motif */}
        <div className="flex items-center gap-1.5 text-[#D4AF37]">
          <svg className="w-5 h-5 animate-spin" style={{ animationDuration: '24s' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#D4AF37" opacity="0.9" />
            <circle cx="12" cy="12" r="3" fill="#800020" />
          </svg>
          <span className="text-[#800020] text-xl font-bold font-serif">௳</span>
          <svg className="w-5 h-5 animate-spin" style={{ animationDuration: '24s', animationDirection: 'reverse' }} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="#D4AF37" opacity="0.9" />
            <circle cx="12" cy="12" r="3" fill="#800020" />
          </svg>
        </div>

        {/* Right flourish line */}
        <div className="flex-1 h-[2px] bg-gradient-to-l from-transparent via-[#D4AF37] to-[#800020]" />
      </div>

      {label && (
        <h2 className="mt-3 text-2xl sm:text-3xl font-serif text-[#800020] font-bold tracking-wide text-center">
          {label}
        </h2>
      )}
      {subLabel && (
        <p className="text-sm sm:text-base text-[#B89025] font-tamil tracking-wider mt-1 text-center font-medium">
          {subLabel}
        </p>
      )}
    </div>
  );
};
