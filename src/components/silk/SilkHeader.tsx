import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Share2, Volume2, VolumeX } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

interface SilkHeaderProps {
  audioRequested: boolean;
}

export function SilkHeader({ audioRequested }: SilkHeaderProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!audioRequested || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [audioRequested]);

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
      text: `With the blessings of our families — ${WEDDING.groom} & ${WEDDING.bride} Wedding Reception on ${WEDDING.dateDisplay} in ${WEDDING.city}.`,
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

  return (
    <>
      <audio ref={audioRef} src={WEDDING.musicSrc} loop preload="none" />

      <header className="fixed inset-x-0 top-0 z-40 border-b border-[#d4af63]/25 bg-[#1e040b]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <a href="#hero" className="flex items-center gap-2.5 focus:outline-none">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af63]/70 bg-[#5c1220] font-display text-sm font-semibold text-[#f2db9d]">
              A&amp;N
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-semibold tracking-wide text-[#faf5ea]">
                Aravind &amp; Nivetha
              </p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4af63]">
                {WEDDING.dateShort} · {WEDDING.city}
              </p>
            </div>
          </a>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#d4af63]/55 bg-[#2c0711] px-3 text-xs font-medium text-[#f2db9d] transition hover:border-[#f2db9d]"
            >
              {isPlaying ? (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#f2db9d]" />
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
                        className="w-0.5 rounded-full bg-[#f2db9d]"
                      />
                    ))}
                  </span>
                </>
              ) : (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#d4af63]" />
                  <span className="text-[11px] text-[#f2db9d]">Music</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share invitation"
              className="flex h-9 items-center gap-1.5 rounded-full border border-[#d4af63]/60 bg-[#5c1220] px-3 text-xs font-medium text-[#faf5ea] transition hover:bg-[#3a0a13]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#f2db9d]" />
                  <span className="text-[11px] text-[#f2db9d]">Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[#f2db9d]" />
                  <span className="text-[11px]">Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
