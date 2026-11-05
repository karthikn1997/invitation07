import React from 'react';
import { ChevronDown, Heart } from 'lucide-react';

export const OurFamiliesSection: React.FC = () => {
  return (
    <section className="relative min-h-[100dvh] w-full bg-[#031c12] flex items-center justify-center overflow-hidden select-none">
      
      {/* Mobile container matching exact phone proportions (1:1 with reference) */}
      <div className="relative w-full max-w-[480px] min-h-[100dvh] sm:min-h-[840px] sm:max-h-[940px] sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between p-4 sm:p-6 border-0 sm:border sm:border-[#D4AF37]/30">
        
        {/* 1. LAYER 1: ROYAL PALACE ARCH WITH BRIGHT, NATURAL COUPLE (NO DARK SHROUD, NO OPACITY REDUCTION) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/emerald-families-composite.webp"
            alt="S. Manikandan & A. Dharsana - With the Blessings of Our Families"
            className="w-full h-full object-cover object-center select-none"
          />
          {/* Very subtle edge vignette to enhance border depth, keeping couple 100% bright & clear */}
          <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/25 pointer-events-none" />
        </div>

        {/* 2. LAYER 2: TOP HEADER (IN OPEN SCALLOPED ARCH - PERFECTLY POSITIONED ABOVE COUPLE'S HEADS) */}
        <div className="relative z-10 text-center pt-8 sm:pt-10 px-2">
          <p className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.32em] uppercase text-[#F3E5AB] drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
            With the Blessings of
          </p>
          <h2 className="mt-0.5 text-3xl sm:text-4xl font-editorial font-bold text-white tracking-wide drop-shadow-[0_3px_10px_rgba(0,0,0,1)]">
            Our Families
          </h2>

          {/* Golden Flourish */}
          <div className="flex items-center justify-center gap-2 my-1.5">
            <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
            <span className="text-[#D4AF37] text-xs drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">❖</span>
            <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#D4AF37] to-transparent" />
          </div>

          <p className="text-xs sm:text-[13px] font-editorial italic text-stone-100 tracking-wide drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
            With joyful hearts, we invite you to celebrate our wedding
          </p>
        </div>

        {/* 3. LAYER 3: LOWER-MIDDLE DETAILS (OVER TORSO/CLOTHES, 100% MATCHING REFERENCE REEL) */}
        <div className="relative z-10 mt-auto mb-2 w-full text-center space-y-2 sm:space-y-3 px-3 py-1">
          
          {/* GROOM BLOCK */}
          <div className="space-y-0.5">
            <p className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.28em] uppercase text-[#F3E5AB] drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
              The Groom
            </p>
            <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-white tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,1)]">
              S. Manikandan
            </h3>
            <p className="text-xs font-sans font-bold text-[#F3E5AB] tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
              B.Sc., MBA.,
            </p>
            
            <div className="pt-0.5 space-y-0.5 text-xs font-editorial">
              <p className="text-[11px] uppercase tracking-wider text-stone-200 italic drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                Son of
              </p>
              <p className="font-semibold text-white text-sm sm:text-base drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Mr. G. Arumugam & Mrs. A. Anandhalakshmi
              </p>
              <p className="text-[11px] text-[#F3E5AB] font-tamil font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                (G. ஆறுமுகம் & A. ஆனந்தலெட்சுமி குடும்பத்தினர் • திண்டுக்கல்)
              </p>
            </div>
          </div>

          {/* SCRIPT "— And —" FLOURISH */}
          <div className="flex items-center justify-center gap-3 my-0.5">
            <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-r from-transparent via-[#D4AF37]/90 to-transparent" />
            <span className="text-3xl sm:text-4xl font-script text-[#F3E5AB] drop-shadow-[0_3px_10px_rgba(0,0,0,1)] inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 animate-pulse" />
              <span>And</span>
              <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 animate-pulse" />
            </span>
            <span className="h-[1px] w-12 sm:w-16 bg-gradient-to-l from-transparent via-[#D4AF37]/90 to-transparent" />
          </div>

          {/* BRIDE BLOCK */}
          <div className="space-y-0.5">
            <p className="text-[10px] sm:text-[11px] font-sans font-bold tracking-[0.28em] uppercase text-[#F3E5AB] drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
              The Bride
            </p>
            <h3 className="text-2xl sm:text-3xl font-editorial font-bold text-white tracking-tight drop-shadow-[0_3px_10px_rgba(0,0,0,1)]">
              A. Dharsana
            </h3>
            <p className="text-xs font-sans font-bold text-[#F3E5AB] tracking-widest drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
              B.Tech., (CSBS)
            </p>
            
            <div className="pt-0.5 space-y-0.5 text-xs font-editorial">
              <p className="text-[11px] uppercase tracking-wider text-stone-200 italic drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                Daughter of
              </p>
              <p className="font-semibold text-white text-sm sm:text-base drop-shadow-[0_3px_8px_rgba(0,0,0,1)]">
                Mr. G. Arumugam & Mrs. A. Anandhalakshmi
              </p>
              <p className="text-[11px] text-[#F3E5AB] font-tamil font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                (G. ஆறுமுகம் & A. ஆனந்தலெட்சுமி குடும்பத்தினர் • திண்டுக்கல்)
              </p>
            </div>
          </div>
        </div>

        {/* 4. FOOTER SCROLL INDICATOR */}
        <div className="relative z-10 text-center pb-2">
          <p className="text-[11px] sm:text-xs text-stone-200 font-serif drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
            Wedding Reception • 20.11.2026 • Dindigul
          </p>
          <ChevronDown className="w-4 h-4 text-[#D4AF37] mx-auto animate-bounce mt-0.5 opacity-90" />
        </div>
      </div>
    </section>
  );
};
