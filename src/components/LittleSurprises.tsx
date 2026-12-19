import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Flower2, Image as ImageIcon, Upload, X } from 'lucide-react';
import { worldContent, PolaroidItem } from '../content/worldContent';
import {
  TulipIllustration,
  LilyIllustration,
  PeonyIllustration,
  OrnamentalDivider,
} from './BotanicalArt';

export const LittleSurprises: React.FC = () => {
  const { reassurances, flowerSurprises, memoriesGallery, meta } = worldContent;

  // 10.2 Random reassurance generator
  const [reassuranceIdx, setReassuranceIdx] = useState<number | null>(null);

  const handleTellMeNice = () => {
    setReassuranceIdx((prev) => {
      if (prev === null) return Math.floor(Math.random() * reassurances.length);
      let next = Math.floor(Math.random() * reassurances.length);
      if (next === prev) next = (prev + 1) % reassurances.length;
      return next;
    });
  };

  // 10.3 Random flower surprise
  const [flowerIdx, setFlowerIdx] = useState<number | null>(null);
  const handleFlowerSurprise = () => {
    setFlowerIdx((prev) => (prev === null ? 0 : (prev + 1) % flowerSurprises.length));
  };

  // 10.4 Polaroid gallery (allows local preview upload without inventing photos)
  const [polaroids, setPolaroids] = useState<PolaroidItem[]>(memoriesGallery.items);
  const [zoomed, setZoomed] = useState<PolaroidItem | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPolaroids((prev) => prev.map((p) => (p.id === id ? { ...p, imageUrl: url } : p)));
  };

  // 10.5 Optional countdown (strictly hidden if no date is configured)
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!meta.nextMeetingDate || meta.nextMeetingDate.trim() === '') {
      setTimeLeft(null);
      return;
    }
    const target = new Date(meta.nextMeetingDate).getTime();
    if (Number.isNaN(target)) {
      setTimeLeft(null);
      return;
    }

    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [meta.nextMeetingDate]);

  return (
    <section id="memories" className="relative py-16 sm:py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Reassurance & Flower Surprise Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-20">
        {/* 10.2 Random Reassurance Generator */}
        <div className="antique-parchment rounded-sm p-7 border border-[#765B46]/25 flex flex-col justify-between text-center">
          <div>
            <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#89947A] mb-2">
              Gentle Reminders
            </p>
            <h3 className="font-title text-2xl text-[#30251F] mb-4">
              For whenever you need a soft word
            </h3>

            <div className="min-h-[84px] flex items-center justify-center px-2 mb-5">
              <AnimatePresence mode="wait">
                {reassuranceIdx !== null ? (
                  <motion.p
                    key={reassuranceIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="font-body italic text-base sm:text-lg text-[#30251F] leading-relaxed"
                  >
                    “{reassurances[reassuranceIdx]}”
                  </motion.p>
                ) : (
                  <p className="font-body italic text-sm text-[#765B46]/80">
                    Press the button below whenever you want to hear something kind.
                  </p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            onClick={handleTellMeNice}
            className="mx-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[#30251F] text-[#F4EBDD] font-heading text-sm tracking-wider uppercase hover:bg-[#211C1B] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D5B47A]" />
            <span>Tell me something nice.</span>
          </button>
        </div>

        {/* 10.3 Random Flower Surprise */}
        <div className="antique-parchment rounded-sm p-7 border border-[#765B46]/25 flex flex-col justify-between text-center">
          <div>
            <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#89947A] mb-2">
              A Pressed Bloom
            </p>
            <h3 className="font-title text-2xl text-[#30251F] mb-4">
              Pick a flower from the page
            </h3>

            <div className="min-h-[84px] flex flex-col items-center justify-center px-2 mb-5">
              <AnimatePresence mode="wait">
                {flowerIdx !== null ? (
                  <motion.div
                    key={flowerIdx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-16 mb-2">
                      {flowerSurprises[flowerIdx].flower === 'Tulip' && <TulipIllustration className="w-full h-auto" />}
                      {flowerSurprises[flowerIdx].flower === 'Lily' && <LilyIllustration className="w-full h-auto" />}
                      {flowerSurprises[flowerIdx].flower === 'Peony' && <PeonyIllustration className="w-full h-auto" />}
                    </div>
                    <p className="font-script text-2xl text-[#30251F]">
                      {flowerSurprises[flowerIdx].note}
                    </p>
                  </motion.div>
                ) : (
                  <p className="font-body italic text-sm text-[#765B46]/80">
                    Tap below to reveal a flower and a handwritten note.
                  </p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            onClick={handleFlowerSurprise}
            className="mx-auto inline-flex items-center gap-2 px-6 py-2.5 rounded-sm border border-[#765B46]/45 bg-[#E9DCC5]/60 text-[#30251F] font-heading text-sm tracking-wider uppercase hover:bg-[#E9DCC5] transition-colors cursor-pointer"
          >
            <Flower2 className="w-3.5 h-3.5 text-[#89947A]" />
            <span>Reveal a flower</span>
          </button>
        </div>
      </div>

      {/* 10.4 Vintage Polaroid Memory Gallery */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-lg mx-auto mb-12"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Keepsakes
        </p>
        <h2 className="font-title text-3xl sm:text-4xl text-[#30251F] font-normal mb-2">
          {memoriesGallery.heading}
        </h2>
        <p className="font-body italic text-base text-[#765B46]">
          {memoriesGallery.subtitle}
        </p>
        <OrnamentalDivider />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7">
        {polaroids.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            whileHover={{ y: -5, rotate: 0 }}
            className={`relative bg-[#F4EBDD] p-3.5 pb-5 rounded-[2px] border border-[#765B46]/25 shadow-md hover:shadow-xl transition-all duration-300 ${item.rotation}`}
          >
            <div className="scrapbook-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4" aria-hidden="true" />

            {/* Photo slot */}
            <div
              onClick={() => setZoomed(item)}
              className="relative aspect-[4/5] bg-[#E9DCC5] border border-[#765B46]/20 overflow-hidden mb-3 flex items-center justify-center cursor-pointer"
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-full object-cover sepia-[0.14]"
                />
              ) : (
                <div className="text-center p-4 text-[#765B46]/70">
                  <ImageIcon className="w-6 h-6 mx-auto mb-1.5 stroke-[1.3]" />
                  <span className="font-heading italic text-xs uppercase tracking-wider block">
                    Photo Placeholder
                  </span>
                </div>
              )}
            </div>

            {/* Caption */}
            <div className="text-center px-1">
              <p className="font-script text-xl text-[#30251F] leading-snug">
                {item.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 10.5 Optional Countdown (Only rendered when nextMeetingDate is configured) */}
      {timeLeft && (
        <div className="max-w-lg mx-auto mt-16 antique-parchment rounded-sm p-6 border border-[#765B46]/25 text-center">
          <p className="font-heading italic text-xs tracking-[0.2em] uppercase text-[#89947A] mb-3">
            {meta.nextMeetingLabel}
          </p>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Mins', val: timeLeft.minutes },
              { label: 'Secs', val: timeLeft.seconds },
            ].map((unit) => (
              <div key={unit.label} className="bg-[#E9DCC5]/60 rounded-sm py-3 border border-[#765B46]/15">
                <span className="font-title text-2xl text-[#30251F] block">
                  {String(unit.val).padStart(2, '0')}
                </span>
                <span className="font-heading italic text-[11px] uppercase tracking-wider text-[#765B46]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zoom Lightbox */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#211C1B]/75 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e: React.MouseEvent) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#F4EBDD] p-4 pb-6 rounded-sm border border-[#765B46]/30 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close photograph"
                className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-[#F4EBDD] border border-[#765B46]/30 text-[#30251F] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-[4/5] bg-[#E9DCC5] border border-[#765B46]/20 overflow-hidden mb-3 flex items-center justify-center">
                {zoomed.imageUrl ? (
                  <img src={zoomed.imageUrl} alt={zoomed.caption} className="w-full h-full object-cover" />
                ) : (
                  <span className="font-heading italic text-sm text-[#765B46]">
                    Upload a photo or set imageUrl in worldContent.ts
                  </span>
                )}
              </div>
              <p className="font-script text-2xl text-center text-[#30251F]">{zoomed.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
