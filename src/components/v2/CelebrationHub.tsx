import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarPlus, Clock, ExternalLink, MapPin, Music, Sparkles, Utensils } from 'lucide-react';
import { WEDDING, buildCalendarUrl } from '../../data/weddingData';

type TabKey = 'pass' | 'schedule' | 'venue';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'pass', label: 'Save the Date' },
  { key: 'schedule', label: 'Evening Flow' },
  { key: 'venue', label: 'Venue & Map' },
];

const SCHEDULE_ITEMS = [
  {
    time: '6:00 PM',
    title: 'Welcome & Nadaswaram',
    subtitle: 'Traditional reception welcome & warm greetings',
    icon: Music,
  },
  {
    time: '7:00 PM',
    title: 'Couple Grand Entry',
    subtitle: 'Celebrating S. Manikandan & A. Dharsana on stage',
    icon: Sparkles,
  },
  {
    time: '8:00 PM',
    title: 'Feast & Blessings',
    subtitle: 'அறுசுவை இரவு விருந்து & family photographs',
    icon: Utensils,
  },
  {
    time: '9:30 PM',
    title: 'Music & Memories',
    subtitle: 'Heartfelt wishes and joyful evening farewell',
    icon: Clock,
  },
];

export function CelebrationHub() {
  const [activeTab, setActiveTab] = useState<TabKey>('pass');

  return (
    <section
      id="celebration"
      className="relative overflow-hidden bg-[#180915] px-4 py-16 text-[#fbf4e6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#d4a24c]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]">
            The Celebration
          </p>
          <h2 className="gold-foil-text mt-2 font-display text-3xl font-bold tracking-wide sm:text-4xl">
            Reception &amp; Venue
          </h2>
          <p className="mx-auto mt-2 max-w-md font-tamil text-xs leading-relaxed text-[#fbf4e6]/75">
            {WEDDING.events.introTa}
          </p>
        </motion.div>

        {/* Accessible Tablist */}
        <div
          role="tablist"
          aria-label="Celebration details"
          className="mt-7 grid grid-cols-3 gap-1.5 rounded-full border border-[#f3d58d]/30 bg-[#230b1c] p-1.5"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={isSelected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`relative rounded-full py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  isSelected ? 'text-[#160713]' : 'text-[#fbf4e6]/75 hover:text-[#fbf4e6]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="celebrationTabPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4a24c] via-[#f3d58d] to-[#d4a24c]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {activeTab === 'pass' && (
              <motion.div
                key="pass"
                role="tabpanel"
                id="panel-pass"
                aria-labelledby="tab-pass"
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-[28px] border border-[#f3d58d]/45 bg-gradient-to-br from-[#2b1024] via-[#1f0a1a] to-[#140611] p-6 shadow-[0_24px_65px_rgba(0,0,0,0.65)]"
              >
                {/* Ticket Side Notches */}
                <span
                  aria-hidden="true"
                  className="absolute -left-3.5 top-24 h-7 w-7 rounded-full border-r border-[#f3d58d]/35 bg-[#180915]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-3.5 top-24 h-7 w-7 rounded-full border-l border-[#f3d58d]/35 bg-[#180915]"
                />

                <div className="flex items-center justify-between border-b border-dashed border-[#f3d58d]/35 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#f3d58d]">
                      Royal Reception Pass
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#fff1c2]">
                      {WEDDING.dateDisplay}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#f3d58d]/45 bg-[#140611]/80 px-3 py-1 text-xs font-semibold text-[#f3d58d]">
                    {WEDDING.timeDisplay}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-[#f3d58d]/25 bg-[#140611]/65 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f3d58d]">
                      Venue
                    </p>
                    <p className="mt-1 font-tamil text-base font-semibold leading-snug text-[#fbf4e6]">
                      {WEDDING.venue.nameTa}
                    </p>
                    <p className="mt-1 font-tamil text-xs text-[#fbf4e6]/75">
                      {WEDDING.venue.addressLines.join(', ')}
                    </p>
                  </div>

                  <p className="font-tamil text-xs leading-relaxed text-[#fbf4e6]/80">
                    {WEDDING.events.receptionTextTa}
                  </p>

                  <a
                    href={buildCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c68b33] via-[#f3d58d] to-[#c68b33] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#160713] shadow-[0_10px_30px_rgba(212,162,76,0.35)]"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    <span>Add to Google Calendar</span>
                  </a>
                </div>
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div
                key="schedule"
                role="tabpanel"
                id="panel-schedule"
                aria-labelledby="tab-schedule"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative space-y-3 pl-5"
              >
                {/* Glowing Golden Thread */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-6 left-2 top-6 w-0.5 bg-gradient-to-b from-[#f3d58d] via-[#d4a24c]/50 to-transparent"
                />

                {SCHEDULE_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.time}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      className="relative flex items-start gap-4 rounded-2xl border border-[#f3d58d]/25 bg-[#230b1c]/90 p-4"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -left-[18px] top-6 h-3 w-3 rounded-full border-2 border-[#180915] bg-[#f3d58d] shadow-[0_0_10px_#f3d58d]"
                      />
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#f3d58d]/35 bg-[#140611] text-[#f3d58d]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3d58d]">
                          {item.time}
                        </span>
                        <h3 className="mt-0.5 font-display text-xl font-bold text-[#fff1c2]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#fbf4e6]/75">{item.subtitle}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {activeTab === 'venue' && (
              <motion.div
                key="venue"
                role="tabpanel"
                id="panel-venue"
                aria-labelledby="tab-venue"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden rounded-[28px] border border-[#f3d58d]/35 bg-[#230b1c]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={WEDDING.venue.photo}
                    alt={WEDDING.venue.nameTa}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#230b1c] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#f3d58d]/45 bg-[#140611]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f3d58d] backdrop-blur-md">
                    <span className="h-2 w-2 animate-ping rounded-full bg-[#f3d58d]" />
                    {WEDDING.city}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-tamil text-lg font-semibold leading-snug text-[#fff1c2]">
                    {WEDDING.venue.nameTa}
                  </h3>
                  <p className="mt-1 font-tamil text-xs text-[#fbf4e6]/75">
                    {WEDDING.venue.addressLines.join(' · ')}
                  </p>

                  <a
                    href={WEDDING.venue.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shimmer-btn mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c68b33] via-[#f3d58d] to-[#c68b33] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#160713]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
