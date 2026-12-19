import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { worldContent, LetterEntry } from '../content/worldContent';
import { OrnamentalDivider } from './BotanicalArt';
import { TypewriterText } from './TypewriterText';

export const LetterCollection: React.FC = () => {
  const { lettersSection, meta } = worldContent;
  const [activeLetter, setActiveLetter] = useState<LetterEntry | null>(null);
  const [paraIndex, setParaIndex] = useState(0);
  const [showFull, setShowFull] = useState(false);

  const openLetter = (letter: LetterEntry) => {
    setActiveLetter(letter);
    setParaIndex(0);
    setShowFull(false);
  };

  return (
    <section id="letters" className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-xl mx-auto mb-14"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Antique Correspondence
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal mb-3">
          {lettersSection.heading}
        </h2>
        <p className="font-body italic text-base text-[#765B46] leading-relaxed">
          {lettersSection.subheading}
        </p>
        <OrnamentalDivider />
      </motion.div>

      {/* 7 Vintage Envelopes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {lettersSection.letters.map((letter, idx) => (
          <motion.button
            key={letter.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
            whileHover={{ y: -4 }}
            onClick={() => openLetter(letter)}
            className="group relative text-left bg-[#F4EBDD] rounded-sm border border-[#765B46]/30 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#765B46]/40"
          >
            {/* Envelope Flap */}
            <div
              className="relative h-24 w-full border-b border-[#765B46]/20"
              style={{ background: 'linear-gradient(180deg, #F4EBDD 0%, #E9DCC5 100%)' }}
            >
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline points="0,0 150,86 300,0" fill="none" stroke="#765B46" strokeOpacity="0.28" strokeWidth="1" />
              </svg>

              <span className="absolute top-3 left-4 font-heading italic text-[11px] tracking-[0.18em] uppercase text-[#765B46]">
                {letter.number}
              </span>

              {/* Wax Seal */}
              <div className="absolute left-1/2 -bottom-5 -translate-x-1/2 w-10 h-10 rounded-full antique-wax-seal flex items-center justify-center z-10 transition-transform duration-300 group-hover:scale-110">
                <span className="font-signature text-lg text-[#F4EBDD] leading-none pt-1">
                  J
                </span>
              </div>
            </div>

            {/* Envelope Front Label */}
            <div className="pt-9 pb-6 px-6 text-center">
              <h3 className="font-heading text-xl sm:text-2xl text-[#30251F] mb-1.5 group-hover:text-[#765B46] transition-colors">
                {letter.title}
              </h3>
              <span className="font-body italic text-xs tracking-wider text-[#765B46]/80">
                {letter.postmark} · Open letter
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Opened Letter Modal (with page-turn feel & handwritten typing effect) */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211C1B]/75 backdrop-blur-[2px]"
          >
            <motion.article
              initial={{ opacity: 0, rotateY: -12, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, rotateY: 10, scale: 0.96 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative max-w-xl w-full antique-parchment book-border rounded-sm p-7 sm:p-11 max-h-[88vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 z-10 p-1.5 rounded-full border border-[#765B46]/30 text-[#765B46] hover:text-[#30251F] bg-[#F4EBDD] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="border-b border-[#765B46]/20 pb-3.5 mb-6 pr-8 flex items-end justify-between gap-2">
                <div>
                  <span className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#89947A] block">
                    {activeLetter.number} · {activeLetter.postmark}
                  </span>
                  <h4 className="font-title text-xl sm:text-2xl text-[#30251F]">
                    {activeLetter.title}
                  </h4>
                </div>

                {!showFull && paraIndex < activeLetter.paragraphs.length && (
                  <button
                    type="button"
                    onClick={() => setShowFull(true)}
                    className="text-xs font-body italic text-[#765B46] hover:text-[#30251F] underline underline-offset-4 cursor-pointer shrink-0"
                  >
                    Show all
                  </button>
                )}
              </div>

              <p className="font-script text-3xl text-[#765B46] mb-5">
                {activeLetter.salutation}
              </p>

              <div className="space-y-4 font-body text-base sm:text-[17px] leading-relaxed text-[#30251F] mb-8">
                {activeLetter.paragraphs.map((p, i) => {
                  if (showFull) return <p key={i}>{p}</p>;
                  if (i > paraIndex) return null;
                  return (
                    <p key={i}>
                      <TypewriterText
                        text={p}
                        speedMs={16}
                        start={i <= paraIndex}
                        onComplete={() => {
                          if (i === paraIndex) setParaIndex((prev) => prev + 1);
                        }}
                      />
                    </p>
                  );
                })}
              </div>

              <div className="pt-5 border-t border-[#765B46]/20 text-right">
                <p className="font-body italic text-sm text-[#765B46]">
                  {activeLetter.closing}
                </p>
                <p className="font-signature text-3xl text-[#30251F] mt-1">
                  {meta.signatureName}
                </p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
