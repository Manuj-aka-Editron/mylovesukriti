import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { worldContent } from '../content/worldContent';
import {
  TulipIllustration,
  LilyIllustration,
  PeonyIllustration,
  OrnamentalDivider,
} from './BotanicalArt';

const FALLING_PETALS = [
  { id: 1, left: '12%', delay: 0, dur: 11 },
  { id: 2, left: '34%', delay: 3, dur: 13 },
  { id: 3, left: '58%', delay: 1.5, dur: 12 },
  { id: 4, left: '82%', delay: 4.5, dur: 14 },
];

export const FlowerGarden: React.FC = () => {
  const { gardenSection } = worldContent;
  const [selectedId, setSelectedId] = useState<string>('lily');

  const activeFlower =
    gardenSection.flowers.find((f) => f.id === selectedId) || gardenSection.flowers[1];

  return (
    <section id="garden" className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto overflow-hidden">
      {/* Gentle falling petals */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {FALLING_PETALS.map((p) => (
          <motion.div
            key={p.id}
            style={{ left: p.left }}
            className="absolute -top-6 opacity-45"
            animate={{
              y: ['0%', '620px'],
              x: [0, 18, -12, 10],
              rotate: [0, 140],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 2 C16 6, 18 13, 12 21 C6 13, 8 6, 12 2 Z" fill="#E8C6C1" stroke="#C58F8A" strokeWidth="0.7" />
            </svg>
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-12 relative z-10"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Botanical Sanctuary
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal mb-3">
          {gardenSection.heading}
        </h2>
        <p className="font-body italic text-base sm:text-lg text-[#765B46] leading-relaxed">
          “{gardenSection.quote}”
        </p>
        <OrnamentalDivider />
      </motion.div>

      {/* Three Botanical Plates */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
        {gardenSection.flowers.map((flower, idx) => {
          const isSelected = selectedId === flower.id;
          return (
            <motion.button
              key={flower.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedId(flower.id)}
              className={`text-center p-6 rounded-sm border transition-all duration-300 cursor-pointer flex flex-col items-center ${
                isSelected
                  ? 'antique-parchment border-[#765B46]/60 shadow-xl ring-1 ring-[#D5B47A]/50'
                  : 'bg-[#F4EBDD]/85 border-[#765B46]/25 shadow-sm hover:shadow-md'
              }`}
            >
              <span className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#89947A] mb-3">
                {flower.annotation}
              </span>

              <div className="w-40 sm:w-44 mb-4 animate-sway">
                {flower.id === 'tulip' && <TulipIllustration className="w-full h-auto" />}
                {flower.id === 'lily' && <LilyIllustration className="w-full h-auto" />}
                {flower.id === 'peony' && <PeonyIllustration className="w-full h-auto" />}
              </div>

              <h3 className="font-title text-2xl text-[#30251F] mb-1">
                {flower.name}
              </h3>
              <p className="font-body italic text-xs text-[#765B46] mb-2">
                {flower.subtitle}
              </p>
              <span className="text-[11px] font-heading tracking-wider uppercase text-[#89947A]">
                {isSelected ? 'Reading note' : 'Tap to read'}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Personal Message Reveal Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFlower.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35 }}
          className="max-w-2xl mx-auto mt-8 antique-parchment book-border rounded-sm p-6 sm:p-8 text-center relative z-10"
        >
          <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#765B46] mb-2">
            {activeFlower.name} — {activeFlower.subtitle}
          </p>
          <p className="font-body text-base sm:text-lg text-[#30251F] leading-relaxed">
            {activeFlower.message}
          </p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
