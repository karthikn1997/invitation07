import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Mail, Sparkles, Heart } from 'lucide-react';

interface EnvelopeModalProps {
  isOpen: boolean;
  onOpenInvitation: () => void;
  groomNameTamil: string;
  groomNameEng: string;
  groomDegree: string;
  brideNameTamil: string;
  brideNameEng: string;
  brideDegree: string;
  dateTamil: string;
  dateEng: string;
  venueTamil: string;
  venueEng: string;
}

export const EnvelopeModal: React.FC<EnvelopeModalProps> = ({
  isOpen,
  onOpenInvitation,
  groomNameTamil,
  groomNameEng,
  groomDegree,
  brideNameTamil,
  brideNameEng,
  brideDegree,
  dateTamil,
  dateEng,
  venueTamil,
  venueEng,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  if (!isOpen) return null;

  const handleOpen = () => {
    setIsOpening(true);

    // Fire celebratory flower petals & confetti
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#991B1B', '#F59E0B', '#DC2626', '#FFFBEB'],
    });

    setTimeout(() => {
      onOpenInvitation();
      setIsOpening(false);
    }, 850);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all duration-700">
      {/* Auspicious background glow */}
      <div className="absolute w-[500px] h-[500px] bg-amber-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

      {/* Royal Traditional Wedding Envelope Card */}
      <div
        className={`relative w-full max-w-lg bg-gradient-to-br from-[#800020] via-[#5B0317] to-[#3A010D] p-6 sm:p-10 rounded-3xl border-2 border-[#D4AF37] shadow-[0_25px_60px_rgba(0,0,0,0.7)] text-center text-[#FFFDF7] overflow-hidden transform transition-all duration-700 ${
          isOpening ? 'scale-105 opacity-0 -translate-y-8' : 'scale-100 opacity-100'
        }`}
      >
        {/* Kolam corner flourishes */}
        <div className="absolute top-3 left-3 text-[#D4AF37]/50 text-xs font-serif">❖ உ ❖</div>
        <div className="absolute top-3 right-3 text-[#D4AF37]/50 text-xs font-serif">❖ ௳ ❖</div>
        <div className="absolute bottom-3 left-3 text-[#D4AF37]/50 text-xs font-serif">❖ ௳ ❖</div>
        <div className="absolute bottom-3 right-3 text-[#D4AF37]/50 text-xs font-serif">❖ உ ❖</div>

        {/* Top Auspicious Symbol */}
        <div className="text-amber-300 font-bold text-2xl font-serif">உ</div>
        <p className="text-amber-200/90 text-xs font-tamil tracking-wider">
          ஸ்ரீ விநாயகர் துணை | சுபமஸ்து
        </p>

        {/* Title */}
        <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-100">
          திருமண வரவேற்பு அழைப்பிதழ்
        </h2>
        <p className="text-xs uppercase tracking-[0.25em] text-amber-200/80 font-serif">
          Wedding Reception Invitation
        </p>

        {/* Couple Names from Invitation Card */}
        <div className="my-5 py-4 px-3 bg-black/25 rounded-2xl border border-amber-400/30">
          <p className="text-xl sm:text-2xl font-serif text-yellow-300 font-bold">
            {groomNameTamil} <span className="text-xs sm:text-sm text-amber-200 font-sans font-normal">{groomDegree}</span>
          </p>
          <p className="text-xs text-amber-300/80 font-serif italic">
            ({groomNameEng})
          </p>

          <div className="flex items-center justify-center gap-3 my-2">
            <span className="h-[1px] w-12 bg-amber-400/50" />
            <span className="text-amber-300 font-serif font-bold italic text-sm">Weds</span>
            <span className="h-[1px] w-12 bg-amber-400/50" />
          </div>

          <p className="text-xl sm:text-2xl font-serif text-yellow-300 font-bold">
            {brideNameTamil} <span className="text-xs sm:text-sm text-amber-200 font-sans font-normal">{brideDegree}</span>
          </p>
          <p className="text-xs text-amber-300/80 font-serif italic">
            ({brideNameEng})
          </p>
        </div>

        {/* Date & Venue highlights */}
        <div className="text-xs sm:text-sm font-tamil text-amber-100/90 space-y-1 my-3">
          <p className="font-semibold text-yellow-200">
            🗓️ {dateTamil} • மாலை 6.00 மணிமுதல்
          </p>
          <p className="text-xs text-amber-200/70 font-sans">
            {dateEng} • 6.00 pm Onwards
          </p>
          <p className="text-xs text-amber-300 pt-1">
            📍 {venueTamil}
          </p>
        </div>

        {/* Open Button */}
        <div className="mt-6 flex flex-col items-center">
          <button
            onClick={handleOpen}
            className="group relative cursor-pointer flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-[#4A0404] font-bold rounded-full shadow-[0_4px_25px_rgba(212,175,55,0.6)] hover:shadow-[0_6px_35px_rgba(212,175,55,0.9)] hover:scale-105 active:scale-95 transition-all duration-300 font-serif"
          >
            <Sparkles className="w-5 h-5 text-[#800020] animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-base sm:text-lg">அழைப்பிதழை திறக்கவும்</span>
            <Mail className="w-5 h-5 text-[#800020] group-hover:translate-x-1 transition-transform" />
          </button>
          
          <p className="text-xs text-amber-200/70 mt-2.5 font-tamil">
            (Open Invitation with Traditional Music)
          </p>
        </div>
      </div>
    </div>
  );
};
