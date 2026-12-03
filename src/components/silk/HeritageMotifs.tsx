import { motion } from 'motion/react';

/**
 * Delicate traditional South Indian lotus & temple-arch filigree SVG.
 * Supports GSAP stroke-dashoffset line-drawing via the `.draw-ornament` class.
 */
export function LotusDivider({ className = 'w-44 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 22 H78 M142 22 H212"
        stroke="#B88B4A"
        strokeWidth="0.9"
        strokeLinecap="round"
        className="draw-ornament"
      />
      <circle cx="84" cy="22" r="2" fill="#D4AF63" />
      <circle cx="136" cy="22" r="2" fill="#D4AF63" />
      {/* Center Lotus */}
      <path
        d="M110 7 C115 14, 115 24, 110 31 C105 24, 105 14, 110 7 Z"
        stroke="#B88B4A"
        strokeWidth="1.1"
        fill="rgba(212, 175, 99, 0.14)"
        className="draw-ornament"
      />
      <path
        d="M110 31 C102 27, 94 21, 93 13 C99 15, 106 21, 110 31 Z"
        stroke="#B88B4A"
        strokeWidth="1"
        fill="rgba(184, 107, 119, 0.12)"
        className="draw-ornament"
      />
      <path
        d="M110 31 C118 27, 126 21, 127 13 C121 15, 114 21, 110 31 Z"
        stroke="#B88B4A"
        strokeWidth="1"
        fill="rgba(184, 107, 119, 0.12)"
        className="draw-ornament"
      />
      <path
        d="M102 35 Q110 39 118 35"
        stroke="#D4AF63"
        strokeWidth="1"
        strokeLinecap="round"
        className="draw-ornament"
      />
    </svg>
  );
}

/**
 * Traditional floral jasmine/marigold & rose corner spray for editorial framing.
 */
export function FloralCorner({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 108 C14 66, 36 32, 96 14"
        stroke="#B88B4A"
        strokeWidth="1"
        strokeLinecap="round"
        className="draw-ornament"
      />
      <path
        d="M28 74 C18 64, 18 52, 28 46 C34 56, 34 66, 28 74 Z"
        stroke="#B88B4A"
        strokeWidth="0.9"
        fill="rgba(212, 175, 99, 0.12)"
      />
      <path
        d="M52 46 C44 36, 48 24, 60 22 C62 32, 58 42, 52 46 Z"
        stroke="#B88B4A"
        strokeWidth="0.9"
        fill="rgba(184, 107, 119, 0.14)"
      />
      <circle cx="80" cy="22" r="5" stroke="#D4AF63" strokeWidth="1" fill="rgba(212,175,99,0.2)" />
      <circle cx="96" cy="14" r="3" fill="#D4AF63" />
    </svg>
  );
}

const PETALS = [
  { left: '10%', delay: 0.2, duration: 11, size: 9, color: 'from-[#e9b3bd]/75 to-[#b86b77]/40' },
  { left: '26%', delay: 2.1, duration: 13, size: 7, color: 'from-[#f2db9d]/80 to-[#d4af63]/45' },
  { left: '44%', delay: 0.9, duration: 12, size: 8, color: 'from-[#e9b3bd]/70 to-[#b86b77]/35' },
  { left: '63%', delay: 3.4, duration: 14, size: 10, color: 'from-[#f2db9d]/75 to-[#d4af63]/40' },
  { left: '79%', delay: 1.5, duration: 11.5, size: 7, color: 'from-[#e9b3bd]/75 to-[#b86b77]/35' },
  { left: '91%', delay: 2.8, duration: 12.5, size: 8, color: 'from-[#f2db9d]/75 to-[#d4af63]/45' },
];

export function FloatingPetals({ zIndex = 'z-20' }: { zIndex?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 ${zIndex} overflow-hidden`}
    >
      {PETALS.map((p, idx) => (
        <motion.span
          key={idx}
          style={{ left: p.left, width: p.size, height: p.size * 1.3 }}
          initial={{ y: '-6vh', opacity: 0, rotate: 0 }}
          animate={{
            y: '106vh',
            opacity: [0, 0.72, 0.72, 0],
            rotate: [0, 140, 290],
            x: [0, idx % 2 === 0 ? 22 : -22, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          className={`absolute -top-6 rounded-tl-[80%] rounded-br-[80%] rounded-tr-[20%] rounded-bl-[20%] bg-gradient-to-br ${p.color}`}
        />
      ))}
    </div>
  );
}
