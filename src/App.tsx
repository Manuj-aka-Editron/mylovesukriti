import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EnvelopeLanding } from './components/EnvelopeLanding';
import { Navigation } from './components/Navigation';
import { HeroSanctuary } from './components/HeroSanctuary';
import { LetterCollection } from './components/LetterCollection';
import { MusicExperience } from './components/MusicExperience';
import { TypographicBouquet } from './components/TypographicBouquet';
import { FlowerGarden } from './components/FlowerGarden';
import { WheneverYouNeedMe } from './components/WheneverYouNeedMe';
import { SafeSpace } from './components/SafeSpace';
import { LittleSurprises } from './components/LittleSurprises';
import { FinalLetter } from './components/FinalLetter';

export const App: React.FC = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4EBDD] text-[#30251F] relative overflow-x-hidden">
      {/* Subtle Paper & Film Grain Overlays */}
      <div className="paper-grain-overlay fixed inset-0 z-10 pointer-events-none" />
      <div className="film-grain-overlay fixed inset-0 z-10 pointer-events-none" />

      {/* Part 2: Opening Envelope Experience */}
      <AnimatePresence>
        {!opened && <EnvelopeLanding onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      {/* Main Sanctuary */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-20"
        >
          {/* Part 12: Minimal Vintage Navigation */}
          <Navigation />

          <main>
            {/* Part 3: Homepage Welcome, Room Scene, Remember Cards & Hidden Envelope */}
            <HeroSanctuary />

            {/* Part 4: The 7-Letter Collection */}
            <LetterCollection />

            {/* Part 5: The M. Dark Cinematic Music Experience */}
            <MusicExperience />

            {/* Part 6: The 3000 Languages of Love — Typographic Flower Art */}
            <TypographicBouquet />

            {/* Part 8: The Flower Garden */}
            <FlowerGarden />

            {/* Part 7: Whenever You Need Me */}
            <WheneverYouNeedMe />

            {/* Part 9: Your Little Safe Space (Local-only Private Notebook) */}
            <SafeSpace />

            {/* Part 10: Little Interactive Surprises, Polaroids & Optional Countdown */}
            <LittleSurprises />

            {/* Part 11: Final Letter */}
            <FinalLetter />
          </main>
        </motion.div>
      )}
    </div>
  );
};

export default App;
