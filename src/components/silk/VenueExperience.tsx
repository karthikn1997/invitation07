import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { FloralCorner, LotusDivider } from './HeritageMotifs';
import { GrowingVineBorder, RotatingMandalaHalo } from './FloralMotionSystem';
import { LUXURY_EASE } from './MotionSystem';

export function VenueExperience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-gradient-to-b from-[#faf2e1] via-[#f3e6cc] to-[#ecdcba] px-5 py-24 text-[#3a0a13] sm:px-8 lg:py-28"
    >
      <GrowingVineBorder className="pointer-events-none absolute inset-x-0 top-2 h-8 opacity-55" />
      <GrowingVineBorder className="pointer-events-none absolute inset-x-0 bottom-2 h-8 opacity-55" />
      <FloralCorner className="pointer-events-none absolute left-2 top-8 h-24 w-24 opacity-35 sm:left-8 sm:h-32 sm:w-32" />
      <FloralCorner className="pointer-events-none absolute right-2 top-8 h-24 w-24 rotate-90 opacity-35 sm:right-8 sm:h-32 sm:w-32" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#8b6538]">
            <MapPin className="h-3.5 w-3.5 text-[#a67c3d]" />
            <span>The Mandapam · {WEDDING.city}</span>
          </div>
          <h2 className="mt-2 font-display text-4xl font-semibold uppercase tracking-[0.06em] text-[#5c1220] sm:text-5xl">
            Wedding Venue
          </h2>
          <div className="mt-3 flex justify-center">
            <LotusDivider className="h-7 w-36 opacity-80" />
          </div>
        </motion.div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Animated Mandapam Arch Image */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="relative lg:col-span-7"
          >
            <RotatingMandalaHalo
              duration={64}
              className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 opacity-25"
            />
            <div className="group relative overflow-hidden rounded-t-[130px] rounded-b-2xl border-2 border-[#d4af63]/75 bg-[#3a0a13] p-1.5 shadow-[0_26px_65px_rgba(92,18,32,0.22)]">
              <div className="overflow-hidden rounded-t-[122px] rounded-b-xl">
                <motion.img
                  src={WEDDING.venue.photo}
                  alt={WEDDING.venue.nameTa}
                  loading="lazy"
                  initial={prefersReduced ? undefined : { scale: 1.08 }}
                  whileInView={prefersReduced ? undefined : { scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.4, ease: LUXURY_EASE }}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Subtle gold sheen overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c0711]/35 via-transparent to-transparent"
              />
            </div>
          </motion.div>

          {/* Animated Venue Details */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
            className="text-center lg:col-span-5 lg:text-left"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8b6538]">
              Auspicious Venue
            </p>
            <h3 className="mt-2 font-tamil text-2xl font-bold leading-snug text-[#5c1220] sm:text-3xl">
              {WEDDING.venue.nameTa}
            </h3>

            <p className="mt-3 font-tamil text-sm leading-relaxed text-[#3a0a13]/85">
              {WEDDING.venue.addressLines.join(' · ')}
            </p>

            <div className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-[#b88b4a]/60 to-transparent lg:mx-0 lg:from-[#b88b4a]/60 lg:to-transparent" />

            <div className="space-y-2 text-xs font-medium text-[#5c1220]/90">
              <p className="inline-flex items-center justify-center gap-2 lg:justify-start">
                <Calendar className="h-3.5 w-3.5 text-[#a67c3d]" />
                <span>{WEDDING.dateDisplay}</span>
              </p>
              <br />
              <p className="inline-flex items-center justify-center gap-2 lg:justify-start">
                <Clock className="h-3.5 w-3.5 text-[#a67c3d]" />
                <span>{WEDDING.timeDisplay}</span>
              </p>
            </div>

            <motion.a
              href={WEDDING.venue.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReduced ? undefined : { scale: 0.98 }}
              className="shimmer-btn mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#d4af63] bg-gradient-to-r from-[#5c1220] to-[#3a0a13] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#faf5ea] shadow-[0_12px_30px_rgba(92,18,32,0.22)] transition hover:brightness-110"
            >
              <MapPin className="h-4 w-4 text-[#f2db9d]" />
              <span>Google Map Location</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#f2db9d]" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
