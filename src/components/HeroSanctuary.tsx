import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { worldContent } from '../content/worldContent';
import { TypewriterText } from './TypewriterText';
import { OrnamentalDivider } from './BotanicalArt';

const RAIN_DROPS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + ((i * 5.2) % 90)}%`,
  delay: (i * 0.35) % 2.4,
  duration: 1.6 + (i % 4) * 0.35,
}));

const DUST_MOTES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${10 + ((i * 7.8) % 80)}%`,
  top: `${15 + ((i * 11) % 70)}%`,
  duration: 7 + (i % 5) * 2,
  delay: i * 0.5,
}));

export const HeroSanctuary: React.FC = () => {
  const { welcome, rememberCards, hiddenEnvelope } = worldContent;
  const [lineIdx, setLineIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [secretOpen, setSecretOpen] = useState(false);

  return (
    <section id="home" className="relative pt-20 pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Vintage Room Atmosphere Card */}
      <div className="relative max-w-4xl mx-auto antique-parchment book-border rounded-sm p-6 sm:p-12 overflow-hidden">
        {/* Floating warm dust motes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {DUST_MOTES.map((mote) => (
            <motion.span
              key={mote.id}
              style={{ left: mote.left, top: mote.top }}
              className="absolute w-1 h-1 rounded-full bg-[#D5B47A]/45"
              animate={{
                y: [-10, 12, -10],
                x: [-6, 8, -6],
                opacity: [0.15, 0.65, 0.15],
              }}
              transition={{
                duration: mote.duration,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Top Room Scene Strip: Rainy Window + Warm Lamp + Vase of Lilies + Faded Photos */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-10 pb-8 border-b border-[#765B46]/20 relative z-10">
          {/* Rainy Window (Left) */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-36 h-44 rounded-t-full border-4 border-[#765B46]/50 bg-gradient-to-b from-[#30251F]/80 via-[#765B46]/50 to-[#89947A]/35 overflow-hidden shadow-inner">
              {/* Rain droplets */}
              {RAIN_DROPS.map((drop) => (
                <motion.div
                  key={drop.id}
                  style={{ left: drop.left }}
                  className="absolute -top-4 w-[1px] h-4 bg-[#F4EBDD]/45"
                  animate={{ y: [0, 190] }}
                  transition={{
                    duration: drop.duration,
                    delay: drop.delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              ))}
              {/* Window mullion crossbars */}
              <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] bg-[#765B46]/60" />
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[3px] bg-[#765B46]/60" />
              {/* Soft moonlight reflection */}
              <div className="absolute top-3 right-4 w-7 h-7 rounded-full bg-[#F4EBDD]/20 blur-[2px]" />
            </div>
          </div>

          {/* Center Welcome Heading */}
          <div className="md:col-span-5 text-center md:text-left">
            <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
              A Little World For You
            </p>
            <h1 className="font-title text-4xl sm:text-5xl text-[#30251F] font-normal tracking-tight mb-2">
              {welcome.heading}
            </h1>
            <p className="font-body italic text-base sm:text-lg text-[#765B46]">
              {welcome.subheading}
            </p>
          </div>

          {/* Desk Vignette: Warm Lamp, Vase of Lilies & Open Journal (Right) */}
          <div className="md:col-span-3 flex items-end justify-center gap-3 relative" aria-hidden="true">
            {/* Warm lamp glow */}
            <div className="absolute -top-3 left-4 w-20 h-20 rounded-full bg-[#D5B47A]/25 blur-xl animate-candle" />
            <svg width="130" height="115" viewBox="0 0 130 115" fill="none">
              {/* Desk surface */}
              <line x1="4" y1="106" x2="126" y2="106" stroke="#765B46" strokeWidth="2" strokeOpacity="0.5" />
              {/* Vintage Lamp */}
              <path d="M18 46 L42 46 L48 64 L12 64 Z" fill="#D5B47A" fillOpacity="0.65" stroke="#765B46" strokeWidth="1" />
              <line x1="30" y1="64" x2="30" y2="102" stroke="#765B46" strokeWidth="2.2" />
              <ellipse cx="30" cy="103" rx="11" ry="3" fill="#765B46" fillOpacity="0.7" />
              {/* Vase with Lilies */}
              <path d="M68 62 C64 46, 60 34, 56 22 M68 62 C68 42, 70 28, 72 14 M68 62 C74 46, 78 34, 84 24" stroke="#89947A" strokeWidth="1.4" />
              <path d="M56 22 C51 17, 52 11, 56 9 C60 11, 61 17, 56 22 Z" fill="#F4EBDD" stroke="#765B46" strokeWidth="0.7" />
              <path d="M72 14 C66 9, 67 2, 72 0 C77 2, 78 9, 72 14 Z" fill="#F4EBDD" stroke="#765B46" strokeWidth="0.7" />
              <path d="M84 24 C79 19, 80 13, 84 11 C88 13, 89 19, 84 24 Z" fill="#E8C6C1" stroke="#765B46" strokeWidth="0.7" />
              <path d="M60 62 C57 76, 56 96, 62 104 L74 104 C80 96, 79 76, 76 62 Z" fill="#E9DCC5" stroke="#765B46" strokeWidth="1" />
              {/* Faded Polaroid tucked beside vase */}
              <rect x="92" y="72" width="24" height="30" transform="rotate(6 92 72)" fill="#F4EBDD" stroke="#765B46" strokeWidth="0.8" />
              <rect x="95" y="75" width="18" height="19" transform="rotate(6 92 72)" fill="#D7C3A5" fillOpacity="0.65" />
            </svg>
          </div>
        </div>

        {/* Gentle Typewriter Message */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="flex justify-end mb-3">
            {!showAll && lineIdx < welcome.typewriterLines.length && (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="text-xs font-body italic text-[#765B46] hover:text-[#30251F] underline underline-offset-4 cursor-pointer"
              >
                Read full note
              </button>
            )}
          </div>

          <div className="space-y-4 font-body text-base sm:text-lg leading-relaxed text-[#30251F]">
            {welcome.typewriterLines.map((line, idx) => {
              const isLast = idx === welcome.typewriterLines.length - 1;
              if (showAll) {
                return (
                  <p key={idx} className={isLast ? 'font-script text-3xl sm:text-4xl text-[#765B46] pt-2' : ''}>
                    {line}
                  </p>
                );
              }
              if (idx > lineIdx) return null;
              return (
                <p key={idx} className={isLast ? 'font-script text-3xl sm:text-4xl text-[#765B46] pt-2' : ''}>
                  <TypewriterText
                    text={line}
                    speedMs={24}
                    start={idx <= lineIdx}
                    onComplete={() => {
                      if (idx === lineIdx) {
                        window.setTimeout(() => setLineIdx((i) => i + 1), 320);
                      }
                    }}
                  />
                </p>
              );
            })}
          </div>
        </div>

        {/* 10.1 Hidden Secret Envelope tucked quietly in bottom-right corner */}
        <button
          type="button"
          onClick={() => setSecretOpen(true)}
          title="A tiny hidden envelope"
          aria-label="Open hidden secret envelope"
          className="group absolute bottom-3 right-4 z-20 p-2 opacity-60 hover:opacity-100 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
        >
          <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
            <rect x="1" y="1" width="26" height="18" rx="1" fill="#E9DCC5" stroke="#765B46" strokeWidth="1" />
            <polyline points="1,1 14,11 27,1" fill="none" stroke="#765B46" strokeWidth="1" />
            <circle cx="14" cy="11" r="2.6" fill="#C58F8A" />
          </svg>
        </button>
      </div>

      {/* 3.3 A Few Things I Need You To Remember */}
      <div className="max-w-5xl mx-auto mt-16 sm:mt-20">
        <div className="text-center max-w-lg mx-auto mb-10">
          <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
            Keep These Close
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl text-[#30251F] font-normal">
            A few things I need you to remember
          </h2>
          <OrnamentalDivider />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-5">
          {rememberCards.map((text, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              whileHover={{ y: -3 }}
              className="relative bg-[#F4EBDD] border border-[#765B46]/25 rounded-sm p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-4"
            >
              <span className="font-heading italic text-sm text-[#765B46]/70 pt-0.5 shrink-0">
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <p className="font-body text-base sm:text-[17px] text-[#30251F] leading-relaxed">
                {text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Hidden Envelope Modal */}
      <AnimatePresence>
        {secretOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSecretOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211C1B]/70 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative max-w-sm w-full antique-parchment book-border rounded-sm p-8 text-center"
            >
              <button
                type="button"
                onClick={() => setSecretOpen(false)}
                aria-label="Close secret note"
                className="absolute top-3 right-3 p-1.5 text-[#765B46] hover:text-[#30251F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#89947A] mb-3">
                Secret Note
              </p>
              <p className="font-script text-3xl text-[#30251F] whitespace-pre-line leading-relaxed">
                {hiddenEnvelope.message}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
