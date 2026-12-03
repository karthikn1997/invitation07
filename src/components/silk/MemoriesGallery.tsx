import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { WEDDING } from '../../data/weddingData';
import { KineticLine } from './MotionSystem';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_PLATES = [
  {
    src: '/images/couple-1.jpg',
    alt: `${WEDDING.groom} and ${WEDDING.bride} portrait`,
    className: 'lg:col-span-3 lg:mt-14',
    speed: -18,
    rotateFrom: -5,
    rotateTo: 2,
  },
  {
    src: '/images/couple-2.jpg',
    alt: 'Temple twirl celebration',
    className: 'lg:col-span-3 lg:-mt-8',
    speed: 24,
    rotateFrom: 3,
    rotateTo: -3,
  },
  {
    src: '/images/couple-3.jpg',
    alt: 'Hand in hand promise',
    className: 'lg:col-span-4 lg:mt-16',
    speed: -14,
    rotateFrom: -3,
    rotateTo: 3,
  },
];

/**
 * Scene 9: Memories — Floating Scrapbook Photo Gallery
 * Overlapping photographs that rotate, expand, and drift at differential speeds on scroll.
 */
export function MemoriesGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.memory-plate').forEach((plate, idx) => {
        const cfg = GALLERY_PLATES[idx];
        if (!cfg) return;
        gsap.fromTo(
          plate,
          { yPercent: cfg.speed, rotation: cfg.rotateFrom, scale: 0.94 },
          {
            yPercent: -cfg.speed,
            rotation: cfg.rotateTo,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#21090f] px-5 py-24 text-[#faf5ea] sm:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#d4af63]/30 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
              Captured Moments
            </p>
            <KineticLine>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#faf5ea] sm:text-6xl">
                Timeless Memories
              </h2>
            </KineticLine>
          </div>
          <p className="max-w-xs font-display text-lg italic text-[#f2db9d]/90">
            &ldquo;{WEDDING.story.quote}&rdquo;
          </p>
        </div>

        {/* Floating Scrapbook Composition */}
        <div className="grid items-center gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {GALLERY_PLATES.map((plate) => (
            <div
              key={plate.src}
              className={`memory-plate group relative border border-[#d4af63]/45 bg-[#2b0610] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.45)] ${plate.className}`}
            >
              <div className="aspect-[4/4.8] overflow-hidden">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_24%] transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
