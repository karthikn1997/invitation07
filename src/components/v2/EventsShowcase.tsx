import React from 'react';
import { motion } from 'motion/react';
import { Music, Utensils, Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

const HIGHLIGHTS = [
  {
    icon: Sparkles,
    time: '6:00 PM',
    title: 'Welcome & Blessings',
    desc: 'Traditional welcome & warm greetings with family and friends.',
  },
  {
    icon: Music,
    time: '7:00 PM',
    title: 'Melodies & Portraits',
    desc: 'Live celebration music and joyful evening moments together.',
  },
  {
    icon: Utensils,
    time: '7:30 PM',
    title: 'அறுசுவை விருந்து',
    desc: 'Traditional Dindigul dinner feast served with love.',
  },
];

export const EventsShowcase: React.FC = () => {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative overflow-hidden bg-gradient-to-b from-[#5E1A16] via-[#47110E] to-[#320A08] px-5 py-20 text-[#FAF7F2] sm:py-28"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="font-[var(--font-sans)] text-xs font-semibold uppercase tracking-[0.3em] text-[#F2D8A7]">
            Evening Schedule
          </p>
          <h2
            id="events-heading"
            className="mt-3 font-[var(--font-display)] text-[clamp(2.1rem,6vw,3.4rem)] font-medium text-[#FFF8EB]"
          >
            {WEDDING.events.receptionTitleEn}
          </h2>
          <p lang="ta" className="mt-2 font-[var(--font-tamil)] text-sm text-[#F2D8A7]/90">
            {WEDDING.events.receptionTitleTa}
          </p>
        </div>

        {/* Glowing Lantern Vertical Ribbon Timeline */}
        <ol className="relative mt-12 space-y-6 pl-9">
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 left-3.5 top-4 w-px origin-top bg-gradient-to-b from-transparent via-[#F2D8A7]/70 to-transparent"
          />

          {HIGHLIGHTS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.14 * i }}
                className="relative rounded-2xl border border-[#F2D8A7]/25 bg-[#2A0806]/65 p-5 shadow-lg backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[34px] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#FFF2CB] bg-gradient-to-br from-[#FAE6B0] to-[#C8963E] text-[#320A08] shadow-[0_0_14px_rgba(242,216,167,0.6)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <span className="font-[var(--font-sans)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#F2D8A7]">
                  {item.time}
                </span>
                <h3 className="mt-1 font-[var(--font-display)] text-xl font-semibold text-[#FFF8EB]">
                  {item.title}
                </h3>
                <p className="mt-1.5 font-[var(--font-display)] text-base leading-relaxed text-[#FAF7F2]/80">
                  {item.desc}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
