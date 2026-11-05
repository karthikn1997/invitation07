import React from 'react';
import { Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { KolamDivider } from './KolamDivider';

interface WeddingEvent {
  id: string;
  titleTamil: string;
  titleEnglish: string;
  dateTamil: string;
  dateEnglish: string;
  timeTamil: string;
  timeEnglish: string;
  venueTamil: string;
  venueEnglish: string;
  highlight?: boolean;
  auspiciousNote?: string;
  icon: string;
}

export const EventsTimeline: React.FC = () => {
  const events: WeddingEvent[] = [
    {
      id: 'welcome',
      titleTamil: 'மங்கள வாத்திய வரவேற்பு',
      titleEnglish: 'Mangala Vathiyam & Floral Welcome',
      dateTamil: '20.11.2026 வெள்ளிக்கிழமை',
      dateEnglish: 'Friday, 20th November 2026',
      timeTamil: 'மாலை 06:00 மணி',
      timeEnglish: '06:00 PM',
      venueTamil: 'மண்டப நுழைவாயில், நந்தவனரோடு, திண்டுக்கல்',
      venueEnglish: 'Mahal Entrance, Nandhavana Road, Dindigul',
      icon: '🎺',
      auspiciousNote: 'நல்வரவு',
    },
    {
      id: 'reception',
      titleTamil: 'திருமண வரவேற்பு விழா',
      titleEnglish: 'Wedding Reception Celebration',
      dateTamil: '20.11.2026 வெள்ளிக்கிழமை',
      dateEnglish: 'Friday the 20th November 2026',
      timeTamil: 'மாலை 6.00 மணிமுதல்',
      timeEnglish: '6.00 pm Onwards',
      venueTamil: 'தரகுமண்டி குமாஸ்தாக்கள் திருமண மண்டபம், நந்தவனரோடு, திண்டுக்கல்.',
      venueEnglish: 'Tharagumandi Kumasthakkal Wedding Mahal, Dindigul',
      highlight: true,
      auspiciousNote: 'முக்கிய வரவேற்பு நிகழ்வு',
      icon: '💐',
    },
    {
      id: 'virundhu',
      titleTamil: 'சுவையான இரவு விருந்து',
      titleEnglish: 'Grand Royal Reception Dinner',
      dateTamil: '20.11.2026 வெள்ளிக்கிழமை',
      dateEnglish: 'Friday, 20th November 2026',
      timeTamil: 'இரவு 07:00 மணி முதல்',
      timeEnglish: '07:00 PM Onwards',
      venueTamil: 'விருந்து மண்டபம் (திண்டுக்கல் ஸ்பெஷல் அறுசுவை விருந்து)',
      venueEnglish: 'Dining Hall - Traditional Authentic Feast',
      icon: '🍌',
      auspiciousNote: 'அறுசுவை உபசரிப்பு',
    },
    {
      id: 'sangeet',
      titleTamil: 'வாழ்த்தரங்கம் & இசை இரவு',
      titleEnglish: 'Musical Evening & Blessings',
      dateTamil: '20.11.2026 வெள்ளிக்கிழமை',
      dateEnglish: 'Friday, 20th November 2026',
      timeTamil: 'இரவு 08:00 மணி முதல்',
      timeEnglish: '08:00 PM Onwards',
      venueTamil: 'பிரதான அரங்கம்',
      venueEnglish: 'Main Reception Stage',
      icon: '✨',
      auspiciousNote: 'சுற்றமும் நட்பும் வாழ்த்த',
    },
  ];

  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <KolamDivider
        label="நிகழ்ச்சி நிரல்"
        subLabel="Reception Program Schedule & Timings"
      />

      <div className="relative border-l-2 border-[#D4AF37]/50 ml-4 sm:ml-8 mt-8 space-y-8">
        {events.map((event) => (
          <div key={event.id} className="relative pl-6 sm:pl-8 group">
            {/* Timeline Node Icon */}
            <div
              className={`absolute -left-[19px] top-1.5 w-9 h-9 rounded-full flex items-center justify-center text-base border-2 shadow-md transition-transform group-hover:scale-110 ${
                event.highlight
                  ? 'bg-[#800020] border-[#D4AF37] text-white shadow-[0_0_15px_rgba(212,175,55,0.8)]'
                  : 'bg-[#FFFDF7] border-[#D4AF37] text-[#800020]'
              }`}
            >
              <span>{event.icon}</span>
            </div>

            {/* Event Card */}
            <div
              className={`rounded-2xl p-5 sm:p-6 transition-all duration-300 border ${
                event.highlight
                  ? 'bg-gradient-to-br from-[#800020] via-[#660319] to-[#450110] text-[#FFFDF7] border-[#D4AF37] shadow-[0_10px_30px_rgba(128,0,32,0.35)] ring-2 ring-[#D4AF37]/30'
                  : 'bg-[#FFFDF7] text-stone-800 border-amber-200/90 hover:border-[#D4AF37] shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3
                    className={`text-xl sm:text-2xl font-serif font-bold ${
                      event.highlight ? 'text-yellow-300' : 'text-[#800020]'
                    }`}
                  >
                    {event.titleTamil}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-serif ${
                      event.highlight ? 'text-amber-200' : 'text-[#B89025]'
                    }`}
                  >
                    {event.titleEnglish}
                  </p>
                </div>

                {event.auspiciousNote && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full font-tamil font-medium ${
                      event.highlight
                        ? 'bg-amber-400/20 text-yellow-200 border border-amber-300/40'
                        : 'bg-amber-100 text-[#800020] border border-amber-300'
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {event.auspiciousNote}
                  </span>
                )}
              </div>

              {/* Event Details Grid */}
              <div
                className={`mt-4 pt-4 border-t grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-tamil ${
                  event.highlight
                    ? 'border-amber-400/30 text-amber-100'
                    : 'border-stone-200 text-stone-600'
                }`}
              >
                <div className="flex items-start gap-2">
                  <Calendar
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      event.highlight ? 'text-yellow-300' : 'text-[#800020]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold">{event.dateTamil}</p>
                    <p className="opacity-80 font-sans text-xs">{event.dateEnglish}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Clock
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      event.highlight ? 'text-yellow-300' : 'text-[#800020]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold">{event.timeTamil}</p>
                    <p className="opacity-80 font-sans text-xs">{event.timeEnglish}</p>
                  </div>
                </div>

                <div className="sm:col-span-2 flex items-start gap-2 mt-1">
                  <MapPin
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      event.highlight ? 'text-yellow-300' : 'text-[#800020]'
                    }`}
                  />
                  <div>
                    <p className="font-semibold">{event.venueTamil}</p>
                    <p className="opacity-80 font-sans text-xs">{event.venueEnglish}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
