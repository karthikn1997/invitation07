import React, { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  animationDuration: number;
  delay: number;
  size: number;
  type: 'rose' | 'jasmine' | 'gold';
  rotation: number;
}

export const PetalShower: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [isActive, setIsActive] = useState<boolean>(true);

  useEffect(() => {
    if (!isActive) return;

    // Generate falling petals
    const newPetals: Petal[] = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      left: Math.random() * 98,
      animationDuration: 8 + Math.random() * 8, // 8-16s
      delay: Math.random() * 10,
      size: 14 + Math.random() * 16,
      type: i % 3 === 0 ? 'rose' : i % 3 === 1 ? 'jasmine' : 'gold',
      rotation: Math.random() * 360,
    }));

    setPetals(newPetals);
  }, [isActive]);

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsActive(!isActive)}
        title={isActive ? "மலர் தூவலை நிறுத்த / Pause flower shower" : "மலர் தூவலை தொடங்க / Start flower shower"}
        className="fixed bottom-5 right-5 z-40 bg-[#800020]/90 backdrop-blur-md text-[#FEF08A] hover:text-white border border-[#D4AF37] px-3.5 py-2 rounded-full shadow-xl flex items-center gap-2 text-xs font-serif transition-all hover:scale-105 active:scale-95"
      >
        <span>🌸</span>
        <span className="hidden sm:inline">{isActive ? "மலர் தூவல் (ON)" : "மலர் தூவல் (OFF)"}</span>
      </button>

      {/* Falling Petals Layer */}
      {isActive && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
          {petals.map((petal) => (
            <div
              key={petal.id}
              className="absolute -top-10"
              style={{
                left: `${petal.left}%`,
                animation: `fall ${petal.animationDuration}s linear infinite`,
                animationDelay: `${petal.delay}s`,
              }}
            >
              {petal.type === 'rose' ? (
                // Crimson Rose Petal
                <svg
                  width={petal.size}
                  height={petal.size * 1.2}
                  viewBox="0 0 24 30"
                  className="animate-spin opacity-80"
                  style={{
                    animationDuration: `${petal.animationDuration * 0.8}s`,
                    transform: `rotate(${petal.rotation}deg)`,
                  }}
                >
                  <path
                    d="M12 2 C16 4, 22 10, 20 20 C18 26, 12 28, 12 28 C12 28, 6 26, 4 20 C2 10, 8 4, 12 2 Z"
                    fill="url(#roseGrad)"
                  />
                  <defs>
                    <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E11D48" />
                      <stop offset="50%" stopColor="#BE123C" />
                      <stop offset="100%" stopColor="#881337" />
                    </linearGradient>
                  </defs>
                </svg>
              ) : petal.type === 'jasmine' ? (
                // White/Cream Jasmine (Malli) Petal
                <svg
                  width={petal.size * 0.8}
                  height={petal.size}
                  viewBox="0 0 20 25"
                  className="animate-bounce opacity-85"
                  style={{
                    animationDuration: `${petal.animationDuration * 0.5}s`,
                    transform: `rotate(${petal.rotation}deg)`,
                  }}
                >
                  <path
                    d="M10 2 C14 5, 18 12, 16 19 C14 23, 10 24, 10 24 C10 24, 6 23, 4 19 C2 12, 6 5, 10 2 Z"
                    fill="#FFFBEB"
                    stroke="#FDE68A"
                    strokeWidth="0.5"
                  />
                </svg>
              ) : (
                // Golden Sparkle
                <div
                  className="rounded-full bg-gradient-to-tr from-amber-300 to-yellow-100 shadow-[0_0_8px_rgba(234,179,8,0.7)] animate-pulse"
                  style={{
                    width: `${petal.size * 0.4}px`,
                    height: `${petal.size * 0.4}px`,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px) translateX(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.9;
          }
          90% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(105vh) translateX(60px) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
};
