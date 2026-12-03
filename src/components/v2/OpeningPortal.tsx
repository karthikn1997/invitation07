import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { MandalaOrnament } from './MandalaOrnament';

interface OpeningPortalProps {
  onOpen: () => void;
}

export function OpeningPortal({ onOpen }: OpeningPortalProps) {
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpen();
    try {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.58 },
        colors: ['#f3d58d', '#d4a24c', '#fff1c2', '#e89ca8'],
      });
    } catch {
      // Ignore confetti errors
    }
    window.setTimeout(() => setGone(true), 950);
  };

  if (gone) return null;

  return (
    <AnimatePresence>
      <section
        aria-label="Royal Wedding Invitation Cover"
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-transparent"
      >
        {/* Left Palace Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: opening ? '-100%' : '0%' }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 border-r border-[#f3d58d]/30 bg-gradient-to-br from-[#230b1c] via-[#160713] to-[#0f050d] shadow-[12px_0_40px_rgba(0,0,0,0.75)]"
        >
          <div className="royal-lattice h-full w-full opacity-55" />
        </motion.div>

        {/* Right Palace Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: opening ? '100%' : '0%' }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l border-[#f3d58d]/30 bg-gradient-to-bl from-[#230b1c] via-[#160713] to-[#0f050d] shadow-[-12px_0_40px_rgba(0,0,0,0.75)]"
        >
          <div className="royal-lattice h-full w-full opacity-55" />
        </motion.div>

        {/* Center Ornate Arch + Wax Seal */}
        <motion.div
          animate={
            opening
              ? { opacity: 0, scale: 1.08, y: -12 }
              : { opacity: 1, scale: 1, y: 0 }
          }
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative z-10 flex w-full max-w-[350px] flex-col items-center px-4 text-center"
        >
          {/* Rotating Mandala Halo behind Arch */}
          <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 opacity-45">
            <MandalaOrnament className="h-72 w-72" />
          </div>

          <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>20 · 11 · 2026 · {WEDDING.city}</span>
            <Sparkles className="h-3.5 w-3.5" />
          </div>

          {/* Arched Portrait Frame */}
          <div className="relative w-full rounded-t-[180px] rounded-b-[32px] border border-[#f3d58d]/45 bg-gradient-to-b from-[#2b0f23]/95 to-[#160713]/95 p-2.5 shadow-[0_25px_70px_rgba(0,0,0,0.8)] backdrop-blur-md">
            <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-t-[170px] rounded-b-[24px] border border-[#f3d58d]/25">
              <img
                src="/images/couple-1.jpg"
                alt={`${WEDDING.groom} & ${WEDDING.bride}`}
                className="h-full w-full object-cover object-[50%_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160713] via-[#160713]/20 to-transparent" />
            </div>

            <div className="-mt-11 relative z-10 px-2 pb-4">
              <p className="font-tamil text-xs font-medium tracking-wide text-[#f3d58d]">
                {WEDDING.invitationTa}
              </p>
              <h1 className="gold-foil-text mt-1.5 font-display text-[30px] font-bold leading-tight">
                {WEDDING.groom}
              </h1>
              <p className="font-script text-3xl leading-none text-[#f3d58d]">&amp;</p>
              <h2 className="gold-foil-text font-display text-[30px] font-bold leading-tight">
                {WEDDING.bride}
              </h2>
            </div>
          </div>

          {/* Pulsing Gold Wax Seal CTA */}
          <motion.button
            type="button"
            onClick={handleOpen}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            animate={{ boxShadow: ['0 0 0 0 rgba(243,213,141,0.45)', '0 0 0 14px rgba(243,213,141,0)', '0 0 0 0 rgba(243,213,141,0)'] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="shimmer-btn mt-5 inline-flex items-center gap-3 rounded-full border border-[#fff1c2]/60 bg-gradient-to-r from-[#c68b33] via-[#f3d58d] to-[#c68b33] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#1a0915] shadow-[0_12px_35px_rgba(212,162,76,0.4)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1a0915] text-[10px] font-bold text-[#f3d58d]">
              M♥D
            </span>
            <span>Open Invitation</span>
          </motion.button>
        </motion.div>
      </section>
    </AnimatePresence>
  );
}
