import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'motion/react';
import { WEDDING } from '../../data/weddingData';
import { FloralCorner, LotusDivider } from './HeritageMotifs';

gsap.registerPlugin(ScrollTrigger);

export function EditorialStory() {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.story-mask-photo').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.5 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#efe3cc] via-[#f7efe0] to-[#faf5ea] px-5 py-24 text-[#3a0a13]"
    >
      <div className="mx-auto max-w-5xl space-y-24">
        {/* Spread 1 */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#8b6538]">
              {WEDDING.story.milestones[0].step}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#5c1220] sm:text-5xl">
              Written in Grace &amp; Tradition
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#3a0a13]/80 sm:text-base">
              {WEDDING.story.milestones[0].text} What began as two paths crossing quietly blossomed
              into a lifelong promise—anchored in respect, laughter, and the timeless warmth of our
              families.
            </p>
            <div className="mt-6">
              <LotusDivider className="h-9 w-40" />
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="story-mask-photo relative aspect-[4/4.2] overflow-hidden rounded-t-[24px] rounded-bl-[140px] rounded-br-[24px] shadow-[0_24px_60px_rgba(92,18,32,0.16)] sm:aspect-[16/11]">
              <img
                src="/images/couple-2.jpg"
                alt="K. Aravind & S. Nivetha at temple pillars"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_22%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3a0a13]/25 via-transparent to-transparent" />
            </div>
            <FloralCorner className="pointer-events-none -bottom-6 -right-4 absolute h-24 w-24 rotate-180 opacity-60" />
          </div>
        </div>

        {/* Spread 2 */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative order-2 lg:order-1 lg:col-span-6">
            <div className="story-mask-photo relative aspect-[4/4.2] overflow-hidden rounded-b-[160px] rounded-t-[24px] border border-[#d4af63]/40 shadow-[0_24px_60px_rgba(92,18,32,0.16)]">
              <img
                src="/images/couple-3.jpg"
                alt="Holding hands forever"
                loading="lazy"
                className="h-full w-full object-cover object-[50%_45%]"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6 lg:pl-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#b86b77]">
              {WEDDING.story.milestones[1].step}
            </p>
            <h3 className="mt-3 font-script text-4xl text-[#5c1220] sm:text-5xl">
              Forever Begins Together
            </h3>
            <p className="mt-4 font-tamil text-sm leading-loose text-[#3a0a13]/85">
              {WEDDING.events.receptionTextTa}
            </p>
            <p className="mt-4 border-l-2 border-[#d4af63] pl-4 font-display text-xl italic text-[#5c1220]">
              &ldquo;Together is our favourite place to be.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
