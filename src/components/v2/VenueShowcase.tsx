import React from 'react';
import { motion } from 'motion/react';
import { Navigation } from 'lucide-react';
import { WEDDING } from '../../data/weddingData';

export const VenueShowcase: React.FC = () => {
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(WEDDING.venue.mapQuery)}&z=15&output=embed`;

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="bg-[#FAF7F2] px-5 py-20 text-[#1B1816] sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="font-[var(--font-sans)] text-xs font-semibold uppercase tracking-[0.3em] text-[#9C4A36]">
            Location &amp; Directions
          </p>
          <h2
            id="venue-heading"
            className="mt-3 font-[var(--font-display)] text-[clamp(2.2rem,6vw,3.4rem)] font-medium"
          >
            The Wedding Mahal
          </h2>
        </div>

        <div className="mt-10 grid overflow-hidden rounded-3xl border border-[#C8A25A]/45 bg-white shadow-xl md:grid-cols-2">
          {/* Animated Opening Temple Doors Revealing Venue Photo */}
          <div
            style={{ perspective: '1000px' }}
            className="relative aspect-[4/3] w-full overflow-hidden bg-[#2b140d] md:aspect-auto"
          >
            <img
              src={WEDDING.venue.photo}
              alt={WEDDING.venue.nameTa}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <motion.span
              aria-hidden="true"
              initial={{ rotateY: 0 }}
              whileInView={{ rotateY: -105 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ transformOrigin: 'left center' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#C8A25A]/70 bg-gradient-to-r from-[#4b1210] to-[#6b1a16]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ rotateY: 0 }}
              whileInView={{ rotateY: 105 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{ transformOrigin: 'right center' }}
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#C8A25A]/70 bg-gradient-to-l from-[#4b1210] to-[#6b1a16]"
            />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10">
            <h3 lang="ta" className="font-[var(--font-tamil)] text-xl font-semibold text-[#1B1816]">
              {WEDDING.venue.nameTa}
            </h3>
            <address className="mt-2 not-italic font-[var(--font-tamil)] text-sm text-[#5C4E44]">
              {WEDDING.venue.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>

            <a
              href={WEDDING.venue.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="shimmer-btn relative mt-6 inline-flex w-fit items-center gap-2 overflow-hidden rounded-full bg-[#1F2E25] px-6 py-3 font-[var(--font-sans)] text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] shadow-md transition hover:bg-[#9C4A36]"
            >
              <Navigation className="h-4 w-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-[#C8A25A]/35 bg-[#EFE7DA] shadow-sm">
          <iframe
            title={`Map showing ${WEDDING.venue.nameTa}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-64 w-full border-0 sm:h-72"
          />
        </div>
      </div>
    </section>
  );
};
