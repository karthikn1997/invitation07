import { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Heart, MessageCircle, Minus, Plus, Send } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

const QUICK_WISHES = [
  'Wishing you both a lifetime of love & joy!',
  'Can’t wait to celebrate with you in Dindigul!',
  'Hearty congratulations Manikandan & Dharsana!',
] as const;

export function RsvpAndFooter() {
  const [name, setName] = useState('');
  const [guests, setGuests] = useState(2);
  const [wish, setWish] = useState<string>(QUICK_WISHES[0]);
  const [submitted, setSubmitted] = useState(false);
  const [blessingsCount, setBlessingsCount] = useState(108);

  const handleTapLove = () => {
    setBlessingsCount((c) => c + 1);
    try {
      confetti({
        particleCount: 28,
        spread: 55,
        origin: { y: 0.68 },
        colors: ['#f3d58d', '#d4a24c', '#e89ca8', '#fff1c2'],
      });
    } catch {
      // Ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guestName = name.trim() || 'A Loving Guest';
    const message = `Warm Wedding Wishes for ${WEDDING.groom} & ${WEDDING.bride}!\n\nFrom: ${guestName}\nGuests Attending: ${guests}\nBlessing: ${wish}`;
    const whatsappUrl = `https://wa.me/${WEDDING.whatsappNumber}?text=${encodeURIComponent(message)}`;

    setSubmitted(true);
    try {
      confetti({
        particleCount: 55,
        spread: 75,
        origin: { y: 0.7 },
        colors: ['#f3d58d', '#d4a24c', '#fff1c2'],
      });
    } catch {
      // Ignore
    }
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      id="rsvp"
      className="relative overflow-hidden bg-[#180915] px-4 pb-28 pt-16 text-[#fbf4e6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#d4a24c]/12 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]">
            RSVP &amp; Blessings
          </p>
          <h2 className="gold-foil-text mt-2 font-display text-3xl font-bold tracking-wide sm:text-4xl">
            Send Your Wishes
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs text-[#fbf4e6]/70">
            Shower the couple with your love and let us know you&rsquo;re celebrating with us.
          </p>

          {/* Interactive Blessing Heart Burst */}
          <motion.button
            type="button"
            onClick={handleTapLove}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#f3d58d]/45 bg-[#291022] px-5 py-2.5 text-xs font-semibold text-[#f3d58d] shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
          >
            <Heart className="h-4 w-4 fill-[#e89ca8] text-[#e89ca8]" />
            <span>Tap to Bless the Couple</span>
            <span className="rounded-full bg-[#f3d58d]/20 px-2 py-0.5 text-[11px] font-bold text-[#fff1c2]">
              {blessingsCount}
            </span>
          </motion.button>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-7 space-y-5 rounded-[28px] border border-[#f3d58d]/35 bg-[#230b1c]/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          <div>
            <label
              htmlFor="guest-name"
              className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3d58d]"
            >
              Your Name
            </label>
            <input
              id="guest-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik & Family"
              className="mt-2 w-full rounded-2xl border border-[#f3d58d]/25 bg-[#140611]/85 px-4 py-3 text-sm text-[#fbf4e6] placeholder:text-[#fbf4e6]/35 focus:border-[#f3d58d] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#f3d58d]/25 bg-[#140611]/65 px-4 py-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3d58d]">
                Guests Attending
              </p>
              <p className="text-xs text-[#fbf4e6]/60">Including yourself</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease guests"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f3d58d]/35 bg-[#230b1c] text-[#f3d58d]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-5 text-center font-display text-xl font-bold text-[#fbf4e6]">
                {guests}
              </span>
              <button
                type="button"
                aria-label="Increase guests"
                onClick={() => setGuests((g) => Math.min(8, g + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f3d58d]/35 bg-[#230b1c] text-[#f3d58d]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f3d58d]">
              Tap a Quick Blessing
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {QUICK_WISHES.map((chip) => {
                const active = wish === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setWish(chip)}
                    className={`rounded-full px-3.5 py-1.5 text-left text-xs transition ${
                      active
                        ? 'bg-gradient-to-r from-[#d4a24c] to-[#f3d58d] font-semibold text-[#160713]'
                        : 'border border-[#f3d58d]/25 bg-[#140611]/65 text-[#fbf4e6]/80 hover:border-[#f3d58d]/60'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <textarea
              rows={2}
              value={wish}
              onChange={(e) => setWish(e.target.value)}
              aria-label="Your blessing message"
              className="mt-3 w-full rounded-2xl border border-[#f3d58d]/25 bg-[#140611]/85 px-4 py-3 text-sm text-[#fbf4e6] focus:border-[#f3d58d] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="shimmer-btn flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#c68b33] via-[#f3d58d] to-[#c68b33] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#160713] shadow-[0_10px_30px_rgba(212,162,76,0.35)]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{submitted ? 'Send Another Wish' : 'Send via WhatsApp'}</span>
            <Send className="h-3.5 w-3.5" />
          </button>
        </motion.form>

        {/* Royal Footer */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-[#f3d58d]">
            <span className="h-px w-8 bg-[#f3d58d]/45" />
            <Heart className="h-3.5 w-3.5 fill-[#f3d58d]/45" />
            <span className="h-px w-8 bg-[#f3d58d]/45" />
          </div>
          <p className="gold-foil-text mt-3 font-display text-2xl font-bold">
            {WEDDING.groom} &amp; {WEDDING.bride}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[#f3d58d]/80">
            {WEDDING.dateShort} · {WEDDING.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
