import React, { useState } from 'react';
import { KolamDivider } from './KolamDivider';
import { MapPin, Navigation, CalendarPlus, Copy, Check, Phone } from 'lucide-react';

export const VenueSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const venueTitleTamil = 'தரகுமண்டி குமாஸ்தாக்கள் திருமண மண்டபம்';
  const venueTitleEng = 'Tharagumandi Kumasthakkal Wedding Mahal';
  const venueAddressTamil = 'நந்தவனரோடு, திண்டுக்கல், தமிழ்நாடு.';
  const venueAddressEng = 'Nandhavana Road, Dindigul, Tamil Nadu.';
  const googleMapsUrl = 'https://maps.google.com/?q=Tharagumandi+Kumasthakkal+Wedding+Mahal+Dindigul';

  const copyAddress = () => {
    navigator.clipboard.writeText(`${venueTitleTamil} (${venueTitleEng})\n${venueAddressTamil}\nதொடர்புக்கு: 63820 79644 / 90802 77957`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const addToGoogleCalendar = () => {
    const title = encodeURIComponent('S. Manikandan Weds A. Dharsana - Wedding Reception (திருமண வரவேற்பு)');
    const details = encodeURIComponent(
      'S. Manikandan B.Sc., MBA., Weds A. Dharsana B.Tech., (CSBS)\nTiming: 6.00 pm Onwards\nVenue: Tharagumandi Kumasthakkal Wedding Mahal, Nandhavana Road, Dindigul.\nContacts: 63820 79644 / 90802 77957'
    );
    const location = encodeURIComponent(`${venueTitleEng}, ${venueAddressEng}`);
    // 20261120T123000Z to 20261120T163000Z (6:00 PM to 10:00 PM IST)
    const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=20261120T123000Z/20261120T163000Z&details=${details}&location=${location}`;
    window.open(calUrl, '_blank');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <KolamDivider
        label="மண்டப முகவரி & வழிகாட்டி"
        subLabel="Reception Venue & Google Maps Navigation"
      />

      <div className="bg-[#FFFDF7] rounded-3xl border-2 border-[#D4AF37] p-6 sm:p-10 shadow-[0_10px_35px_rgba(212,175,55,0.2)] relative overflow-hidden">
        {/* Decorative corner flourish */}
        <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-amber-200/50 via-transparent to-transparent pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto">
          <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 border border-[#D4AF37] flex items-center justify-center text-[#800020] mb-4 shadow-sm">
            <MapPin className="w-8 h-8 text-[#800020]" />
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#800020]">
            {venueTitleTamil}
          </h3>
          <p className="text-sm sm:text-base font-serif text-[#B89025] font-semibold mt-1">
            {venueTitleEng}
          </p>

          <p className="text-sm sm:text-base font-tamil text-stone-800 mt-4 leading-relaxed max-w-lg mx-auto font-medium">
            📍 {venueAddressTamil}
          </p>
          <p className="text-xs sm:text-sm font-sans text-stone-500 italic">
            ({venueAddressEng})
          </p>

          {/* Contact Numbers from actual card with direct call links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm font-tamil text-[#800020] mt-6 font-semibold">
            <a
              href="tel:6382079644"
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-full border border-amber-300 transition-colors shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>G. ஆறுமுகம்: 63820 79644</span>
            </a>
            <a
              href="tel:9080277957"
              className="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 px-4 py-2 rounded-full border border-amber-300 transition-colors shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>M. சரவணன்: 90802 77957</span>
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#800020] text-[#FEF08A] hover:bg-[#660319] hover:text-white font-serif text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all"
            >
              <Navigation className="w-4 h-4 text-amber-300" />
              <span>Google Maps வழிகாட்டி</span>
            </a>

            <button
              onClick={addToGoogleCalendar}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-[#3B010E] hover:from-amber-400 hover:to-yellow-400 font-serif text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <CalendarPlus className="w-4 h-4" />
              <span>கேலெண்டரில் சேர்க்க (Calendar)</span>
            </button>

            <button
              onClick={copyAddress}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-amber-100/90 text-[#800020] border border-amber-300 hover:bg-amber-200 font-tamil text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-700" />
                  <span className="text-emerald-800">முகவரி காப்பி செய்யப்பட்டது!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#800020]" />
                  <span>முகவரியை நகலெடுக்க (Copy)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
