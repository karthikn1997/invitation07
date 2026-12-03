import { WEDDING } from '../../data/weddingData';
import { LotusDivider } from './HeritageMotifs';
import type { BlessingEntry } from './RsvpTealSection';

interface BlessingFinaleProps {
  blessings: BlessingEntry[];
}

export function BlessingFinale({ blessings }: BlessingFinaleProps) {
  return (
    <footer
      id="blessing"
      className="relative overflow-hidden bg-[#1c0409] px-5 py-24 text-[#faf5ea] sm:px-8"
    >
      {/* Background Photo & Deep Maroon Overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/images/blessing-bg.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#24060d]/55 via-[#1c0409]/30 to-[#130206]/65" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
            Temple Golden Scroll
          </p>
          <h2 className="mt-2 font-script text-5xl text-[#faf5ea] sm:text-6xl">
            Blessings Wall
          </h2>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-[#d4af63]">
            Sacred wishes from our cherished family and friends
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {blessings.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="border-b border-[#d4af63]/25 pb-5"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-lg font-semibold text-[#f2db9d]">
                  {item.name}
                </p>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d4af63]">
                  {item.side}
                </span>
              </div>
              <p className="mt-2 font-display text-base italic text-[#faf5ea]/85">
                &ldquo;{item.message}&rdquo;
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center text-center">
          <LotusDivider className="h-9 w-44" />
          <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#f2db9d]">
            Loka Samastha Sukhino Bhavanthu
          </p>
          <p className="mt-2 text-xs text-[#faf5ea]/75">
            Thank you for being a part of our sacred union.
          </p>
          <p className="mt-5 font-script text-3xl text-[#f2db9d]">
            {WEDDING.groom} &amp; {WEDDING.bride}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#d4af63]">
            {WEDDING.dateShort} · {WEDDING.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
