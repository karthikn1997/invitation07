import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { WEDDING } from '../../data/weddingData';
import { BloomingLotusCluster, RotatingMandalaHalo } from './FloralMotionSystem';
import { KineticLine } from './MotionSystem';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scene 3: Asymmetric Editorial Invitation Spread
 * Left: Animated Tamil & English invitation typography.
 * Right: Self-drawing traditional South Indian temple-arch & lotus artwork.
 */
export function InvitationEditorial() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<SVGGeometryElement>('.invite-draw').forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 240;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#efe3cc] px-5 py-24 text-[#3a0a13] sm:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Editorial Typography */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#8b6538]">
            Royal Invitation · {WEDDING.dateShort}
          </p>

          <KineticLine>
            <h2 className="mt-4 font-tamil text-2xl font-semibold leading-snug text-[#5c1220] sm:text-4xl">
              {WEDDING.invitationTa}
            </h2>
          </KineticLine>

          <div className="my-6 h-px w-24 bg-[#b88b4a]" />

          <KineticLine delay={0.12}>
            <p className="font-tamil text-base leading-loose text-[#3a0a13]/90 sm:text-lg">
              {WEDDING.events.receptionTextTa}
            </p>
          </KineticLine>

          <p className="mt-6 font-script text-3xl text-[#8b6538] sm:text-4xl">
            {WEDDING.familySignature}
          </p>
        </div>

        {/* Right: Self-Drawing Traditional Temple-Arch & Lotus Artwork */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <RotatingMandalaHalo
            duration={50}
            className="pointer-events-none absolute h-80 w-80 opacity-45"
          />
          <svg
            viewBox="0 0 280 340"
            fill="none"
            aria-hidden="true"
            className="relative z-10 h-80 w-64 sm:h-96 sm:w-72"
          >
            {/* Outer Temple Arch */}
            <path
              d="M24 320 V140 C24 64, 78 20, 140 20 C202 20, 256 64, 256 140 V320 H24 Z"
              stroke="#8B6538"
              strokeWidth="1.4"
              className="invite-draw"
            />
            <path
              d="M38 306 V144 C38 78, 86 36, 140 36 C194 36, 242 78, 242 144 V306 H38 Z"
              stroke="#D4AF63"
              strokeWidth="1"
              strokeDasharray="4 6"
              className="invite-draw"
            />
            {/* Hanging Garland Arcs */}
            <path
              d="M52 132 Q140 185 228 132"
              stroke="#B88B4A"
              strokeWidth="1.1"
              className="invite-draw"
            />
            <path
              d="M66 154 Q140 202 214 154"
              stroke="#D4AF63"
              strokeWidth="0.9"
              className="invite-draw"
            />
            {/* Monogram Crest */}
            <text
              x="140"
              y="246"
              textAnchor="middle"
              fill="#5C1220"
              className="font-display text-4xl font-semibold"
            >
              M &amp; D
            </text>
          </svg>
          <BloomingLotusCluster className="pointer-events-none absolute bottom-4 z-20 h-20 w-20" />
        </div>
      </div>
    </section>
  );
}
