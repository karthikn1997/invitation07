import { motion, useReducedMotion } from 'motion/react';

/**
 * Rotating antique-gold mandala halo used behind couple & family portraits.
 */
export function RotatingMandalaHalo({
  className = 'w-72 h-72',
  duration = 48,
}: {
  className?: string;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      animate={prefersReduced ? undefined : { rotate: 360 }}
      transition={prefersReduced ? undefined : { duration, repeat: Infinity, ease: 'linear' }}
      className={className}
    >
      <circle cx="120" cy="120" r="110" stroke="#D4AF63" strokeWidth="0.7" strokeDasharray="4 6" />
      <circle cx="120" cy="120" r="96" stroke="#B88B4A" strokeWidth="0.6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 120 + Math.cos(angle) * 96;
        const y1 = 120 + Math.sin(angle) * 96;
        const x2 = 120 + Math.cos(angle) * 116;
        const y2 = 120 + Math.sin(angle) * 116;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF63" strokeWidth="0.8" />
            <circle cx={x2} cy={y2} r="2" fill="#F2DB9D" />
          </g>
        );
      })}
      <circle cx="120" cy="120" r="78" stroke="#D4AF63" strokeWidth="0.5" strokeDasharray="2 8" />
    </motion.svg>
  );
}

/**
 * Blooming lotus & jasmine botanical cluster that unfolds on scroll.
 */
export function BloomingLotusCluster({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      initial={{ scale: 0.72, opacity: 0.35, rotate: -8 }}
      whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {/* Center petal */}
      <path
        d="M60 18 C70 34, 70 56, 60 72 C50 56, 50 34, 60 18 Z"
        stroke="#B88B4A"
        strokeWidth="1.2"
        fill="rgba(212, 175, 99, 0.2)"
        className="draw-ornament"
      />
      {/* Left & right petals */}
      <path
        d="M60 72 C42 64, 28 48, 28 32 C42 36, 52 50, 60 72 Z"
        stroke="#B88B4A"
        strokeWidth="1.1"
        fill="rgba(184, 107, 119, 0.16)"
        className="draw-ornament"
      />
      <path
        d="M60 72 C78 64, 92 48, 92 32 C78 36, 68 50, 60 72 Z"
        stroke="#B88B4A"
        strokeWidth="1.1"
        fill="rgba(184, 107, 119, 0.16)"
        className="draw-ornament"
      />
      {/* Outer leaves */}
      <path
        d="M60 74 C38 78, 20 72, 14 58 C28 56, 46 62, 60 74 Z"
        stroke="#8B6538"
        strokeWidth="1"
        fill="rgba(212, 175, 99, 0.12)"
        className="draw-ornament"
      />
      <path
        d="M60 74 C82 78, 100 72, 106 58 C92 56, 74 62, 60 74 Z"
        stroke="#8B6538"
        strokeWidth="1"
        fill="rgba(212, 175, 99, 0.12)"
        className="draw-ornament"
      />
      <path
        d="M42 86 Q60 94 78 86"
        stroke="#D4AF63"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="draw-ornament"
      />
      <circle cx="60" cy="48" r="3" fill="#F2DB9D" />
    </motion.svg>
  );
}

/**
 * Growing temple vine border that draws along section edges.
 */
export function GrowingVineBorder({ className = 'w-full h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M0 20 Q75 6 150 20 T300 20 T450 20 T600 20"
        stroke="#D4AF63"
        strokeWidth="1"
        className="draw-ornament"
      />
      <path
        d="M0 20 Q75 34 150 20 T300 20 T450 20 T600 20"
        stroke="#B88B4A"
        strokeWidth="0.7"
        strokeDasharray="3 5"
        className="draw-ornament"
      />
      {[75, 225, 375, 525].map((cx) => (
        <circle key={cx} cx={cx} cy="20" r="2.5" fill="#F2DB9D" />
      ))}
    </svg>
  );
}
