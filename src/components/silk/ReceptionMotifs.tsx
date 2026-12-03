import { motion, useReducedMotion } from 'motion/react';

/**
 * Delicate South Indian jasmine, lotus & marigold corner spray
 * with `.draw-ornament` paths for GSAP ScrollTrigger stroke-draw animation.
 */
export function ReceptionFloralSpray({ className = 'w-40 h-40' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 180" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 164 C24 110, 56 64, 152 24"
        stroke="#B88B4A"
        strokeWidth="1.1"
        strokeLinecap="round"
        className="draw-ornament"
      />
      <path
        d="M42 126 C64 114, 88 94, 118 68"
        stroke="#D4AF63"
        strokeWidth="0.8"
        strokeDasharray="3 4"
        className="draw-ornament"
      />
      {/* Jasmine buds & petals */}
      <path
        d="M48 112 C32 98, 34 78, 50 70 C58 84, 58 100, 48 112 Z"
        stroke="#B88B4A"
        strokeWidth="1"
        fill="rgba(212, 175, 99, 0.14)"
        className="draw-ornament"
      />
      <path
        d="M84 76 C70 62, 74 44, 92 40 C96 54, 92 68, 84 76 Z"
        stroke="#B88B4A"
        strokeWidth="1"
        fill="rgba(184, 107, 119, 0.14)"
        className="draw-ornament"
      />
      <path
        d="M122 46 C114 34, 122 20, 136 20 C136 32, 130 42, 122 46 Z"
        stroke="#D4AF63"
        strokeWidth="1"
        fill="rgba(212, 175, 99, 0.18)"
        className="draw-ornament"
      />
      {/* Marigold rosette */}
      <circle cx="148" cy="26" r="7" stroke="#D4AF63" strokeWidth="1" fill="rgba(212, 175, 99, 0.2)" />
      <circle cx="148" cy="26" r="2.5" fill="#B88B4A" />
      <circle cx="66" cy="96" r="2.2" fill="#D4AF63" />
      <circle cx="104" cy="58" r="2" fill="#D4AF63" />
    </svg>
  );
}

/**
 * Fine antique-gold architectural hairline separator with central lotus medallion.
 */
export function EditorialGoldSeparator({ className = 'w-full h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 40" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 20 H172 M248 20 H416"
        stroke="#B88B4A"
        strokeWidth="0.9"
        strokeLinecap="round"
        className="draw-ornament"
      />
      <circle cx="180" cy="20" r="2" fill="#D4AF63" />
      <circle cx="240" cy="20" r="2" fill="#D4AF63" />
      <path
        d="M210 6 C216 13, 216 23, 210 30 C204 23, 204 13, 210 6 Z"
        stroke="#B88B4A"
        strokeWidth="1.1"
        fill="rgba(212, 175, 99, 0.18)"
        className="draw-ornament"
      />
      <path
        d="M210 30 C201 26, 193 20, 192 12 C199 14, 206 20, 210 30 Z"
        stroke="#B88B4A"
        strokeWidth="0.95"
        fill="rgba(184, 107, 119, 0.14)"
        className="draw-ornament"
      />
      <path
        d="M210 30 C219 26, 227 20, 228 12 C221 14, 214 20, 210 30 Z"
        stroke="#B88B4A"
        strokeWidth="0.95"
        fill="rgba(184, 107, 119, 0.14)"
        className="draw-ornament"
      />
      <path
        d="M198 34 Q210 38 222 34"
        stroke="#D4AF63"
        strokeWidth="0.9"
        strokeLinecap="round"
        className="draw-ornament"
      />
    </svg>
  );
}

/**
 * Event 1 Illustration: Traditional Nadaswaram with Flared Brass Bell & Jasmine Garland.
 */
