import React from 'react';

export const Thoranam: React.FC = () => {
  return (
    <div className="w-full overflow-hidden select-none pointer-events-none relative z-30">
      {/* Mango Leaf & Marigold Flower Thoranam Rope */}
      <div className="w-full h-1.5 bg-gradient-to-r from-amber-700 via-yellow-600 to-amber-700 shadow-sm" />
      
      <div className="flex justify-between items-start -mt-0.5 px-1 sm:px-4">
        {Array.from({ length: 14 }).map((_, index) => (
          <div key={index} className="flex flex-col items-center origin-top animate-float" style={{ animationDelay: `${(index % 4) * 0.5}s` }}>
            {/* Hanging thread */}
            <div className="w-0.5 h-2 bg-amber-600/70" />
            
            {/* Marigold flower (yellow/orange pompom) */}
            <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 shadow-md flex items-center justify-center transform hover:scale-110 transition-transform">
              <div className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-yellow-200/90 border border-amber-600" />
            </div>

            {/* Mango Leaf (Maavilai) */}
            <svg 
              className="w-4 h-8 sm:w-6 sm:h-12 text-emerald-800 drop-shadow-md -mt-1" 
              viewBox="0 0 24 50" 
              fill="currentColor"
            >
              <path d="M12 0 C16 10, 22 25, 12 50 C2 25, 8 10, 12 0 Z" fill="url(#mangoLeafGrad)" />
              <path d="M12 0 L12 48" stroke="#14532D" strokeWidth="1" strokeLinecap="round" />
              <defs>
                <linearGradient id="mangoLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#166534" />
                  <stop offset="60%" stopColor="#15803D" />
                  <stop offset="100%" stopColor="#14532D" />
                </linearGradient>
              </defs>
            </svg>

            {/* Small golden bell */}
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-gradient-to-b from-yellow-300 to-amber-600 rounded-b-full shadow -mt-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
};
