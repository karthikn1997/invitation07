import { motion, useReducedMotion } from 'motion/react';
import { WEDDING } from '../../data/weddingData';
import { LotusDivider } from './HeritageMotifs';
import { LUXURY_EASE } from './MotionSystem';

export function StoryHighlightSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="story"
      className="relative flex min-h-[75vh] items-center overflow-hidden bg-gradient-to-b from-[#28060f] via-[#1c040b] to-[#072b2d] px-5 py-24 text-[#faf5ea] sm:px-8"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Paired Sculpted Arch Portraits (couple-1.jpg & couple-2.jpg) */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(14% 8% 14% 8% round 180px 180px 24px 24px)', opacity: 0.5 }
          }
          whileInView={{
            clipPath: 'inset(0% 0% 0% 0% round 180px 180px 24px 24px)',
            opacity: 1,
          }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.15, ease: LUXURY_EASE }}
          className="relative mx-auto w-full max-w-sm lg:col-span-6 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 -left-3 right-3 top-3 rounded-t-[200px] rounded-b-[24px] border border-[#d4af63]/55"
          />
          <div className="relative aspect-[4/4.5] overflow-hidden rounded-t-[200px] rounded-b-[24px] border border-[#d4af63]/55 shadow-[0_24px_65px_rgba(0,0,0,0.5)]">
            <img
              src="/images/couple-2.jpg"
              alt={`${WEDDING.groom} and ${WEDDING.bride}`}
              loading="lazy"
              className="h-full w-full object-cover object-[50%_22%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c040b]/50 via-transparent to-transparent" />
          </div>

          {/* Secondary Circular Portrait Accent (/images/couple-1.jpg) */}
          <div className="absolute -bottom-5 -right-3 h-28 w-28 overflow-hidden rounded-full border-2 border-[#f2db9d] shadow-[0_12px_30px_rgba(0,0,0,0.55)] sm:h-32 sm:w-32">
            <img
              src="/images/couple-1.jpg"
              alt={`${WEDDING.groom} & ${WEDDING.bride} close portrait`}
              loading="lazy"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>
        </motion.div>

        {/* Right: Story Editorial Copy */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="text-center lg:col-span-6 lg:pl-6 lg:text-left"
        >
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
            {WEDDING.story.milestones[0].step}
          </p>
          <h2 className="mt-2 font-script text-5xl text-[#faf5ea] sm:text-6xl">
            Written in Grace &amp; Tradition
          </h2>
          <div className="my-5 flex justify-center lg:justify-start">
            <LotusDivider className="h-8 w-40" />
          </div>
          <p className="text-sm leading-relaxed text-[#faf5ea]/85 sm:text-base">
            {WEDDING.story.milestones[0].text} What began as two paths crossing quietly blossomed
            into a lifelong promise—anchored in respect, laughter, and the timeless warmth of our
            families.
          </p>
          <p className="mt-5 border-l-2 border-[#d4af63]/70 pl-4 text-left font-display text-lg italic text-[#f2db9d]/90">
            &ldquo;Under the divine canopy of stars, we count down the moments leading to a
            beautiful lifetime together.&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
