import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const TraditionalAudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const [volume, setVolume] = useState<number>(0.4);

  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
      masterGainRef.current = audioCtxRef.current.createGain();
      masterGainRef.current.gain.value = volume;
      masterGainRef.current.connect(audioCtxRef.current.destination);
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playNote = (frequency: number, duration: number, type: OscillatorType = 'triangle') => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Warm harmonics for nadaswaram/shehnai tone
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Envelope for traditional acoustic swell
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + duration * 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(masterGainRef.current);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  };

  // Tanpura drone (Sa - Pa - Sa)
  const startDrone = () => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;

    const droneNotes = [130.81, 196.00, 261.63]; // C3, G3, C4
    droneNotes.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(masterGainRef.current!);
      osc.start();
    });
  };

  const startMangalaMusic = () => {
    initAudio();
    startDrone();

    // Mohanam / Kalyani auspicious raga scale (Sa, Ri2, Ga3, Pa, Dha2, Sa')
    // Frequencies around C4: C=261.6, D=293.7, E=329.6, G=392.0, A=440.0, C5=523.3
    const melody = [
      { note: 261.63, len: 0.6 },
      { note: 293.66, len: 0.6 },
      { note: 329.63, len: 0.8 },
      { note: 392.00, len: 0.9 },
      { note: 329.63, len: 0.6 },
      { note: 440.00, len: 0.8 },
      { note: 523.25, len: 1.2 },
      { note: 440.00, len: 0.6 },
      { note: 392.00, len: 0.7 },
      { note: 329.63, len: 0.7 },
      { note: 293.66, len: 0.7 },
      { note: 261.63, len: 1.4 },
    ];

    let noteIdx = 0;
    const playNext = () => {
      const item = melody[noteIdx];
      playNote(item.note, item.len, 'sawtooth');
      noteIdx = (noteIdx + 1) % melody.length;
    };

    playNext();
    intervalRef.current = window.setInterval(playNext, 750);
  };

  const stopMusic = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic();
      setIsPlaying(false);
    } else {
      startMangalaMusic();
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (masterGainRef.current) {
      masterGainRef.current.gain.value = val;
    }
  };

  useEffect(() => {
    return () => {
      stopMusic();
    };
  }, []);

  return (
    <div className="fixed top-4 right-4 z-40 flex items-center gap-2 bg-[#800020]/90 backdrop-blur-md border border-[#D4AF37] px-3 py-1.5 rounded-full shadow-lg text-[#FEF08A]">
      <button
        onClick={toggleMusic}
        className="flex items-center gap-2 text-xs sm:text-sm font-serif hover:text-white transition-colors cursor-pointer"
        title={isPlaying ? "நாதஸ்வரத்தை நிறுத்த / Pause music" : "மங்கள வாத்தியம் இசைக்க / Play Mangala Vathiyam"}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline">நாதஸ்வரம்</span>
            {/* Animated equalizer bars */}
            <span className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 bg-amber-300 rounded-full h-full animate-[pulse_0.4s_infinite]" />
              <span className="w-0.5 bg-amber-300 rounded-full h-2/3 animate-[pulse_0.6s_infinite]" />
              <span className="w-0.5 bg-amber-300 rounded-full h-4/5 animate-[pulse_0.5s_infinite]" />
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-amber-200/70" />
            <span className="hidden sm:inline">மங்கள வாத்தியம்</span>
            <Music className="w-3.5 h-3.5 opacity-60" />
          </>
        )}
      </button>

      {isPlaying && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolumeChange}
          aria-label="ஒலி அளவு / Volume"
          className="w-12 sm:w-16 h-1 accent-amber-300 cursor-pointer hidden sm:inline-block"
        />
      )}
    </div>
  );
};
