import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Top antique-gold hairline scroll progress indicator with a diamond crest.
 */
export function ScrollProgressRibbon() {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(ratio);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <div
        style={{ transform: `scaleX(${progress})`, transformOrigin: 'left center' }}
        className="h-full w-full bg-gradient-to-r from-[#8b6538] via-[#f2db9d] to-[#d4af63] transition-transform duration-75"
      />
    </div>
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  angle: number;
  spin: number;
  type: 'petal' | 'gold';
}

/**
 * Lightweight 60fps Canvas system for falling jasmine petals & antique gold dust.
 * Automatically pauses when `prefers-reduced-motion` is enabled or tab is hidden.
 */
export function AmbientFloralCanvas({
  density = 22,
  className = 'fixed inset-0 z-20',
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId = 0;

    const isMobile = width < 768;
    const count = isMobile ? Math.min(12, density) : density;

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.35 + Math.random() * 0.55,
      size: i % 3 === 0 ? 2.2 + Math.random() * 2 : 5 + Math.random() * 5,
      alpha: 0.25 + Math.random() * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      type: i % 3 === 0 ? 'gold' : 'petal',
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
        p.x += p.vx + Math.sin(p.y * 0.008) * 0.28;
        p.y += p.vy;
        p.angle += p.spin;

        if (p.y > height + 20) {
          p.y = -18;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -18;
        if (p.x < -20) p.x = width + 18;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.globalAlpha = p.alpha;

        if (p.type === 'gold') {
          ctx.fillStyle = '#e7c675';
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Delicate jasmine / rose petal silhouette
          const grad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
          grad.addColorStop(0, '#fff9ec');
          grad.addColorStop(1, '#d9a4ad');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.quadraticCurveTo(p.size * 0.9, -p.size * 0.2, 0, p.size);
          ctx.quadraticCurveTo(-p.size * 0.9, -p.size * 0.2, 0, -p.size);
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
  }, [density, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}

/**
 * Masked kinetic text line reveal — slides text up cleanly from behind an overflow clip.
 * Uses `useInView` on the outer container so `y: 108%` on the child never blocks intersection.
 */
export function KineticLine({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();

  return (
    <span ref={ref} className="block overflow-hidden">
      <motion.span
        initial={prefersReduced ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        animate={inView || prefersReduced ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.85, delay, ease: LUXURY_EASE }}
        className={`block ${className}`}
      >
        {children}
      </motion.span>
    </span>
  );
}
