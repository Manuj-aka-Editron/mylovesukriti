import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { worldContent } from '../content/worldContent';
import { LilyIllustration, OrnamentalDivider } from './BotanicalArt';
import { TypewriterText } from './TypewriterText';

export const FinalLetter: React.FC = () => {
  const { finalLetter, meta } = worldContent;
  const [inView, setInView] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const allTyped = showAll || stepIdx >= finalLetter.pauses.length;

  return (
    <section
      id="final-letter"
      className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        onViewportEnter={() => setInView(true)}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Until Tomorrow
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal">
          A Final Note
        </h2>
        <OrnamentalDivider />
      </motion.div>

      {/* Vintage Letter + Lily Beside It + Warm Candlelight */}
      <div className="relative antique-parchment book-border rounded-sm p-7 sm:p-12 overflow-hidden">
        {/* Warm candlelight aura */}
        <div
          className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 rounded-full blur-3xl animate-candle"
          style={{ background: 'radial-gradient(circle, rgba(213,180,122,0.28) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          {/* Letter Column */}
          <div className="md:col-span-8">
            {!allTyped && (
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="text-xs font-body italic text-[#765B46] hover:text-[#30251F] underline underline-offset-4 cursor-pointer"
                >
                  Show full letter
                </button>
              </div>
            )}

            <div className="space-y-4 font-body text-base sm:text-lg leading-relaxed text-[#30251F] mb-8">
              {finalLetter.pauses.map((line, i) => {
                if (showAll) return <p key={i}>{line}</p>;
                if (i > stepIdx) return null;
                return (
                  <p key={i}>
                    <TypewriterText
                      text={line}
                      speedMs={24}
                      start={inView && i <= stepIdx}
                      onComplete={() => {
                        if (i === stepIdx) {
                          window.setTimeout(() => setStepIdx((s) => s + 1), 650);
                        }
                      }}
                    />
                  </p>
                );
              })}
            </div>

            {/* Handwritten Closing & Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: allTyped ? 1 : 0.25 }}
              transition={{ duration: 0.9 }}
              className="pt-6 border-t border-[#765B46]/20"
            >
              <p className="font-script text-3xl sm:text-4xl text-[#30251F] leading-snug mb-6">
                {finalLetter.handwrittenClosing}
              </p>

              <div className="flex flex-col items-end text-right">
                <span className="font-signature text-4xl sm:text-5xl text-[#765B46]">
                  {finalLetter.signature}
                </span>
                <span className="font-body italic text-xs text-[#765B46]/80 mt-1">
                  {meta.customSignatureName}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Lily Beside the Letter */}
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="w-40 sm:w-48 animate-sway">
              <LilyIllustration className="w-full h-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Colophon Footer */}
      <footer className="mt-14 text-center font-body italic text-xs text-[#765B46]/85 pb-8">
        <p>{meta.projectName} · Crafted with love for {meta.recipientName}</p>
      </footer>
    </section>
  );
};
