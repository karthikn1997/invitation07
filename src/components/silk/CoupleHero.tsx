import { motion, useReducedMotion } from 'motion/react';
import { CalendarPlus, ChevronDown } from 'lucide-react';
import { WEDDING, buildCalendarUrl } from '../../data/weddingData';
import { RotatingMandalaHalo } from './FloralMotionSystem';
import { LUXURY_EASE } from './MotionSystem';

interface CoupleHeroProps {
  revealed?: boolean;
}

export function CoupleHero({ revealed = true }: CoupleHeroProps) {
  const prefersReduced = useReducedMotion();
  const show = prefersReduced || revealed;

  const fadeUp = (delay: number, duration = 1.15, y = 22) => ({
    initial: prefersReduced ? { opacity: 1 } : { opacity: 0, y },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: prefersReduced
      ? { duration: 0 }
      : { duration, delay, ease: LUXURY_EASE },
  });

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-[#2c0711] via-[#460d1d] to-[#28060f] px-5 pb-7 pt-24 text-center text-[#faf5ea] sm:pb-10 sm:pt-28"
    >
      {/* Clearly Visible Temple Gopuram & Radial Mandala Backdrop */}
      <img
        src="/images/opening-temple-gopuram.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-[0.22] mix-blend-luminosity"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(242,219,157,0.14),rgba(40,6,15,0.78)_70%)]"
      />

      <RotatingMandalaHalo
        duration={60}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-25 sm:h-[600px] sm:w-[600px]"
      />

      <div className="relative z-10 mx-auto my-auto flex max-w-2xl flex-col items-center">
        <motion.p
          {...fadeUp(0.55, 1.1, 18)}
          className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]"
        >
          Together With Families
        </motion.p>

        <motion.p
          {...fadeUp(0.9, 1.1, 18)}
          className="mt-2 font-tamil text-sm font-semibold text-[#faf5ea]/90"
        >
          {WEDDING.invitationTa}
        </motion.p>

        {/* Large Flowing Script Couple Names */}
        <h1 className="mt-5 leading-[1.15]">
          <motion.span
            {...fadeUp(1.25, 1.35, 26)}
            className="block px-4 font-script text-6xl text-[#faf5ea] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-7xl lg:text-8xl"
          >
            {WEDDING.groom}
          </motion.span>
          <motion.span
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.72 }}
            animate={show ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.72 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 1.0, delay: 1.65, ease: LUXURY_EASE }
            }
            className="my-1 block font-script text-4xl text-[#f2db9d] sm:text-5xl"
          >
            &amp;
          </motion.span>
          <motion.span
            {...fadeUp(1.95, 1.35, 26)}
            className="antique-gold-text -mt-2 block px-4 pt-3 pb-1 font-script text-6xl leading-[1.24] drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-7xl lg:text-8xl"
          >
            {WEDDING.bride}
          </motion.span>
        </h1>

        <motion.p
          {...fadeUp(2.4, 1.15, 18)}
          className="mt-5 font-display text-base italic text-[#f2db9d]/90 sm:text-lg"
        >
          &ldquo;Two hearts, one beautiful journey.&rdquo;
        </motion.p>

        <motion.div
          {...fadeUp(2.75, 1.15, 18)}
          className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#d4af63]/65 bg-[#20040b]/70 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#faf5ea] backdrop-blur-sm"
        >
          <span className="text-[#d4af63]">✦</span>
          <span>24 · January · 2027</span>
          <span className="text-[#d4af63]">✦</span>
        </motion.div>

        <motion.p
          {...fadeUp(3.05, 1.05, 16)}
          className="mt-2.5 text-[11px] uppercase tracking-[0.24em] text-[#f2db9d]/85"
        >
          Sunday · {WEDDING.timeDisplay} · {WEDDING.city}
        </motion.p>

        <motion.a
          {...fadeUp(3.35, 1.1, 18)}
          href={buildCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="shimmer-btn mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#f2db9d]/75 bg-gradient-to-r from-[#d4af63] via-[#f2db9d] to-[#d4af63] px-7 py-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#28060f] shadow-[0_12px_30px_rgba(0,0,0,0.4)] transition hover:brightness-105"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>Add to Google Calendar</span>
        </motion.a>
      </div>

      <motion.a
        {...fadeUp(3.7, 1.1, 14)}
        href="#story"
        className="relative z-10 mt-6 inline-flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f2db9d]/80 transition hover:text-[#f2db9d]"
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
