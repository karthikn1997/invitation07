import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CoupleSection: React.FC = () => {
  const [isCardOpen, setIsCardOpen] = useState(false);

  const handleToggleCard = () => {
    if (!isCardOpen) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#800020', '#10B981', '#FFFDF7', '#F59E0B'],
      });
    }
    setIsCardOpen(!isCardOpen);
  };

  return (
    <section className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-between p-6 sm:p-10 select-none">
      
      {/* 100% FULL-SCREEN REAL COUPLE PHOTO BACKGROUND - ZERO MARGINS, ZERO BORDER GAPS */}
      <div className="absolute inset-0 z-0">
        <img
          src="/couple-photo.jpg"
          alt="S. Manikandan & A. Dharsana"
          className="w-full h-full object-cover object-[center_35%]"
        />
        {/* Cinematic lighting gradients matching reference image */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/25 to-black/85" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/70" />
      </div>

      {/* TOP HEADER: WITH GRATEFUL HEARTS (MATCHING EXACT REFERENCE) */}
      <div className="relative z-10 text-center pt-8 sm:pt-12">
        <p className="text-[10px] sm:text-xs font-sans font-bold tracking-[0.3em] uppercase text-amber-200/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          A Moment Made Complete By You
        </p>
        <h2 className="mt-1 text-3xl sm:text-5xl font-editorial font-bold text-white tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]">
          With Grateful Hearts
        </h2>
      </div>

      {/* CENTER / LOWER-MIDDLE: INTERACTIVE CARD (FLIPS IN PLACE TO SHOW TAMIL MESSAGE - 1:1 WITH REFERENCE) */}
      <div className="relative z-10 my-auto py-4 flex flex-col items-center justify-center w-full">
        <div
          onClick={handleToggleCard}
          className="group cursor-pointer bg-[#FFFDF7]/95 hover:bg-[#FFFDF7] backdrop-blur-md rounded-2xl sm:rounded-3xl shadow-[0_15px_40px_rgba(0,0,0,0.7)] border-2 border-[#D4AF37]/50 hover:border-[#D4AF37] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-[88%] max-w-[340px] sm:max-w-[360px] p-6 sm:p-7 text-center animate-float min-h-[170px] flex flex-col items-center justify-center"
        >
          {!isCardOpen ? (
            /* FRONT OF CARD: ELEGANT SCRIPT "OPEN" */
            <div className="py-2 flex flex-col items-center justify-center">
              <p className="text-6xl sm:text-7xl font-script text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors leading-tight select-none">
                Open
              </p>
            </div>
          ) : (
            /* REVEALED TAMIL MESSAGE DIRECT FROM PHYSICAL INVITATION CARD */
            <div className="py-1 w-full text-center animate-fade-in">
              {/* Auspicious Pillayar Suzhi */}
              <div className="text-base font-serif text-[#800020] font-bold">
                உ
              </div>

              <h4 className="text-sm sm:text-base font-serif font-bold text-[#800020] tracking-wide mt-0.5">
                திருமண வரவேற்பு அழைப்பிதழ்
              </h4>

              <p className="text-xs font-tamil font-bold text-amber-900 mt-1">
                அன்புடையீர்!
              </p>
              
              <p className="text-xs sm:text-[13px] font-tamil text-stone-800 leading-relaxed my-2 font-medium px-1">
                இவர்களது திருமண வரவேற்பு விழாவில் தாங்கள் தங்கள் சுற்றமும் - நட்பும் சூழ வருகை தந்து மணமக்களை வாழ்த்தியருள அன்புடன் அழைக்கின்றோம்.
              </p>

              {/* Exact Date, Time & Venue from physical invitation card */}
              <div className="bg-amber-50/90 rounded-xl p-2 border border-amber-200/90 my-2 text-xs font-tamil text-stone-800 space-y-0.5">
                <p className="font-bold text-[#800020]">
                  🗓️ 20.11.2026 வெள்ளிக்கிழமை • மாலை 6.00 மணிமுதல்
                </p>
                <p className="text-[11px] text-stone-600">
                  📍 தரகுமண்டி குமாஸ்தாக்கள் திருமண மண்டபம், நந்தவனரோடு, திண்டுக்கல்
                </p>
              </div>

              {/* Family Compliments from card */}
              <div className="pt-2 border-t border-amber-300/70 text-xs font-tamil">
                <p className="text-[#800020] font-bold text-[11px]">
                  அவ்வண்ணமே கோரும்:
                </p>
                <p className="font-semibold text-stone-900 text-xs">
                  M. சரவணன் & S. மோகனா, G. ஆறுமுகம் & A. ஆனந்தலெட்சுமி குடும்பத்தினர்
                </p>
                <p className="text-[11px] text-stone-600 mt-0.5">
                  📞 63820 79644 / 90802 77957
                </p>
              </div>

              <span className="text-[10px] text-stone-400 mt-2 block font-tamil">
                (மூட மீண்டும் தொடவும்)
              </span>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SUBTLE INDICATION TO SCROLL */}
      <div className="relative z-10 text-center pb-6 sm:pb-8">
        <p className="text-[11px] sm:text-xs text-amber-100/90 font-tamil drop-shadow">
          S. Manikandan & A. Dharsana • 20.11.2026
        </p>
        <ChevronDown className="w-4 h-4 text-amber-300 mx-auto animate-bounce mt-1 opacity-80" />
      </div>
    </section>
  );
};