export function NadaswaramMotif({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      {/* Nadaswaram conical body & flared brass bell */}
      <path
        d="M15 62 L18 65 L52 33 C57 29, 64 27, 69 27 C64 22, 60 18, 55 13 C55 18, 53 25, 49 30 L15 62 Z"
        stroke="#D4AF63"
        strokeWidth="1.25"
        strokeLinejoin="round"
        fill="rgba(212, 175, 99, 0.16)"
        className="draw-ornament"
      />
      {/* Brass bell rim */}
      <ellipse
        cx="62"
        cy="20"
        rx="3.2"
        ry="9.5"
        transform="rotate(-45 62 20)"
        stroke="#F2DB9D"
        strokeWidth="1.1"
        fill="rgba(242, 219, 157, 0.18)"
      />
      {/* Reed mouthpiece */}
      <path d="M11 67 L16 63" stroke="#F2DB9D" strokeWidth="1.5" strokeLinecap="round" />
      {/* Finger holes */}
      <circle cx="29" cy="51" r="1.2" fill="#F2DB9D" />
      <circle cx="34" cy="46" r="1.2" fill="#F2DB9D" />
      <circle cx="39" cy="41" r="1.2" fill="#F2DB9D" />
      <circle cx="44" cy="36" r="1.2" fill="#F2DB9D" />
      {/* Sound resonance waves */}
      <path d="M62 8 Q70 7 73 14" stroke="#F2DB9D" strokeWidth="0.95" strokeLinecap="round" opacity="0.85" />
      <path d="M67 27 Q75 23 75 15" stroke="#D4AF63" strokeWidth="0.95" strokeLinecap="round" opacity="0.7" />
      {/* Jasmine garland draped across */}
      <path d="M16 32 Q31 46 47 32" stroke="#B88B4A" strokeWidth="0.9" strokeDasharray="2 2.5" />
      <circle cx="22" cy="37" r="2.2" fill="#F2DB9D" stroke="#B88B4A" strokeWidth="0.7" />
      <circle cx="31" cy="40" r="2.5" fill="#FAF5EA" stroke="#B88B4A" strokeWidth="0.7" />
      <circle cx="40" cy="37" r="2.2" fill="#F2DB9D" stroke="#B88B4A" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Event 2 Illustration: Traditional Brass Kuthu Vilakku (Ceremonial Lamp).
 */
export function VilakkuMotif({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      {/* Flame */}
      <path
        d="M40 8 C44 14, 44 21, 40 25 C36 21, 36 14, 40 8 Z"
        stroke="#F2DB9D"
        strokeWidth="1.1"
        fill="rgba(242, 219, 157, 0.45)"
        className="draw-ornament"
      />
      {/* Top finial & oil bowl */}
      <path
        d="M24 30 H56 C52 37, 46 39, 40 39 C34 39, 28 37, 24 30 Z"
        stroke="#D4AF63"
        strokeWidth="1.2"
        fill="rgba(212, 175, 99, 0.16)"
        className="draw-ornament"
      />
      {/* Stem & base */}
      <path
        d="M40 39 V62 M34 48 H46 M26 66 C30 61, 50 61, 54 66 H26 Z"
        stroke="#D4AF63"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="draw-ornament"
      />
      {/* Radiance dots */}
      <circle cx="28" cy="18" r="1.5" fill="#F2DB9D" />
      <circle cx="52" cy="18" r="1.5" fill="#F2DB9D" />
    </svg>
  );
}

/**
 * Event 3 Illustration: Traditional Virundhu Banana Leaf & Brass Serving Bowls.
 */
export function FeastLeafMotif({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      {/* Banana leaf */}
      <path
        d="M10 46 C14 26, 42 20, 70 28 C66 49, 38 60, 10 46 Z"
        stroke="#D4AF63"
        strokeWidth="1.3"
        fill="rgba(212, 175, 99, 0.14)"
        className="draw-ornament"
      />
      {/* Central leaf midrib */}
      <path d="M12 45 Q40 35 68 29" stroke="#B88B4A" strokeWidth="1" strokeLinecap="round" className="draw-ornament" />
      {/* Leaf veins */}
      <path d="M26 39 L24 31 M38 36 L36 28 M50 33 L49 26" stroke="#B88B4A" strokeWidth="0.7" opacity="0.65" />
      <path d="M28 42 L31 50 M42 38 L44 47 M54 35 L55 42" stroke="#B88B4A" strokeWidth="0.7" opacity="0.65" />
      {/* Neat brass kinnam (serving bowls) along top of leaf */}
      <circle cx="28" cy="34" r="3.4" stroke="#F2DB9D" strokeWidth="1" fill="rgba(242, 219, 157, 0.28)" />
      <circle cx="38" cy="31" r="3.4" stroke="#F2DB9D" strokeWidth="1" fill="rgba(242, 219, 157, 0.28)" />
      <circle cx="48" cy="30" r="3.2" stroke="#F2DB9D" strokeWidth="1" fill="rgba(242, 219, 157, 0.28)" />
      {/* Main rice & banana-leaf centerpiece */}
      <ellipse cx="38" cy="44" rx="8" ry="4.5" stroke="#F2DB9D" strokeWidth="0.9" fill="rgba(250, 245, 234, 0.22)" />
      {/* Brass water tumbler (sombu) */}
      <path
        d="M55 44 H65 L63.5 55 C63.2 56.5, 56.8 56.5, 56.5 55 Z"
        stroke="#D4AF63"
        strokeWidth="1.1"
        fill="rgba(212, 175, 99, 0.2)"
      />
      <ellipse cx="60" cy="44" rx="5" ry="1.4" stroke="#F2DB9D" strokeWidth="0.9" fill="rgba(242, 219, 157, 0.18)" />
    </svg>
  );
}

/**
 * Event 4 Illustration: Stringed Veena / Musical Resonance & Lotus.
 */
export function MusicMemoriesMotif({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      {/* Resonator & neck */}
      <circle
        cx="26"
        cy="54"
        r="12"
        stroke="#B88B4A"
        strokeWidth="1.2"
        fill="rgba(212, 175, 99, 0.14)"
        className="draw-ornament"
      />
      <circle cx="26" cy="54" r="4" stroke="#D4AF63" strokeWidth="0.9" />
      <path d="M35 45 L62 18" stroke="#B88B4A" strokeWidth="2.2" strokeLinecap="round" className="draw-ornament" />
      <path d="M58 14 C64 12, 68 16, 66 22" stroke="#D4AF63" strokeWidth="1.2" strokeLinecap="round" />
      {/* Musical notes */}
      <path d="M48 48 V36 L58 34 V46" stroke="#8B6538" strokeWidth="1" strokeLinecap="round" className="draw-ornament" />
      <circle cx="46" cy="49" r="2.2" fill="#D4AF63" />
      <circle cx="56" cy="47" r="2.2" fill="#D4AF63" />
    </svg>
  );
}

const GOLDEN_SPARKS = [
  { left: '12%', top: '18%', size: 4, delay: 0.2, duration: 5.5 },
  { left: '28%', top: '62%', size: 3, delay: 1.4, duration: 6.2 },
  { left: '54%', top: '24%', size: 5, delay: 0.8, duration: 5.8 },
  { left: '72%', top: '48%', size: 3, delay: 2.1, duration: 6.8 },
  { left: '86%', top: '28%', size: 4, delay: 1.1, duration: 5.2 },
  { left: '42%', top: '82%', size: 3.5, delay: 2.6, duration: 6.4 },
];

/**
 * Subtle section-scoped golden dust particles and floating petal accents.
 * Respects `prefers-reduced-motion`.
 */
export function ReceptionAmbientParticles() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {GOLDEN_SPARKS.map((spark, idx) => (
        <motion.span
          key={idx}
          style={{
            left: spark.left,
            top: spark.top,
            width: spark.size,
            height: spark.size,
          }}
          className="absolute rounded-full bg-[#f2db9d] shadow-[0_0_10px_rgba(212,175,99,0.65)]"
          initial={{ opacity: 0.15, y: 0, scale: 0.85 }}
          animate={{
            opacity: [0.15, 0.7, 0.2],
            y: [-10, 12, -10],
            scale: [0.85, 1.15, 0.85],
          }}
          transition={{
            duration: spark.duration,
            delay: spark.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
