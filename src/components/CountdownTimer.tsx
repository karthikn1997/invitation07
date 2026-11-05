import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: string; // ISO string or parsable date
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { label: 'நாட்கள்', subLabel: 'Days', value: timeLeft.days },
    { label: 'மணி', subLabel: 'Hours', value: timeLeft.hours },
    { label: 'நிமிடம்', subLabel: 'Minutes', value: timeLeft.minutes },
    { label: 'வினாடி', subLabel: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto my-10 px-4">
      <div className="bg-gradient-to-r from-[#800020] via-[#5C0317] to-[#800020] border-2 border-[#D4AF37] rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(128,0,32,0.3)] text-center text-[#FFFDF7] relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex items-center justify-center gap-2 mb-4 text-[#D4AF37]">
          <Clock className="w-5 h-5 animate-pulse" />
          <span className="text-sm uppercase tracking-widest font-serif font-bold">சுப முகூர்த்த நேரம் வரை</span>
          <span className="text-xs text-amber-200/80 font-tamil">/ Wedding Countdown</span>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 mt-2">
          {timeUnits.map((item, idx) => (
            <div
              key={idx}
              className="bg-black/30 backdrop-blur-sm border border-[#D4AF37]/40 rounded-xl p-2.5 sm:p-4 flex flex-col items-center justify-center shadow-inner hover:border-[#D4AF37] transition-all"
            >
              <span className="text-2xl sm:text-4xl md:text-5xl font-bold font-serif text-yellow-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-xs sm:text-sm font-tamil text-amber-100 mt-1 font-semibold">
                {item.label}
              </span>
              <span className="text-[10px] text-amber-300/70 uppercase tracking-wider hidden sm:inline">
                {item.subLabel}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs sm:text-sm text-amber-200/90 font-tamil mt-4 tracking-wide">
          இறைவனின் ஆசியோடும் பெரியோர்களின் நல்லாசியோடும் நன்முறையில் நடைபெறும் நன்னாள்!
        </p>
      </div>
    </div>
  );
};
