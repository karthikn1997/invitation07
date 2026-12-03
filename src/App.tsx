import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ScrollProgressRibbon } from './components/silk/MotionSystem';
import { RoyalSilkOpening } from './components/silk/RoyalSilkOpening';
import { SilkHeader } from './components/silk/SilkHeader';
import { CoupleHero } from './components/silk/CoupleHero';
import { StoryHighlightSection } from './components/silk/StoryHighlightSection';
import { CountdownSection } from './components/silk/CountdownSection';
import { HeritageFamilies } from './components/silk/HeritageFamilies';
import { ArtisticEvents } from './components/silk/ArtisticEvents';
import { VenueExperience } from './components/silk/VenueExperience';
import { RsvpTealSection, type BlessingEntry } from './components/silk/RsvpTealSection';
import { BlessingFinale } from './components/silk/BlessingFinale';

const INITIAL_BLESSINGS: BlessingEntry[] = [
  {
    name: 'Rajendran & Meenakshi',
    side: "Groom's Parents",
    message:
      'Wishing our beloved Aravind & Nivetha a lifetime of harmony, devotion, and boundless joy.',
  },
  {
    name: 'Sundarrajan & Kala',
    side: "Bride's Parents",
    message:
      'May the divine blessings of our elders and ancestors forever guide your sacred journey together.',
  },
];

export function App() {
  const [audioRequested, setAudioRequested] = useState(false);
  const [blessings, setBlessings] = useState<BlessingEntry[]>(INITIAL_BLESSINGS);

  const handleAddBlessing = (entry: BlessingEntry) => {
    setBlessings((prev) => [entry, ...prev]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#24060d] text-[#faf5ea] antialiased">
        <ScrollProgressRibbon />
        <RoyalSilkOpening onReveal={() => setAudioRequested(true)} />
        <SilkHeader audioRequested={audioRequested} />
        <main>
          <CoupleHero revealed={audioRequested} />
          <StoryHighlightSection />
          <CountdownSection />
          <HeritageFamilies />
          <ArtisticEvents />
          <VenueExperience />
          <RsvpTealSection onAddBlessing={handleAddBlessing} />
          <BlessingFinale blessings={blessings} />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
