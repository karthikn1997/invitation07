import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Share2, Volume2, VolumeX } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

interface FloatingChromeProps {
  audioStarted: boolean;
}

const NAV_ITEMS = [
  { id: 'story', label: 'Story' },
  { id: 'celebration', label: 'Events' },
  { id: 'families', label: 'Families' },
  { id: 'rsvp', label: 'RSVP' },
] as const;

export function FloatingChrome({ audioStarted }: FloatingChromeProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState<string>('story');

  useEffect(() => {
    if (!audioStarted || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [audioStarted]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const toggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `${WEDDING.groom} & ${WEDDING.bride} — Wedding Reception`,
      text: `You are warmly invited to the Wedding Reception of ${WEDDING.groom} & ${WEDDING.bride} on ${WEDDING.dateDisplay} in ${WEDDING.city}.`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      // Cancelled
    }
  };

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <audio ref={audioRef} src={WEDDING.musicSrc} loop preload="auto" />

      {/* Top Royal Header Bar */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#f3d58d]/20 bg-[#140712]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <a href="#hero" className="flex items-center gap-2.5 focus:outline-none">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f3d58d]/50 bg-gradient-to-br from-[#2b0f23] to-[#160713] font-display text-sm font-bold text-[#f3d58d] shadow-[0_0_15px_rgba(243,213,141,0.2)]">
              M&amp;D
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#fbf4e6]">
                20 Nov 2026
              </p>
              <p className="text-[10px] tracking-[0.16em] text-[#f3d58d]/85 uppercase">
                {WEDDING.city}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isPlaying ? 'Pause music' : 'Play music'}
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#f3d58d]/30 bg-[#230b1c]/90 px-3 text-xs font-medium text-[#fbf4e6] transition hover:border-[#f3d58d]/70"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#f3d58d]" />
                  <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                    {[0, 1, 2].map((bar) => (
                      <motion.span
                        key={bar}
                        animate={{ height: ['35%', '100%', '45%'] }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                          delay: bar * 0.16,
                          ease: 'easeInOut',
                        }}
                        className="w-0.5 rounded-full bg-[#f3d58d]"
                      />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#f3d58d]/70" />
                  <span className="text-[11px] text-[#fbf4e6]/80">Music</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share invitation"
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#f3d58d]/30 bg-[#230b1c]/90 px-3 text-xs font-medium text-[#fbf4e6] transition hover:border-[#f3d58d]/70"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-[11px] text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[#f3d58d]" />
                  <span className="text-[11px]">Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Floating Pill Dock */}
      <nav
        aria-label="Section Navigation"
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2"
      >
        <div className="flex items-center gap-1 rounded-full border border-[#f3d58d]/30 bg-[#200a1a]/92 p-1.5 shadow-[0_14px_45px_rgba(0,0,0,0.75)] backdrop-blur-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`relative rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors ${
                  isActive ? 'text-[#160713]' : 'text-[#fbf4e6]/75 hover:text-[#fbf4e6]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dockActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4a24c] via-[#f3d58d] to-[#d4a24c]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#f3d58d]/40 bg-[#200a1a] px-4 py-1.5 text-xs text-[#f3d58d] shadow-lg"
          >
            Invitation link copied
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
