import React, { useState, useRef } from 'react';
import { TraditionalAudio } from './components/TraditionalAudio';
import { RoyalDoorOpening } from './components/RoyalDoorOpening';
import { MandapamHero } from './components/MandapamHero';
import { CoupleSection } from './components/CoupleSection';
import { OurFamiliesSection } from './components/OurFamiliesSection';
import { VirundhuMenu } from './components/VirundhuMenu';
import { VenueSection } from './components/VenueSection';
import { BlessingWall } from './components/BlessingWall';
import { PetalShower } from './components/PetalShower';

export function App() {
  // 1st starting: royal door animation comes first!
  const [showDoor, setShowDoor] = useState(true);

  // Reference to scroll down from MandapamHero to invitation details
  const detailsRef = useRef<HTMLDivElement>(null);

  // Reception date from invitation card: Friday, 20th November 2026 at 6:00 PM
  const receptionDate = '2026-11-20T18:00:00';

  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#331109] font-sans relative selection:bg-[#F59E0B]/30 selection:text-[#800020] overflow-x-hidden">
      
      {/* 1ST STARTING: GRAND ROYAL PALACE ENTRANCE DOOR (CLEAN DOOR + 1 OPEN BUTTON) */}
      <RoyalDoorOpening
        isOpen={showDoor}
        onOpen={() => setShowDoor(false)}
      />

      {/* Floating Audio & Floating Flower Rain */}
      <TraditionalAudio />
      <PetalShower />

      {/* SLOW-MOTION REVEAL PAGE: ROYAL MANDAPAM HERO WITH ANIMATED COUPLE NAMES */}
      <MandapamHero
        groomName="S. Manikandan"
        groomDegree="B.Sc., MBA.,"
        brideName="A. Dharsana"
        brideDegree="B.Tech., (CSBS)"
        targetDate={receptionDate}
        onScrollToDetails={scrollToDetails}
      />

      {/* 100% FULL-SCREEN EDGE-TO-EDGE ROMANTIC COUPLE HERO: "WITH GRATEFUL HEARTS" */}
      <div ref={detailsRef} className="w-full">
        <CoupleSection />
      </div>

      {/* 100% FULL-SCREEN EDGE-TO-EDGE: "WITH THE BLESSINGS OF OUR FAMILIES" */}
      <div className="w-full">
        <OurFamiliesSection />
      </div>

      {/* MAIN INVITATION DETAILS CONTAINER (VIRUNDHU, VENUE, BLESSINGS) */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 pb-20 pt-12">
        {/* TRADITIONAL DINDIGUL BANANA LEAF VIRUNDHU */}
        <VirundhuMenu />

        {/* VENUE & LOCATION NAVIGATION WITH REAL CONTACT NUMBERS */}
        <VenueSection />

        {/* FAMILY COMPLIMENTS FROM CARD */}
        <section className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-[#800020] via-[#5C0317] to-[#800020] rounded-3xl p-6 sm:p-8 text-[#FFFDF7] border-2 border-[#D4AF37] shadow-xl text-center relative overflow-hidden">
            <h4 className="text-xl sm:text-2xl font-serif font-bold text-yellow-300">
              தங்கள் நல்வரவை நாடும் குடும்பத்தினர்
            </h4>
            <p className="text-xs uppercase tracking-widest text-amber-200 mt-1 font-serif">
              With Best Compliments from Family & Friends
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-amber-300/30 text-xs sm:text-sm font-tamil leading-relaxed">
              {/* Groom's Family */}
              <div className="bg-black/25 p-5 rounded-2xl border border-amber-400/20 text-left">
                <span className="inline-block bg-amber-400/20 text-yellow-300 px-3 py-0.5 rounded-full text-xs font-serif font-bold mb-2">
                  அவ்வண்ணமே கோரும்
                </span>
                <p className="text-base font-bold text-white">G. ஆறுமுகம்</p>
                <p className="text-base font-bold text-white">A. ஆனந்தலெட்சுமி</p>
                <p className="text-amber-100/80 text-xs mt-2">
                  1, சாமியார் தெரு, மேட்டுத்தெரு, ராஜலெட்சுமி நகர், திண்டுக்கல்.
                </p>
                <a href="tel:6382079644" className="text-yellow-300 font-bold mt-2 text-xs inline-block hover:underline">
                  📞 Cell: 63820 79644
                </a>
              </div>

              {/* Loved Ones */}
              <div className="bg-black/25 p-5 rounded-2xl border border-amber-400/20 text-left">
                <span className="inline-block bg-amber-400/20 text-yellow-300 px-3 py-0.5 rounded-full text-xs font-serif font-bold mb-2">
                  தங்களன்புள்ள
                </span>
                <p className="text-base font-bold text-white">M. சரவணன்</p>
                <p className="text-base font-bold text-white">S. மோகனா</p>
                <p className="text-amber-100/80 text-xs mt-2">
                  EB காலனி, திண்டுக்கல்.
                </p>
                <a href="tel:9080277957" className="text-yellow-300 font-bold mt-2 text-xs inline-block hover:underline">
                  📞 Cell: 90802 77957
                </a>
              </div>
            </div>

            <p className="mt-6 text-xs sm:text-sm text-amber-200 font-tamil font-medium">
              "மங்கல நன்னாளில் தங்கள் வரவு மணமக்களுக்கு அருளாசியாகவும், எங்களுக்கு அளப்பரிய மகிழ்ச்சியாகவும் அமையும்!"
            </p>
          </div>
        </section>

        {/* BLESSING WALL & GUEST RSVP */}
        <BlessingWall />

        {/* FOOTER */}
        <footer className="mt-16 text-center border-t border-amber-300/60 pt-8 pb-4 text-xs font-tamil text-stone-600">
          <div className="flex items-center justify-center gap-2 text-base text-[#800020] font-serif font-bold mb-2">
            <span>❖</span>
            <span>உ</span>
            <span>மங்களம் உண்டாகட்டும்</span>
            <span>௳</span>
            <span>❖</span>
          </div>
          <p className="text-stone-700 font-semibold font-serif">
            S. Manikandan B.Sc., MBA., Weds A. Dharsana B.Tech., (CSBS)
          </p>
          <p className="text-stone-500 mt-0.5">
            Wedding Reception E-Invitation • Dindigul, Tamil Nadu.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
