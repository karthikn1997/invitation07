import React, { useState } from 'react';
import confetti from 'canvas-confetti';

interface RoyalDoorOpeningProps {
  isOpen: boolean;
  onOpen: () => void;
}

export const RoyalDoorOpening: React.FC<RoyalDoorOpeningProps> = ({
  isOpen,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleDoorClick = () => {
    if (isOpening || isDismissed) return;
    setIsOpening(true);

    // Call onOpen immediately so next page (MandapamHero) starts its slow-motion reveal right as doors swing open!
    onOpen();

    // Celebratory flower petals & confetti shower
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#D4AF37', '#F59E0B', '#FFFBEB', '#10B981', '#EC4899', '#DB2777'],
    });

    // Complete dismissal after walk-through forward zoom finishes smoothly
    setTimeout(() => {
      setIsDismissed(true);
      setIsOpening(false);
    }, 1900);
  };

  // Reset if reopened
  if (isDismissed && isOpen) {
    setIsDismissed(false);
    setIsOpening(false);
  }

  if (isDismissed && !isOpen) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 w-full h-full overflow-hidden transition-all duration-700 ${
        isOpening ? 'bg-transparent pointer-events-none' : 'bg-black/90'
      } ${isDismissed ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{ perspective: '1400px' }}
    >
      {/* 100% FULL-SCREEN EDGE-TO-EDGE DOOR CONTAINER WITH WALK-THROUGH FORWARD ZOOM */}
      <div
        className={`absolute inset-0 w-full h-full overflow-hidden will-change-transform ${
          isOpening ? 'door-walkthrough pointer-events-none' : 'animate-door-entrance'
        }`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* LEFT DOOR HALF - SWINGS OUT TO THE LEFT */}
        <div
          onClick={handleDoorClick}
          className={`door-panel-left absolute top-0 left-0 w-1/2 h-full overflow-hidden cursor-pointer z-20 ${
            isOpening ? 'door-open' : ''
          }`}
          title="Open Invitation"
        >
          <img
            src="/royal-door-left.jpg"
            alt="Royal Traditional Left Door"
            className="w-full h-full object-cover object-right select-none pointer-events-none"
            style={{ filter: 'brightness(0.92) contrast(1.02)' }}
          />
          {/* Subtle 3D depth shadow */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10 pointer-events-none" />
        </div>

        {/* RIGHT DOOR HALF - SWINGS OUT TO THE RIGHT */}
        <div
          onClick={handleDoorClick}
          className={`door-panel-right absolute top-0 right-0 w-1/2 h-full overflow-hidden cursor-pointer z-20 ${
            isOpening ? 'door-open' : ''
          }`}
          title="Open Invitation"
        >
          <img
            src="/royal-door-right.jpg"
            alt="Royal Traditional Right Door"
            className="w-full h-full object-cover object-left select-none pointer-events-none"
            style={{ filter: 'brightness(0.92) contrast(1.02)' }}
          />
          {/* Subtle 3D depth shadow */}
          <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-black/10 pointer-events-none" />
        </div>

        {/* ELEGANT BUTTON AT THE BOTTOM: ONLY "Open Invitation" */}
        <div
          className={`absolute bottom-7 sm:bottom-10 left-1/2 -translate-x-1/2 z-40 w-[82%] max-w-[250px] transition-all duration-300 ${
            isOpening ? 'opacity-0 scale-75 translate-y-6 pointer-events-none' : 'opacity-100 scale-100 pointer-events-auto'
          }`}
        >
          <button
            onClick={handleDoorClick}
            className="w-full cursor-pointer py-3 px-6 rounded-full bg-gradient-to-r from-[#9E782F] via-[#BD9644] to-[#9E782F] text-[#220409] font-serif font-bold text-sm tracking-wider shadow-[0_4px_18px_rgba(0,0,0,0.5)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center border border-[#ECD597]/90 uppercase"
          >
            <span>Open Invitation</span>
          </button>
        </div>
      </div>
    </div>
  );
};
