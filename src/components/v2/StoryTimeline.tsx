import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

const DECK_CARDS = [
  {
    id: 'spark',
    badge: '01 · First Spark',
    title: 'Two Paths, One Destiny',
    caption: 'A quiet glance turned into endless conversations and a promise for life.',
    image: '/images/couple-1.jpg',
    objectPosition: '50% 20%',
  },
  {
    id: 'temple',
    badge: '02 · Sacred Grace',
    title: 'Wrapped in Tradition',
    caption: 'Surrounded by timeless stone pillars and warm sunlight, every step felt like home.',
    image: '/images/couple-2.jpg',
    objectPosition: '50% 22%',
  },
  {
    id: 'forever',
    badge: '03 · Forever Begins',
    title: 'Hand in Hand Always',
    caption: 'With the blessings of our families, we step into our newest chapter.',
    image: '/images/couple-3.jpg',
    objectPosition: '50% 45%',
  },
] as const;

export function StoryTimeline() {
  const [order, setOrder] = useState<number[]>([0, 1, 2]);

  const cycleNext = () => {
    setOrder((prev) => [prev[1], prev[2], prev[0]]);
  };

  const cyclePrev = () => {
    setOrder((prev) => [prev[2], prev[0], prev[1]]);
  };

  const activeCard = DECK_CARDS[order[0]];

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#120710] px-4 py-16 text-[#fbf4e6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-[#d4a24c]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#f3d58d]">
            <Heart className="h-3.5 w-3.5 fill-[#f3d58d]/40 text-[#f3d58d]" />
            <span>Our Love Story</span>
          </p>
          <h2 className="gold-foil-text mt-2 font-display text-3xl font-bold tracking-wide sm:text-4xl">
            Moments in Time
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs italic leading-relaxed text-[#fbf4e6]/70">
            &ldquo;{WEDDING.story.quote}&rdquo;
          </p>
        </motion.div>

        {/* 3D Stacked Interactive Card Deck */}
        <div className="relative mx-auto mt-8 h-[410px] w-full max-w-[330px]">
          {[...order].reverse().map((cardIdx) => {
            const stackPos = order.indexOf(cardIdx);
            const card = DECK_CARDS[cardIdx];
            const isFront = stackPos === 0;

            return (
              <motion.div
                key={card.id}
                style={{ zIndex: 30 - stackPos * 10 }}
                animate={{
                  scale: 1 - stackPos * 0.06,
                  y: stackPos * 16,
                  rotate: stackPos === 0 ? 0 : stackPos === 1 ? 3.5 : -3.5,
                  opacity: 1 - stackPos * 0.18,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                drag={isFront ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragEnd={(_, info) => {
                  if (isFront && Math.abs(info.offset.x) > 55) {
                    cycleNext();
                  }
                }}
                className={`absolute inset-0 overflow-hidden rounded-[28px] border border-[#f3d58d]/40 bg-gradient-to-b from-[#291022] to-[#160713] shadow-[0_24px_60px_rgba(0,0,0,0.7)] ${
                  isFront ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                <div className="relative h-[74%] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{ objectPosition: card.objectPosition }}
                    className="h-full w-full select-none object-cover pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160713] via-transparent to-transparent" />
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-[#f3d58d]/45 bg-[#160713]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f3d58d] backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    {card.badge}
                  </span>
                </div>

                <div className="px-5 pt-2">
                  <h3 className="font-display text-2xl font-bold text-[#fff1c2]">
                    {card.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#fbf4e6]/80">
                    {card.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Deck Controls */}
        <div className="mx-auto mt-10 flex max-w-[330px] items-center justify-between">
          <button
            type="button"
            onClick={cyclePrev}
            aria-label="Previous photo card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f3d58d]/40 bg-[#230b1c] text-[#f3d58d] transition hover:border-[#f3d58d]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3d58d]">
              {activeCard.badge}
            </p>
            <p className="text-[10px] tracking-[0.16em] text-[#fbf4e6]/55 uppercase">
              Drag card or tap arrows
            </p>
          </div>

          <button
            type="button"
            onClick={cycleNext}
            aria-label="Next photo card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#f3d58d]/40 bg-[#230b1c] text-[#f3d58d] transition hover:border-[#f3d58d]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
