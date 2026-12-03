import React from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, MapPin, Clock, Ticket } from 'lucide-react';
import { WEDDING, buildCalendarUrl } from '../../data/weddingData';

export const CelebrationBento: React.FC = () => {
  return (
    <section
      id="celebration"
      aria-labelledby="welcome-heading"
      className="bg-[#EFE7DA] px-5 py-20 text-[#1B1816] sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, filter: 'blur(6px)', y: 18 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-[var(--font-sans)] text-xs font-semibold uppercase tracking-[0.3em] text-[#9C4A36]">
            Royal Wedding Pass
          </p>
          <h2
            id="welcome-heading"
            className="mt-3 font-[var(--font-display)] text-[clamp(2.1rem,6vw,3.4rem)] font-medium"
          >
            Save the Date
          </h2>
          <p lang="ta" className="mx-auto mt-3 max-w-xl font-[var(--font-tamil)] text-sm text-[#4A3F37]">
            {WEDDING.events.introTa}
          </p>
        </motion.div>

        {/* Luxury Perforated Wedding Ticket Stub */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotateX: 8 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
          className="relative mt-10 overflow-hidden rounded-3xl border border-[#C8A25A]/60 bg-[#FAF7F2] shadow-[0_26px_55px_-20px_rgba(60,30,12,0.3)]"
        >
          {/* Top Maroon Ticket Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#6b1514] via-[#831c1a] to-[#5a1010] px-6 py-4 text-[#FAF7F2]">
            <div className="flex items-center gap-2">
              <Ticket className="h-4 w-4 text-[#F2D8A7]" />
              <span className="font-[var(--font-sans)] text-[10px] font-bold uppercase tracking-[0.24em] text-[#F2D8A7]">
                Admit With Love
              </span>
            </div>
            <span className="font-[var(--font-sans)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FAF7F2]/85">
              #ManiWedsDharsana
            </span>
          </div>

          {/* Ticket Body */}
          <div className="grid gap-6 p-6 sm:grid-cols-2 sm:p-8">
            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9C4A36]/12 text-[#9C4A36]">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="font-[var(--font-sans)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A6B5D]">
                  Date &amp; Time
                </p>
                <p className="mt-1 font-[var(--font-display)] text-lg font-semibold text-[#1B1816]">
                  {WEDDING.dateDisplay}
                </p>
                <p className="font-[var(--font-display)] text-base italic text-[#5C4E44]">
                  {WEDDING.timeDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1F2E25]/12 text-[#1F2E25]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-[var(--font-sans)] text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A6B5D]">
                  Venue
                </p>
                <p lang="ta" className="mt-1 font-[var(--font-tamil)] text-base font-semibold text-[#1B1816]">
                  {WEDDING.venue.nameTa}
                </p>
                <p lang="ta" className="font-[var(--font-tamil)] text-xs text-[#5C4E44]">
                  {WEDDING.venue.addressLines.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Perforated Tear Line with Side Notches */}
          <div className="relative flex items-center px-4">
            <span className=" -ml-7 h-6 w-6 rounded-full bg-[#EFE7DA]" aria-hidden="true" />
            <div className="w-full border-t-2 border-dashed border-[#C8A25A]/50" />
            <span className="-mr-7 h-6 w-6 rounded-full bg-[#EFE7DA]" aria-hidden="true" />
          </div>

          {/* Ticket Footer Stub */}
          <div className="flex flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row sm:px-8">
            <div className="text-center sm:text-left">
              <p className="font-[var(--font-display)] text-lg font-semibold text-[#6b1514]">
                {WEDDING.groom} &amp; {WEDDING.bride}
              </p>
              <p className="font-[var(--font-sans)] text-[10px] uppercase tracking-[0.2em] text-[#7A6B5D]">
                Dindigul · Tamil Nadu
              </p>
            </div>

            <motion.a
              href={buildCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="shimmer-btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#1F2E25] px-5 py-2.5 font-[var(--font-sans)] text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-md transition hover:bg-[#9C4A36]"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>Save to Calendar</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
