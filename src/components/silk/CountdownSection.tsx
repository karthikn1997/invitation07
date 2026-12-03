import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { RotatingMandalaHalo } from './FloralMotionSystem';
import { LUXURY_EASE } from './MotionSystem';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(WEDDING.receptionStart).getTime();
  const raw = target - Date.now();
  const diff = Math.max(0, raw);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: raw <= 0,
  };
}

function RealLotusUnit({
  label,
  value,
  bloomed,
  onBloom,
  prefersReduced,
}: {
  label: string;
  value: number;
  bloomed: boolean;
  onBloom: () => void;
  prefersReduced: boolean | null;
}) {
  return (
    <button
      type="button"
      onClick={onBloom}
      aria-label={`Tap to bloom lotus and reveal ${label}`}
      className="group relative flex flex-col items-center focus:outline-none"
    >
      <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
        {/* Soft Golden Ambient Glow */}
        <motion.div
          aria-hidden="true"
          animate={
            bloomed
              ? { scale: 1.08, opacity: 0.55 }
              : prefersReduced
                ? { opacity: 0.2 }
                : { scale: [0.92, 1.04, 0.92], opacity: [0.18, 0.35, 0.18] }
          }
          transition={
            bloomed
              ? { duration: 0.8, ease: LUXURY_EASE }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="pointer-events-none absolute inset-4 rounded-full bg-[#f2db9d]/25 blur-xl"
        />

        {/* Real Closed Lotus Bud */}
        <motion.img
          src="/images/lotus-closed.jpg"
          alt=""
          aria-hidden="true"
          style={{
            WebkitMaskImage: 'radial-gradient(circle, black 42%, transparent 72%)',
            maskImage: 'radial-gradient(circle, black 42%, transparent 72%)',
          }}
          animate={bloomed ? { scale: 1.18, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />

        {/* Real Fully Bloomed Lotus */}
        <motion.img
          src="/images/lotus-open.jpg"
          alt=""
          aria-hidden="true"
          style={{
            WebkitMaskImage: 'radial-gradient(circle, black 48%, transparent 76%)',
            maskImage: 'radial-gradient(circle, black 48%, transparent 76%)',
          }}
          initial={false}
          animate={
            bloomed
              ? { scale: 1, rotate: 0, opacity: 1, clipPath: 'circle(75% at 50% 50%)' }
              : { scale: 0.55, rotate: -18, opacity: 0, clipPath: 'circle(20% at 50% 50%)' }
          }
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain"
        />

        {/* Revealed Numeral Nestled in the Golden Lotus Heart */}
        <motion.div
          initial={false}
          animate={bloomed ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.55, delay: bloomed ? 0.25 : 0, ease: LUXURY_EASE }}
          className="pointer-events-none relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#f2db9d]/75 bg-[#072b2d]/82 shadow-[0_0_24px_rgba(0,0,0,0.65)] backdrop-blur-sm sm:h-[70px] sm:w-[70px]"
        >
          <span className="antique-gold-text font-display text-3xl font-bold sm:text-4xl">
            {String(value).padStart(2, '0')}
          </span>
        </motion.div>
      </div>

      <span className="mt-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f2db9d]">
        {label}
      </span>
      {!bloomed && (
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.24em] text-[#d4af63]/85 group-hover:text-[#fffbeb]">
          Tap to Bloom
        </span>
      )}
    </button>
  );
}

export function CountdownSection() {
  const [time, setTime] = useState<TimeLeft>(getTimeLeft);
  const [bloomed, setBloomed] = useState<boolean[]>([false, false, false, false]);
  const celebratedRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const id = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const bloomIndex = (idx: number) => {
    setBloomed((prev) => {
      if (prev[idx]) return prev;
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  };

  const bloomAll = () => setBloomed([true, true, true, true]);
  const allBloomed = bloomed.every(Boolean);

  useEffect(() => {
    if (!allBloomed || celebratedRef.current) return;
    celebratedRef.current = true;
    try {
      confetti({
        particleCount: 70,
        spread: 110,
        origin: { y: 0.25 },
        colors: ['#F2DB9D', '#D4AF63', '#FFFBEB'],
      });
    } catch {
      // Ignore
    }
  }, [allBloomed]);

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.minutes },
    { label: 'Seconds', value: time.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden bg-[#072b2d] px-5 py-24 text-center text-[#faf5ea]"
    >
      {/* Background Photo & Deep Teal Overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/rsvp-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[50%_40%] opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#072b2d]/68 via-[#093437]/42 to-[#082f31]/72" />
      </div>

      <RotatingMandalaHalo
        duration={64}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-15 sm:h-[640px] sm:w-[640px]"
      />

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="relative z-10 mx-auto max-w-4xl"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
          Shubha Muhurtham
        </p>

        <h2 className="mt-2 font-script text-5xl text-[#faf5ea] sm:text-6xl">
          The Auspicious Countdown
        </h2>

        <p className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Tap each lotus bud to bloom &amp; reveal the time</span>
        </p>

        <div className="mt-10 grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-4 sm:gap-8">
          {units.map((u, idx) => {
            const fromLeft = idx % 2 === 0;
            return (
              <motion.div
                key={u.label}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 0, x: fromLeft ? -70 : 70 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.95, delay: 0.1 + idx * 0.12, ease: LUXURY_EASE }
                }
              >
                <RealLotusUnit
                  label={u.label}
                  value={u.value}
                  bloomed={bloomed[idx]}
                  onBloom={() => bloomIndex(idx)}
                  prefersReduced={prefersReduced}
                />
              </motion.div>
            );
          })}
        </div>

        {allBloomed && time.isPast ? (
          <p className="mt-8 font-script text-3xl text-[#f2db9d]">
            The Auspicious Celebration · {WEDDING.dateDisplay}
          </p>
        ) : (
          !allBloomed && (
            <button
              type="button"
              onClick={bloomAll}
              className="mt-8 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d4af63] underline decoration-[#d4af63]/50 underline-offset-4 transition hover:text-[#f2db9d]"
            >
              Bloom All Lotuses
            </button>
          )
        )}
      </motion.div>
    </section>
  );
}
