import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { LUXURY_EASE } from './MotionSystem';

interface RoyalSilkOpeningProps {
  onReveal: () => void;
}

export function RoyalSilkOpening({ onReveal }: RoyalSilkOpeningProps) {
  const [phase, setPhase] = useState<'idle' | 'flash' | 'done'>('idle');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Floating colourful lotus petals & golden temple sparkles
  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const colors = ['#f472b6', '#fbbf24', '#fffbeb', '#f97316', '#fde68a'];
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: 0.45 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.45,
      size: i % 3 === 0 ? 2.6 : 4.5 + Math.random() * 4.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      color: colors[i % colors.length],
      isStar: i % 3 === 0,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(p.y * 0.01) * 0.35;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > height + 16) {
          p.y = -14;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.85;
        if (p.isStar) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.9, 0, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.9, 0, 0, -p.size);
          ctx.fill();
        }
        ctx.restore();
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [prefersReduced]);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('flash');
    onReveal();
    window.setTimeout(() => setPhase('done'), prefersReduced ? 350 : 1250);
  };

  if (phase === 'done') return null;

  return (
    <motion.section
      aria-label="South Indian Temple Opening"
      animate={phase === 'flash' ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.65, delay: phase === 'flash' ? 0.55 : 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center overflow-hidden bg-[#1c030a] pb-12 sm:pb-16"
    >
      {/* Majestic Colourful South Indian Temple Gopuram */}
      <motion.img
        src="/images/opening-temple-gopuram.jpg"
        alt="Grand South Indian Temple Gopuram"
        animate={
          phase === 'flash' && !prefersReduced
            ? { scale: 1.45 }
            : { scale: 1 }
        }
        transition={{ duration: 1.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Soft bottom vignette so the seal & label pop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0308]/80 via-transparent to-transparent"
      />

      {/* Floating Flowers & Golden Sparkles */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* White/Gold Temple Sanctum Light Flash on Tap (matches video 00:01) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={phase === 'flash' ? { opacity: [0, 0.96, 0.96] } : { opacity: 0 }}
        transition={{ duration: 0.75, ease: 'easeInOut' }}
        className="pointer-events-none fixed inset-0 z-30 bg-[#fffdf7]"
      />

      {/* Glowing Red/Maroon Wax Seal + "TAP TO OPEN THE INVITATION" */}
      <motion.div
        animate={phase === 'flash' ? { scale: 0.85, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-20 flex flex-col items-center gap-3.5"
      >
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Tap to open the invitation"
          className="group relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#f2db9d] bg-gradient-to-br from-[#a81d2d] via-[#7a1120] to-[#4a0812] text-[#f2db9d] shadow-[0_0_35px_rgba(242,219,157,0.7),0_12px_30px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-110 focus:outline-none"
        >
          <motion.span
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { scale: [1, 1.24, 1], opacity: [0.65, 0.1, 0.65] }
            }
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-2 rounded-full border border-[#f2db9d]"
          />
          <span className="font-display text-lg font-bold tracking-wider">A&amp;N</span>
        </button>

        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#faf5ea] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          Tap to Open the Invitation
        </span>
      </motion.div>
    </motion.section>
  );
}
