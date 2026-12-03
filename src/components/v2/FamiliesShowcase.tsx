import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MapPin, Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { MandalaOrnament } from './MandalaOrnament';

export function FamiliesShowcase() {
  const [selectedIndex, setSelectedIndex] = useState<0 | 1>(0);
  const member = WEDDING.families[selectedIndex];

  return (
    <section
      id="families"
      className="relative overflow-hidden bg-[#120710] px-4 py-16 text-[#fbf4e6]"
    >
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]">
            With the Blessings of
          </p>
          <h2 className="gold-foil-text mt-2 font-display text-3xl font-bold tracking-wide sm:text-4xl">
            Our Families
          </h2>
        </motion.div>

        {/* Toggle Switch */}
        <div
          role="tablist"
          aria-label="Choose family"
          className="mx-auto mt-7 grid max-w-xs grid-cols-2 gap-1.5 rounded-full border border-[#f3d58d]/30 bg-[#230b1c] p-1.5"
        >
          {(['Groom', 'Bride'] as const).map((label, idx) => {
            const active = selectedIndex === idx;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedIndex(idx as 0 | 1)}
                className={`relative rounded-full py-2.5 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                  active ? 'text-[#160713]' : 'text-[#fbf4e6]/75 hover:text-[#fbf4e6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="familyTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4a24c] via-[#f3d58d] to-[#d4a24c]"
                  />
                )}
                <span className="relative z-10">{label}&rsquo;s Side</span>
              </button>
            );
          })}
        </div>

        {/* Portrait & Family Card (No Parents' Photos) */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={member.name}
              initial={{ opacity: 0, rotateY: -12, scale: 0.96 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1 }}
              exit={{ opacity: 0, rotateY: 12, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[28px] border border-[#f3d58d]/35 bg-gradient-to-b from-[#291022] to-[#160713] p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
            >
              {/* Rotating Mandala behind portrait */}
              <div className="relative mx-auto flex h-44 w-44 items-center justify-center">
                <MandalaOrnament
                  reverse
                  className="pointer-events-none absolute inset-0 h-44 w-44 opacity-60"
                />
                <div className="relative z-10 h-32 w-32 overflow-hidden rounded-full border-2 border-[#f3d58d]/75 p-1 shadow-[0_0_30px_rgba(243,213,141,0.3)]">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                </div>
              </div>

              <p className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d58d]">
                <Sparkles className="h-3 w-3" />
                {member.role}
              </p>

              <h3 className="gold-foil-text mt-1 font-display text-3xl font-bold">
                {member.name}
              </h3>
              <p className="mt-0.5 text-xs tracking-wider text-[#f3d58d]/90">{member.degree}</p>

              <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-[#f3d58d]/40 to-transparent" />

              <p className="font-tamil text-xs text-[#f3d58d]">{member.relation}</p>
              <p className="mt-1.5 font-tamil text-lg font-semibold text-[#fbf4e6]">
                {member.parents}
              </p>
              <p className="mt-1.5 inline-flex items-center justify-center gap-1.5 font-tamil text-xs text-[#fbf4e6]/75">
                <MapPin className="h-3.5 w-3.5 text-[#f3d58d]" />
                {member.city}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Family Blessing Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-6 rounded-2xl border border-[#f3d58d]/20 bg-[#230b1c]/65 px-5 py-4 text-center"
        >
          <p className="font-tamil text-xs leading-relaxed text-[#fbf4e6]/80">
            {WEDDING.familyNoteTa}
          </p>
          <p className="mt-2 font-script text-2xl text-[#f3d58d]">{WEDDING.familySignature}</p>
        </motion.div>
      </div>
    </section>
  );
}
