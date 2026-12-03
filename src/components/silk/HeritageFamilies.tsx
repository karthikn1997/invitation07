import { motion, useReducedMotion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { FloralCorner, LotusDivider } from './HeritageMotifs';
import { GrowingVineBorder } from './FloralMotionSystem';
import { LUXURY_EASE } from './MotionSystem';

interface FamilyCardProps {
  roleLabel: string;
  parents: string;
  city: string;
  photo: string;
  alt: string;
}

function FamilyCard({ roleLabel, parents, city, photo, alt }: FamilyCardProps) {
  return (
    <div className="relative flex flex-col items-center rounded-t-[44px] rounded-b-2xl border border-[#d4af63]/40 bg-gradient-to-b from-[#083032]/90 via-[#062527]/90 to-[#04191b]/95 px-5 py-8 shadow-[0_18px_45px_rgba(0,0,0,0.38)] sm:px-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-t-[36px] rounded-b-xl border border-[#d4af63]/15"
      />

      {/* Portrait with subtle golden aura */}
      <div className="relative mb-5 flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-full bg-[radial-gradient(circle,rgba(212,175,99,0.28)_0%,transparent_70%)] blur-sm"
        />
        <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#d4af63] bg-[#062426] p-1 shadow-[0_0_26px_rgba(212,175,99,0.28)] sm:h-32 sm:w-32">
          <img
            src={photo}
            alt={alt}
            loading="lazy"
            className="h-full w-full rounded-full object-cover object-[50%_20%]"
          />
        </div>
      </div>

      {/* Role Pill */}
      <span className="inline-block rounded-full border border-[#d4af63]/45 bg-[#0a383a]/85 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f2db9d]">
        {roleLabel}
      </span>

      {/* Parents Names */}
      <p className="mt-3.5 font-tamil text-lg font-semibold leading-snug text-[#faf5ea] sm:text-xl">
        {parents}
      </p>

      {/* City */}
      <p className="mt-2 inline-flex items-center gap-1.5 font-tamil text-xs text-[#faf5ea]/75">
        <MapPin className="h-3 w-3 shrink-0 text-[#d4af63]" />
        <span>{city}</span>
      </p>
    </div>
  );
}

export function HeritageFamilies() {
  const prefersReduced = useReducedMotion();
  const groom = WEDDING.families[0];
  const bride = WEDDING.families[1];

  return (
    <section
      id="families"
      className="relative overflow-hidden bg-gradient-to-b from-[#082f31] via-[#0a3c3e] to-[#062426] px-5 py-24 text-center text-[#faf5ea] sm:px-8"
    >
      {/* Top & Bottom Growing Gold Vine Borders */}
      <GrowingVineBorder className="pointer-events-none absolute inset-x-0 top-2 h-8 opacity-65" />
      <GrowingVineBorder className="pointer-events-none absolute inset-x-0 bottom-2 h-8 opacity-65" />

      {/* Subtle Corner Floral Filigree */}
      <FloralCorner className="pointer-events-none absolute left-2 top-6 h-24 w-24 opacity-40 sm:left-6 sm:h-32 sm:w-32" />
      <FloralCorner className="pointer-events-none absolute right-2 top-6 h-24 w-24 rotate-90 opacity-40 sm:right-6 sm:h-32 sm:w-32" />

      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className="relative z-10 mx-auto max-w-4xl rounded-2xl border border-[#d4af63]/35 bg-[#052022]/55 px-5 py-12 shadow-[0_24px_65px_rgba(0,0,0,0.38)] backdrop-blur-sm sm:px-10 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#d4af63]/15"
        />

        <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
          Mangala Vedam
        </p>
        <h2 className="mt-2 font-script text-5xl text-[#faf5ea] sm:text-6xl">
          Family &amp; Blessings
        </h2>
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d4af63]">
          With the divine blessings of our ancestors
        </p>
        <div className="mt-4 flex justify-center">
          <LotusDivider className="h-7 w-36 opacity-85" />
        </div>

        {/* Two Arched Family Pavilions + Responsive & Medallion */}
        <div className="mt-10 grid items-center gap-6 md:grid-cols-11 md:gap-4">
          <div className="md:col-span-5">
            <FamilyCard
              roleLabel="Parents of the Groom"
              parents={groom.parents}
              city={groom.city}
              photo={groom.photo}
              alt={groom.name}
            />
          </div>

          {/* Center Ornate & Medallion (horizontal lines on mobile, vertical on desktop) */}
          <div className="flex items-center justify-center gap-3 md:col-span-1 md:flex-col md:gap-2">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4af63]/65 md:h-12 md:w-px md:bg-gradient-to-b" />
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#d4af63]/75 bg-[#072b2d] font-script text-2xl text-[#f2db9d] shadow-[0_0_20px_rgba(212,175,99,0.25)]">
              &amp;
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4af63]/65 md:h-12 md:w-px md:bg-gradient-to-t" />
          </div>

          <div className="md:col-span-5">
            <FamilyCard
              roleLabel="Parents of the Bride"
              parents={bride.parents}
              city={bride.city}
              photo={bride.photo}
              alt={bride.name}
            />
          </div>
        </div>

        <div className="my-9 flex justify-center">
          <LotusDivider className="h-9 w-44" />
        </div>

        <p className="mx-auto max-w-xl font-display text-base italic leading-relaxed text-[#faf5ea]/90">
          cordially request the honour of your esteemed presence to celebrate the auspicious
          reception of their beloved children
        </p>

        <div className="mx-auto mt-5 inline-block border-y border-[#d4af63]/45 px-6 py-3">
          <p className="antique-gold-text font-display text-3xl font-semibold tracking-wide sm:text-4xl">
            {WEDDING.groom} &amp; {WEDDING.bride}
          </p>
        </div>

        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#d4af63]">
          {WEDDING.city} · {WEDDING.dateDisplay}
        </p>

        <p className="mx-auto mt-6 max-w-xl font-tamil text-xs leading-relaxed text-[#faf5ea]/80">
          {WEDDING.familyNoteTa}
        </p>
      </motion.div>
    </section>
  );
}
