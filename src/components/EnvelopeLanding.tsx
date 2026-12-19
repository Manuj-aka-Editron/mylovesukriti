import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { worldContent } from '../content/worldContent';

interface EnvelopeLandingProps {
  onOpen: () => void;
}

function playPaperUnsealChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // Gentle warm harp-like chord (F4 - A4 - C5)
    [349.23, 440.0, 523.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.05, now + i * 0.08 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.45);
    });
  } catch {
    // Ignore audio context errors
  }
}

export const EnvelopeLanding: React.FC<EnvelopeLandingProps> = ({ onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const { opening } = worldContent;

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    if (soundEnabled) {
      playPaperUnsealChime();
    }
    window.setTimeout(() => {
      onOpen();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-8 overflow-hidden bg-[#211C1B]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(33,28,27,0.55), rgba(48,37,31,0.72)), url("./assets/textures/wood-desk.png")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle film grain */}
      <div className="film-grain-overlay fixed inset-0 z-0" />

      {/* Warm candlelight glow (top-left) */}
      <div
        className="pointer-events-none absolute -top-16 -left-16 w-[380px] h-[380px] rounded-full blur-[90px] animate-candle"
        style={{ background: 'radial-gradient(circle, rgba(213,180,122,0.34) 0%, rgba(197,143,138,0.12) 55%, transparent 100%)' }}
        aria-hidden="true"
      />

      {/* Candlelight SVG vignette (left desk edge) */}
      <div className="hidden sm:flex flex-col items-center absolute bottom-10 left-10 opacity-85 pointer-events-none" aria-hidden="true">
        <div className="w-16 h-16 rounded-full bg-[#D5B47A]/25 blur-xl -mb-10 animate-candle" />
        <svg width="46" height="90" viewBox="0 0 46 90" fill="none">
          {/* Flame */}
          <path d="M23 6 C27 14, 28 20, 23 24 C18 20, 19 14, 23 6 Z" fill="#D5B47A" />
          <path d="M23 11 C25 16, 25 20, 23 22 C21 20, 21 16, 23 11 Z" fill="#F4EBDD" />
          {/* Wick */}
          <line x1="23" y1="24" x2="23" y2="28" stroke="#211C1B" strokeWidth="1.2" />
          {/* Candle wax */}
          <rect x="13" y="28" width="20" height="44" rx="2" fill="#F4EBDD" fillOpacity="0.9" />
          <path d="M13 32 Q17 37 19 32 Q22 39 25 32 Q29 36 33 32" stroke="#D7C3A5" strokeWidth="1.2" fill="none" />
          {/* Brass saucer */}
          <ellipse cx="23" cy="74" rx="20" ry="5" fill="#D5B47A" fillOpacity="0.7" />
        </svg>
      </div>

      {/* Small vase of flowers on right desk edge */}
      <div className="hidden sm:block absolute bottom-8 right-10 opacity-80 pointer-events-none animate-sway" aria-hidden="true">
        <svg width="96" height="140" viewBox="0 0 96 140" fill="none">
          {/* Stems */}
          <path d="M48 84 C44 60, 38 42, 32 24" stroke="#89947A" strokeWidth="1.8" />
          <path d="M48 84 C48 58, 50 36, 52 16" stroke="#89947A" strokeWidth="1.8" />
          <path d="M48 84 C54 62, 62 46, 68 30" stroke="#89947A" strokeWidth="1.8" />
          {/* Small ivory lilies & blush buds */}
          <path d="M32 24 C25 18, 26 10, 32 7 C38 10, 39 18, 32 24 Z" fill="#E8C6C1" fillOpacity="0.9" />
          <path d="M52 16 C44 10, 46 2, 52 0 C58 2, 60 10, 52 16 Z" fill="#F4EBDD" />
          <path d="M68 30 C62 24, 63 17, 68 14 C73 17, 74 24, 68 30 Z" fill="#C58F8A" fillOpacity="0.85" />
          {/* Ceramic vase */}
          <path d="M34 82 C30 98, 28 122, 36 130 L60 130 C68 122, 66 98, 62 82 Z" fill="#E9DCC5" fillOpacity="0.85" stroke="#765B46" strokeWidth="1" />
          <ellipse cx="48" cy="82" rx="14" ry="3.5" fill="#D7C3A5" />
        </svg>
      </div>

      {/* Sound effect toggle (off by default) */}
      <button
        type="button"
        onClick={() => setSoundEnabled((s) => !s)}
        className="absolute top-5 right-5 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D7C3A5]/30 bg-[#30251F]/70 text-[#F4EBDD]/85 text-xs font-body hover:border-[#D5B47A]/60 transition-colors cursor-pointer"
      >
        {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#D5B47A]" /> : <VolumeX className="w-3.5 h-3.5" />}
        <span>{soundEnabled ? 'Sound on' : 'Sound off'}</span>
      </button>

      {/* Center Envelope Stage */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
        {/* Vintage Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={handleOpen}
          role="button"
          tabIndex={0}
          onKeyDown={(e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') handleOpen();
          }}
          aria-label="Open your little world envelope"
          className="relative w-full max-w-[330px] sm:max-w-[380px] h-[220px] sm:h-[245px] mb-8 cursor-pointer group focus:outline-none"
          style={{ perspective: '1100px' }}
        >
          {/* Desk shadow */}
          <div className="absolute -bottom-4 inset-x-6 h-7 bg-black/45 blur-lg rounded-full" />

          <div className="relative w-full h-full bg-[#F4EBDD] rounded-sm border border-[#765B46]/40 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
            {/* Postage Stamp */}
            <div
              className={`absolute top-3.5 right-3.5 w-11 h-14 vintage-postage p-1 flex flex-col items-center justify-center z-20 transition-opacity duration-500 ${
                isOpening ? 'opacity-0' : 'opacity-90'
              }`}
            >
              <span className="font-heading italic text-[9px] uppercase tracking-widest text-[#765B46]">
                Post
              </span>
              <span className="font-signature text-lg text-[#30251F] leading-none mt-0.5">
                J.
              </span>
            </div>

            {/* Handwritten address on front / emerging letter */}
            <motion.div
              initial={false}
              animate={isOpening ? { y: -88, opacity: 1 } : { y: 0, opacity: 0.96 }}
              transition={{ duration: 0.85, delay: 0.3, ease: 'easeOut' }}
              className="absolute inset-x-5 top-4 bottom-4 bg-[#FAF3E8] border border-[#765B46]/20 shadow-md p-5 text-left z-10 overflow-hidden"
            >
              <p className="font-script text-2xl sm:text-3xl text-[#30251F] leading-snug">
                {opening.envelopeHeading}
              </p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpening ? 1 : 0.7 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="font-body italic text-xs sm:text-sm text-[#765B46] mt-2"
              >
                {isOpening ? 'For every quiet hour, every mile, and every thought...' : opening.envelopeSubheading}
              </motion.p>
            </motion.div>

            {/* Envelope Pocket */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                background: 'linear-gradient(to top right, #E9DCC5 50%, transparent 50%), linear-gradient(to top left, #E1D2B8 50%, transparent 50%)',
                clipPath: 'polygon(0 28%, 50% 62%, 100% 28%, 100% 100%, 0 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-[56%] z-20 pointer-events-none border-t border-[#765B46]/20"
              style={{
                background: 'linear-gradient(180deg, #EFE3CE 0%, #E9DCC5 100%)',
                clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
              }}
            />

            {/* Top Flap */}
            <motion.div
              initial={false}
              animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-[58%] origin-top"
              style={{
                zIndex: isOpening ? 5 : 30,
                transformStyle: 'preserve-3d',
                background: 'linear-gradient(180deg, #F4EBDD 0%, #E9DCC5 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                filter: 'drop-shadow(0 3px 5px rgba(33, 28, 27, 0.22))',
              }}
            />

            {/* Wax Seal (breaks gently on click) */}
            <motion.div
              initial={false}
              animate={
                isOpening
                  ? { scale: 1.18, opacity: 0, rotate: 8 }
                  : { scale: 1, opacity: 1, rotate: 0 }
              }
              transition={{ duration: 0.4 }}
              className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full antique-wax-seal flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
            >
              <div className="w-10 h-10 rounded-full border border-[#F4EBDD]/35 flex items-center justify-center">
                <span className="font-signature text-2xl text-[#F4EBDD] leading-none pt-1 pr-0.5">
                  J
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Headings beneath envelope */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="font-title text-3xl sm:text-4xl text-[#F4EBDD] font-normal tracking-tight mb-2"
        >
          {opening.envelopeHeading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-body italic text-sm sm:text-base text-[#D7C3A5] mb-7"
        >
          {opening.envelopeSubheading}
        </motion.p>

        {/* Open Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          className="px-8 py-3.5 rounded-sm bg-[#F4EBDD] text-[#30251F] font-heading text-base sm:text-lg tracking-wide border border-[#D5B47A]/60 shadow-xl transition-all duration-300 hover:bg-[#E9DCC5] hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer disabled:opacity-75"
        >
          {isOpening ? 'Opening your letter...' : opening.buttonText}
        </motion.button>
      </div>
    </motion.div>
  );
};
