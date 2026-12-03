import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Send } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';
import { LUXURY_EASE } from './MotionSystem';

export interface BlessingEntry {
  name: string;
  side: string;
  message: string;
}

interface RsvpTealSectionProps {
  onAddBlessing: (entry: BlessingEntry) => void;
}

export function RsvpTealSection({ onAddBlessing }: RsvpTealSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [attendees, setAttendees] = useState('2');
  const [attending, setAttending] = useState<'YES, JOYFULLY' | 'REGRETFULLY NO'>('YES, JOYFULLY');
  const [side, setSide] = useState<"GROOM'S FAMILY" | "BRIDE'S FAMILY" | 'MUTUAL FRIEND'>(
    'MUTUAL FRIEND'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = guestName.trim() || 'A Loving Guest';
    const cleanMsg =
      message.trim() || 'Wishing you both a lifetime of love, grace, and joy!';

    onAddBlessing({ name: cleanName, side, message: cleanMsg });
    setSubmitted(true);

    try {
      confetti({
        particleCount: 65,
        spread: 85,
        origin: { y: 0.7 },
        colors: ['#F2DB9D', '#D4AF63', '#0B3E41', '#FAF5EA'],
      });
    } catch {
      // Ignore
    }

    const waText = `Wedding Reception RSVP · ${WEDDING.groom} & ${WEDDING.bride}\n\nName: ${cleanName}\nAttending: ${attending} (${attendees} Guests)\nSide: ${side}\nBlessings: ${cleanMsg}`;
    window.open(
      `https://wa.me/${WEDDING.whatsappNumber}?text=${encodeURIComponent(waText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-gradient-to-b from-[#072b2d] via-[#0b3e41] to-[#07292b] px-5 py-24 text-[#faf5ea] sm:px-8"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#f2db9d]">
            R.S.V.P
          </p>
          <h2 className="mt-2 font-script text-5xl text-[#faf5ea] sm:text-6xl">
            Join Us In Celebration
          </h2>
          <p className="mx-auto mt-3 max-w-md font-display text-base italic text-[#f2db9d]/90">
            &ldquo;We would be honoured to celebrate this beautiful journey with your presence.&rdquo;
          </p>
        </div>

        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: LUXURY_EASE }}
          className="mt-10 rounded-xl border border-[#d4af63]/35 bg-[#052022]/75 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-9"
        >
          {submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#d4af63] bg-[#0b3e41] text-xl text-[#f2db9d]">
                ✦
              </span>
              <h3 className="mt-4 font-display text-3xl font-semibold tracking-wide text-[#f2db9d]">
                DHANYAVADHAM!
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#faf5ea]/85">
                Response Received Joyfully
              </p>
              <p className="mx-auto mt-4 max-w-md font-display text-base italic text-[#faf5ea]/80">
                Your presence and blessings are inscribed into the sacred scrolls of our
                celebration. We look forward to welcoming you in {WEDDING.city}!
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]"
                >
                  Guest Full Name
                </label>
                <input
                  id="rsvp-guest-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Karthik & Family"
                  className="mt-2 w-full rounded-lg border border-[#d4af63]/35 bg-[#072b2d]/70 px-4 py-3 text-sm text-[#faf5ea] placeholder:text-[#faf5ea]/40 focus:border-[#f2db9d] focus:outline-none"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-attendees"
                    className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]"
                  >
                    Number of Attendees
                  </label>
                  <select
                    id="rsvp-attendees"
                    value={attendees}
                    onChange={(e) => setAttendees(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#d4af63]/35 bg-[#072b2d] px-4 py-3 text-sm text-[#faf5ea] focus:border-[#f2db9d] focus:outline-none"
                  >
                    {['1', '2', '3', '4', '5+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]">
                    Are You Attending?
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {(['YES, JOYFULLY', 'REGRETFULLY NO'] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAttending(opt)}
                        className={`rounded-lg border px-2 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] transition ${
                          attending === opt
                            ? 'border-[#f2db9d] bg-[#d4af63] text-[#052022]'
                            : 'border-[#d4af63]/35 text-[#faf5ea]/75 hover:border-[#d4af63]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]">
                  Whose Side Do You Represent?
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["GROOM'S FAMILY", "BRIDE'S FAMILY", 'MUTUAL FRIEND'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSide(opt)}
                      className={`rounded-lg border px-2 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition ${
                        side === opt
                          ? 'border-[#f2db9d] bg-[#d4af63] text-[#052022]'
                          : 'border-[#d4af63]/35 text-[#faf5ea]/75 hover:border-[#d4af63]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="rsvp-msg"
                  className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#f2db9d]"
                >
                  Message of Blessing
                </label>
                <textarea
                  id="rsvp-msg"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Write your loving blessings and wishes for ${WEDDING.groom} & ${WEDDING.bride}...`}
                  className="mt-2 w-full rounded-lg border border-[#d4af63]/35 bg-[#072b2d]/70 px-4 py-3 text-sm text-[#faf5ea] placeholder:text-[#faf5ea]/40 focus:border-[#f2db9d] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="shimmer-btn inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#d4af63] via-[#f2db9d] to-[#d4af63] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.24em] text-[#052022] shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition hover:brightness-105"
              >
                <span>Submit Response</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
