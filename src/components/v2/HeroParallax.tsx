import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown, MapPin, Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { MandalaOrnament } from './MandalaOrnament';

const MARQUEE_TEXT =
  '20 NOVEMBER 2026  ✦  DINDIGUL  ✦  WEDDING RECEPTION  ✦  S. MANIKANDAN & A. DHARSANA  ✦  6:00 PM ONWARDS  ✦  ';

export function HeroParallax() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#120710] pb-24 pt-24"
    >
      {/* Parallax Temple Twirl Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/couple-2.jpg"
          alt={`${WEDDING.groom} and ${WEDDING.bride}`}
          className="h-full w-full object-cover object-[50%_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120710] via-[#120710]/55 to-[#120710]/25" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(243,213,141,0.16),transparent_62%)]" />
      </motion.div>

      {/* Slow Rotating Mandala Halo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30">
        <MandalaOrnament className="h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]" />
      </div>

      {/* Editorial Foreground */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mx-auto w-full max-w-xl px-5 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#f3d58d]/45 bg-[#200a1a]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f3d58d] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{WEDDING.dateDisplay}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="mt-4 font-tamil text-sm font-medium text-[#fff1c2]"
        >
          {WEDDING.invitationTa}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="gold-foil-text mt-2 font-display text-[42px] font-bold leading-[1.06] tracking-wide sm:text-6xl"
        >
          {WEDDING.groom}
          <span className="my-0.5 block font-script text-4xl font-normal text-[#f3d58d] sm:text-5xl">
            &amp;
          </span>
          {WEDDING.bride}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-[#f3d58d]/30 bg-[#1a0915]/75 px-5 py-2 text-xs font-medium tracking-[0.16em] text-[#fbf4e6] uppercase backdrop-blur-md"
        >
          <MapPin className="h-3.5 w-3.5 text-[#f3d58d]" />
          <span>{WEDDING.timeDisplay} · {WEDDING.city}</span>
        </motion.div>

        <motion.a
          href="#story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-6 flex flex-col items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]/85"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.a>
      </motion.div>

      {/* Infinite Gold-Foil Marquee Ribbon */}
      <div className="relative z-10 mt-6 overflow-hidden border-y border-[#f3d58d]/25 bg-[#1b0816]/85 py-2.5 backdrop-blur-md">
        <div className="marquee-track text-[11px] font-semibold uppercase tracking-[0.24em] text-[#f3d58d]">
          <span>{MARQUEE_TEXT}</span>
          <span>{MARQUEE_TEXT}</span>
        </div>
      </div>
    </section>
  );
}
