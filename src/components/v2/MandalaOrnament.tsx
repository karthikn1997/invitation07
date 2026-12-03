import { motion } from 'motion/react';

export function MandalaOrnament({
  className = 'h-64 w-64',
  reverse = false,
}: {
  className?: string;
  reverse?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`${reverse ? 'spin-slow-reverse' : 'spin-slow'} ${className}`}
      fill="none"
    >
      <circle cx="100" cy="100" r="94" stroke="url(#goldRing)" strokeWidth="0.8" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="78" stroke="url(#goldRing)" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="56" stroke="url(#goldRing)" strokeWidth="0.7" strokeDasharray="2 3" />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30} 100 100)`}>
          <path
            d="M100 10 C106 28, 106 40, 100 52 C94 40, 94 28, 100 10 Z"
            stroke="url(#goldRing)"
            strokeWidth="0.7"
            fill="rgba(243, 213, 141, 0.05)"
          />
          <circle cx="100" cy="64" r="1.8" fill="#f3d58d" opacity="0.75" />
        </g>
      ))}
      <defs>
        <linearGradient id="goldRing" x1="0" y1="0" x2="200" y2="200">
          <stop offset="0%" stopColor="#f3d58d" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#d4a24c" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff1c2" stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const SPARKLES = [
  { left: '8%', delay: 0, duration: 9, size: 6 },
  { left: '22%', delay: 1.8, duration: 11, size: 8 },
  { left: '38%', delay: 3.2, duration: 10, size: 5 },
  { left: '54%', delay: 0.9, duration: 12, size: 7 },
  { left: '72%', delay: 2.5, duration: 9.5, size: 6 },
  { left: '88%', delay: 1.1, duration: 10.5, size: 8 },
];

export function AmbientPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {SPARKLES.map((item, idx) => (
        <motion.span
          key={idx}
          style={{ left: item.left, width: item.size, height: item.size }}
          initial={{ y: '-8vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '108vh',
            opacity: [0, 0.65, 0.65, 0],
            rotate: [0, 180, 360],
            x: [0, idx % 2 === 0 ? 18 : -18, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'linear',
          }}
          className="absolute -top-4 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#fff1c2]/80 to-[#d4a24c]/40 shadow-[0_0_8px_rgba(243,213,141,0.5)]"
        />
      ))}
    </div>
  );
}
