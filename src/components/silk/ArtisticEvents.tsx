import { motion, useReducedMotion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { FloralCorner, LotusDivider } from './HeritageMotifs';
import {
  BloomingLotusCluster,
  GrowingVineBorder,
  RotatingMandalaHalo,
} from './FloralMotionSystem';
import {
  EditorialGoldSeparator,
  FeastLeafMotif,
  MusicMemoriesMotif,
  NadaswaramMotif,
  VilakkuMotif,
} from './ReceptionMotifs';
import { LUXURY_EASE } from './MotionSystem';

function MapButton() {
  return (
    <a
      href={WEDDING.venue.mapLink}
      target="_blank"
      rel="noopener noreferrer"
      className="shimmer-btn mt-5 inline-flex items-center gap-2 rounded-full border border-[#d4af63]/75 bg-gradient-to-r from-[#5c1220] to-[#3a0a13] px-5 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f2db9d] shadow-[0_8px_22px_rgba(0,0,0,0.35)] transition hover:border-[#f2db9d] hover:brightness-110"
    >
      <MapPin className="h-3.5 w-3.5 text-[#f2db9d]" />
      <span>Google Map Location</span>
    </a>
  );
}

export function ArtisticEvents() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-gradient-to-b from-[#28060f] via-[#3b0b18] to-[#24050d] px-5 py-24 text-[#faf5ea] sm:px-8"
    >
      <GrowingVineBorder className="pointer-events-none absolute inset-x-0 top-2 h-8 opacity-55" />
      <FloralCorner className="pointer-events-none absolute left-2 top-8 h-24 w-24 opacity-40 sm:left-8 sm:h-32 sm:w-32" />
      <FloralCorner className="pointer-events-none absolute right-2 top-8 h-24 w-24 rotate-90 opacity-40 sm:right-8 sm:h-32 sm:w-32" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <div className="relative text-center">
          <RotatingMandalaHalo
            duration={58}
            className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 opacity-20"
          />
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
            Auspicious Schedule
          </p>
          <h2 className="antique-gold-text mt-2 font-display text-4xl font-semibold uppercase tracking-[0.08em] sm:text-5xl">
            Wedding Ceremonies
          </h2>
          <p className="mt-2 font-tamil text-sm font-semibold text-[#f2db9d]">
            {WEDDING.events.receptionTitleTa}
          </p>
          <div className="mt-4 flex justify-center">
            <LotusDivider className="h-8 w-40" />
          </div>
        </div>

        {/* 4 Flowing Editorial Ceremonies (No Boxy Frames) */}
        <div className="mt-16 space-y-6">
          {/* CEREMONY 01: Open Editorial Nadaswaram Welcome */}
          <motion.article
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="relative px-2 py-8 sm:px-6"
          >
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="flex flex-col items-center justify-center md:col-span-4">
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(212,175,99,0.28)_0%,transparent_70%)] blur-md"
                  />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af63]/75 bg-[#2c0711]/90 ring-1 ring-inset ring-[#d4af63]/25 shadow-[0_0_28px_rgba(212,175,99,0.25)]">
                    <NadaswaramMotif className="h-14 w-14" />
                  </div>
                </div>
                <p className="antique-gold-text mt-3.5 font-display text-3xl font-bold tracking-wide">
                  6:00 PM
                </p>
              </div>

              <div className="text-center md:col-span-8 md:border-l md:border-[#d4af63]/30 md:pl-8 md:text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af63]">
                  Ceremony · 01
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#faf5ea] sm:text-4xl">
                  Welcome &amp; Nadaswaram
                </h3>
                <p className="mt-2 font-display text-base italic text-[#f2db9d]/90">
                  Traditional reception welcome &amp; warm greetings
                </p>
                <p className="mt-3 inline-flex items-center gap-2 text-xs text-[#faf5ea]/85">
                  <Calendar className="h-3.5 w-3.5 text-[#d4af63]" />
                  <span>{WEDDING.dateDisplay}</span>
                </p>
                <p className="mt-1 font-tamil text-xs text-[#faf5ea]/75">
                  {WEDDING.venue.nameTa} · {WEDDING.venue.addressLines.join(', ')}
                </p>
                <MapButton />
              </div>
            </div>
          </motion.article>

          <EditorialGoldSeparator className="mx-auto h-8 w-full max-w-md opacity-75" />

          {/* CEREMONY 02: Open Arch Portrait + Vilakku */}
          <motion.article
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="relative px-2 py-8 sm:px-6"
          >
            <div className="grid items-center gap-8 md:grid-cols-12">
              <div className="text-center md:col-span-7 md:text-left">
                <div className="flex items-center justify-center gap-3 md:justify-start">
                  <VilakkuMotif className="h-12 w-12" />
                  <BloomingLotusCluster className="h-10 w-10" />
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af63]">
                  Ceremony · 02
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#faf5ea] sm:text-4xl">
                  Couple Grand Entry
                </h3>
                <p className="mt-2 font-display text-base italic text-[#f2db9d]/90">
                  Welcoming {WEDDING.groom} &amp; {WEDDING.bride}
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-4 text-xs text-[#faf5ea]/85 md:justify-start">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#d4af63]" />
                    {WEDDING.dateDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#f2db9d]">
                    <Clock className="h-3.5 w-3.5 text-[#d4af63]" />
                    7:00 PM
                  </span>
                </div>
                <p className="mt-1.5 font-tamil text-xs text-[#faf5ea]/75">
                  {WEDDING.venue.nameTa} · {WEDDING.venue.addressLines.join(', ')}
                </p>
                <MapButton />
              </div>

              <div className="mx-auto w-full max-w-[260px] md:col-span-5">
                <div className="overflow-hidden rounded-t-[140px] rounded-b-xl border border-[#d4af63]/65 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
                  <img
                    src="/images/couple-3.jpg"
                    alt="Couple grand entry hand in hand"
                    loading="lazy"
                    className="aspect-[4/4.2] w-full object-cover object-[50%_42%]"
                  />
                </div>
              </div>
            </div>
          </motion.article>

          <EditorialGoldSeparator className="mx-auto h-8 w-full max-w-md opacity-75" />

          {/* CEREMONY 03: Open Symmetrical Virundhu Centerpiece */}
          <motion.article
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="relative px-2 py-10 text-center sm:px-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,99,0.09)_0%,transparent_65%)]"
            />

            <div className="relative z-10 flex items-center justify-center gap-4">
              <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af63]/65 sm:w-20" />
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#d4af63]/70 bg-[#2c0711]/90 shadow-[0_0_28px_rgba(212,175,99,0.22)]">
                <FeastLeafMotif className="h-12 w-12" />
              </div>
              <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af63]/65 sm:w-20" />
            </div>

            <div className="relative z-10 mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af63]">
                Ceremony · 03
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#faf5ea] sm:text-4xl">
                Feast &amp; Blessings
              </h3>
              <p className="antique-gold-text mt-2 font-display text-3xl font-bold tracking-wide sm:text-4xl">
                8:00 PM
              </p>
              <p className="mt-2 font-tamil text-base text-[#f2db9d]">
                அறுசுவை இரவு விருந்து &amp; family blessings
              </p>
              <p className="mt-3 font-tamil text-xs text-[#faf5ea]/75">
                {WEDDING.dateDisplay} · {WEDDING.venue.nameTa}
              </p>
              <MapButton />
            </div>
          </motion.article>

          <EditorialGoldSeparator className="mx-auto h-8 w-full max-w-md opacity-75" />

          {/* CEREMONY 04: Open Music & Memories */}
          <motion.article
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            className="relative px-2 py-8 sm:px-6"
          >
            <div className="grid items-center gap-6 md:grid-cols-12">
              <div className="flex flex-col items-center justify-center md:col-span-4">
                <div className="relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(212,175,99,0.28)_0%,transparent_70%)] blur-md"
                  />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#d4af63]/75 bg-[#2c0711]/90 ring-1 ring-inset ring-[#d4af63]/25 shadow-[0_0_28px_rgba(212,175,99,0.25)]">
                    <MusicMemoriesMotif className="h-14 w-14" />
                  </div>
                </div>
                <p className="antique-gold-text mt-3.5 font-display text-3xl font-bold tracking-wide">
                  9:30 PM
                </p>
              </div>

              <div className="text-center md:col-span-8 md:border-l md:border-[#d4af63]/30 md:pl-8 md:text-left">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d4af63]">
                  Ceremony · 04
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#faf5ea] sm:text-4xl">
                  Music &amp; Memories
                </h3>
                <p className="mt-2 font-display text-base italic text-[#f2db9d]/90">
                  Heartfelt wishes and joyful farewell
                </p>
                <p className="mt-3 font-tamil text-xs text-[#faf5ea]/80">
                  {WEDDING.venue.nameTa} · {WEDDING.venue.addressLines.join(', ')}
                </p>
                <MapButton />
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
