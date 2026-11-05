import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface MandapamHeroProps {
  groomName: string;
  groomDegree: string;
  brideName: string;
  brideDegree: string;
  targetDate: string;
  onScrollToDetails?: () => void;
}

export const MandapamHero: React.FC<MandapamHeroProps> = ({
  groomName,
  groomDegree,
  brideName,
  brideDegree,
}) => {
  const [isZooming, setIsZooming] = useState(false);
  const [showNames, setShowNames] = useState(false);

  useEffect(() => {
    // 1. PHASE 1: As soon as door opens, ONLY BACKGROUND zooms in slowly!
    const zoomTimer = setTimeout(() => {
      setIsZooming(true);
    }, 100);

    // 2. PHASE 2: ONLY AFTER background zooms in for 2.4s, COUPLE NAMES start animating!
    const namesTimer = setTimeout(() => {
      setShowNames(true);
    }, 2400);

    return () => {
      clearTimeout(zoomTimer);
      clearTimeout(namesTimer);
    };
  }, []);

  // Letter by letter reveal animation
  const renderAnimatedLetters = (text: string, baseDelay: number) => {
    return text.split('').map((char, index) => (
      <span
        key={index}
        className={showNames ? 'animate-letter' : 'opacity-0'}
        style={{
          animationDelay: `${baseDelay + index * 0.07}s`,
          whiteSpace: char === ' ' ? 'pre' : 'normal',
        }}
      >
        {char}
      </span>
    ));
  };

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col items-center justify-start pt-[12vh] sm:pt-[15vh] overflow-hidden select-none px-3 sm:px-6 pb-8">
      
      {/* 1. ROYAL TEMPLE MANDAPAM BACKGROUND - 100% FULL ORIGINAL IMAGE SHOWN COMPLETELY WITHOUT CROPPING */}
      <div className="absolute inset-0 z-0 overflow-hidden flex items-center justify-center bg-[#1A0307]">
        {/* Soft atmospheric ambient backdrop for large screens */}
        <img
          src="/wedding-mandapam-bg.jpg"
          alt=""
          className="hidden md:block absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 pointer-events-none"
        />

        {/* MANDAPAM IMAGE - SMOOTHLY ZOOMS IN TO THE EXACT SPECIFIED FRAMING */}
        <img
          src="/wedding-mandapam-bg.jpg"
          alt="Royal Wedding Mandapam"
          className={`relative z-10 w-full h-full md:max-w-[480px] select-none pointer-events-none will-change-transform ${
            isZooming ? 'animate-mandapam-zoom' : 'scale-100'
          }`}
          style={{ objectFit: 'fill' }}
        />

        {/* 2. SUBTLE SKY CONTRAST LAYER TO MAKE NAMES POP CRISPLY */}
        <div
          className={`absolute inset-0 z-20 pointer-events-none transition-opacity duration-1000 ${
            showNames ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Gentle soft gradient in sky only - mandapam, pillars & floor remain 100% untouched & vivid */}
          <div className="absolute top-0 left-0 right-0 h-[46%] bg-gradient-to-b from-black/20 via-black/10 to-transparent" />
        </div>
      </div>

      {/* 3. CENTER HERO: COUPLE NAMES IN SLOW MOTION (RESTING PERFECTLY IN THE OPEN SKY) */}
      <div
        className={`relative z-20 w-full max-w-lg text-center transition-all duration-1000 ${
          showNames ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        {/* GROOM NAME: LETTER-BY-LETTER ANIMATION */}
        <div className="mb-2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-editorial font-bold tracking-tight text-[#2D060D] drop-shadow-[0_2px_14px_rgba(255,255,255,1)] drop-shadow-[0_1px_4px_rgba(255,245,220,1)] min-h-[1.2em]">
            {showNames && renderAnimatedLetters(groomName, 0.2)}
          </h1>
          <div
            className={`transition-all duration-1000 ease-out delay-[1100ms] ${
              showNames ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="text-xs sm:text-sm font-sans font-extrabold text-[#5C101F] tracking-widest mt-1 drop-shadow-[0_1px_6px_rgba(255,255,255,1)]">
              {groomDegree}
            </p>
            <p className="text-xs font-tamil text-[#3D0610] font-bold drop-shadow-[0_1px_6px_rgba(255,255,255,1)]">
              (செல்வன். S. மணிகண்டன்)
            </p>
          </div>
        </div>

        {/* WEDS SCRIPT */}
        <div
          className={`my-1.5 sm:my-2.5 flex items-center justify-center gap-2.5 transition-all duration-1000 ease-out delay-[1300ms] ${
            showNames ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        >
          <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent via-[#8B263E] to-transparent" />
          <span className="text-2xl sm:text-4xl font-script text-[#5C101F] drop-shadow-[0_2px_10px_rgba(255,255,255,1)] inline-flex items-center gap-2 font-bold">
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600 fill-red-600 animate-pulse" />
            <span>Weds</span>
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-600 fill-red-600 animate-pulse" />
          </span>
          <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent via-[#8B263E] to-transparent" />
        </div>

        {/* BRIDE NAME: LETTER-BY-LETTER ANIMATION */}
        <div className="mt-1.5">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-editorial font-bold tracking-tight text-[#2D060D] drop-shadow-[0_2px_14px_rgba(255,255,255,1)] drop-shadow-[0_1px_4px_rgba(255,245,220,1)] min-h-[1.2em]">
            {showNames && renderAnimatedLetters(brideName, 1.5)}
          </h2>
          <div
            className={`transition-all duration-1000 ease-out delay-[2400ms] ${
              showNames ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <p className="text-xs sm:text-sm font-sans font-extrabold text-[#5C101F] tracking-widest mt-1 drop-shadow-[0_1px_6px_rgba(255,255,255,1)]">
              {brideDegree}
            </p>
            <p className="text-xs font-tamil text-[#3D0610] font-bold drop-shadow-[0_1px_6px_rgba(255,255,255,1)]">
              (செல்வி. A. தர்ஷனா)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
