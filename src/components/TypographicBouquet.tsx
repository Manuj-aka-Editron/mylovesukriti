import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Sparkles, CheckCircle2, Sprout } from 'lucide-react';
import { worldContent } from '../content/worldContent';
import loveLanguagesData from '../data/loveLanguages.json';
import bouquetGeometry from '../data/bouquetGeometry.json';
import { OrnamentalDivider } from './BotanicalArt';

interface LoveLanguage {
  language: string;
  phrase: string;
  transliteration: string;
  script: string;
  verified: boolean;
}

interface RibItem {
  id: string;
  d: string;
  langIndex: number;
  fontSize: number;
  color: string;
  opacity: number;
}

interface PetalItem {
  id: string;
  outline: string;
  fill: string;
  stroke: string;
  ribs: RibItem[];
}

interface FlowerGroup {
  id: 'lily' | 'tulip' | 'peony';
  name: string;
  petals: PetalItem[];
  centers: { cx: number; cy: number; r: number }[];
}

const LANGUAGES = loveLanguagesData as LoveLanguage[];
const FLOWERS = bouquetGeometry.flowers as FlowerGroup[];

export const TypographicBouquet: React.FC = () => {
  const { bouquetSection } = worldContent;

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const pinchDistRef = useRef<number | null>(null);

  const [selectedFlower, setSelectedFlower] = useState<'lily' | 'tulip' | 'peony' | null>(null);
  const [activeLangIdx, setActiveLangIdx] = useState<number>(0);
  const [hasGrown, setHasGrown] = useState(false);
  const [growthCycle, setGrowthCycle] = useState(0);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasGrown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleReplayGrowth = () => {
    setHasGrown(true);
    setGrowthCycle((c) => c + 1);
  };

  const activeLang = LANGUAGES[activeLangIdx % LANGUAGES.length];

  const getFlowerCaption = (id: 'lily' | 'tulip' | 'peony') => {
    if (id === 'tulip') return bouquetSection.tulipCaption;
    if (id === 'lily') return bouquetSection.lilyCaption;
    return bouquetSection.peonyCaption;
  };

  const clampScale = (s: number) => Math.min(4.2, Math.max(1, Number(s.toFixed(2))));

  const handleResetView = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && scale === 1 && e.deltaY > 0) return; // Allow normal scroll down when unzoomed
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setScale((prev) => {
      const next = clampScale(prev + delta);
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (scale <= 1) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || scale <= 1) return;
    const maxOffset = (scale - 1) * 180;
    const nx = Math.max(-maxOffset, Math.min(maxOffset, e.clientX - dragStartRef.current.x));
    const ny = Math.max(-maxOffset, Math.min(maxOffset, e.clientY - dragStartRef.current.y));
    setPan({ x: nx, y: ny });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (pinchDistRef.current !== null) {
        const diff = (dist - pinchDistRef.current) * 0.008;
        setScale((prev) => {
          const next = clampScale(prev + diff);
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
      pinchDistRef.current = dist;
    }
  };

  const handleTouchEnd = () => {
    pinchDistRef.current = null;
  };

  return (
    <section id="languages-of-love" className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Header Above Bouquet */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <p className="font-heading italic text-xs tracking-[0.22em] uppercase text-[#89947A] mb-2">
          Botanical Typography Art · {LANGUAGES.length} Verified Languages
        </p>
        <h2 className="font-title text-3xl sm:text-4xl md:text-[42px] text-[#30251F] font-normal leading-snug mb-3">
          {bouquetSection.aboveTitle}
        </h2>
        <p className="font-body italic text-base sm:text-lg text-[#765B46]">
          “{bouquetSection.subtitle}”
        </p>
        <OrnamentalDivider />
      </motion.div>

      {/* Flower Selector & Zoom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 max-w-4xl mx-auto mb-4">
        <div className="flex flex-wrap items-center gap-2">
          {(['lily', 'tulip', 'peony'] as const).map((fid) => {
            const label = fid === 'lily' ? 'Lilies' : fid === 'tulip' ? 'Tulips' : 'Peonies';
            const active = selectedFlower === fid;
            return (
              <button
                key={fid}
                type="button"
                onClick={() => setSelectedFlower(active ? null : fid)}
                className={`px-3.5 py-1.5 rounded-sm text-xs font-heading tracking-wider uppercase border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#30251F] text-[#F4EBDD] border-[#30251F]'
                    : 'bg-[#F4EBDD] text-[#30251F] border-[#765B46]/35 hover:border-[#30251F]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleReplayGrowth}
            aria-label="Replay flower growth animation"
            className="px-3 py-2 rounded-sm bg-[#F4EBDD] border border-[#765B46]/35 text-xs font-heading tracking-wider uppercase text-[#30251F] hover:bg-[#E9DCC5] flex items-center gap-1.5 cursor-pointer"
          >
            <Sprout className="w-3.5 h-3.5 text-[#89947A]" />
            <span>Grow again</span>
          </button>
          <button
            type="button"
            onClick={() => setScale((s) => clampScale(s + 0.5))}
            aria-label="Zoom in bouquet"
            className="p-2 rounded-sm bg-[#F4EBDD] border border-[#765B46]/35 text-[#30251F] hover:bg-[#E9DCC5] cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setScale((s) => {
                const next = clampScale(s - 0.5);
                if (next === 1) setPan({ x: 0, y: 0 });
                return next;
              });
            }}
            aria-label="Zoom out bouquet"
            className="p-2 rounded-sm bg-[#F4EBDD] border border-[#765B46]/35 text-[#30251F] hover:bg-[#E9DCC5] cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset zoom view"
            className="px-3 py-2 rounded-sm bg-[#F4EBDD] border border-[#765B46]/35 text-xs font-heading tracking-wider uppercase text-[#30251F] hover:bg-[#E9DCC5] flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset ({scale.toFixed(1)}x)</span>
          </button>
        </div>
      </div>

      {/* Interactive Gallery Art Frame (Bounded so zoom never breaks mobile layout) */}
      <div
        ref={viewportRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`relative max-w-4xl mx-auto rounded-sm border border-[#765B46]/40 bg-[#211C1B] shadow-2xl overflow-hidden select-none ${
          scale > 1 ? 'cursor-grab active:cursor-grabbing touch-none' : ''
        }`}
      >
        {/* Subtle Gold Inner Museum Frame */}
        <div
          className="pointer-events-none absolute inset-3 border border-[#D5B47A]/25 z-20"
          aria-hidden="true"
        />

        {/* Zoomable & Pannable Stage */}
        <div
          key={growthCycle}
          className="relative w-full transition-transform duration-150 ease-out"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transformOrigin: 'center center',
          }}
        >
          {/* High-res Pillow Stems, Foliage & Ribbon Tie — grows upward from the base */}
          <motion.img
            src="./assets/flowers/bouquet-stems.png"
            alt="Botanical stems and foliage"
            className="w-full h-auto block pointer-events-none"
            loading="lazy"
            initial={{ clipPath: 'inset(92% 0% 0% 0%)', opacity: 0.4 }}
            animate={
              hasGrown
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                : { clipPath: 'inset(92% 0% 0% 0%)', opacity: 0.4 }
            }
            transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Typographic SVG Petals Overlay — blooms flower by flower like love growing day by day */}
          <svg
            viewBox={`0 0 ${bouquetGeometry.width} ${bouquetGeometry.height}`}
            className="absolute inset-0 w-full h-full z-10"
            role="img"
            aria-label="Typographic bouquet of Lilies, Tulips, and Peonies constructed from multilingual expressions of I love you"
          >
            <defs>
              {FLOWERS.map((flower) =>
                flower.petals.map((petal) =>
                  petal.ribs.map((rib) => (
                    <path key={`def-${rib.id}`} id={rib.id} d={rib.d} />
                  ))
                )
              )}
            </defs>

            {FLOWERS.map((flower) => {
              const isDimmed = selectedFlower !== null && selectedFlower !== flower.id;
              const baseDelay = flower.id === 'tulip' ? 1.1 : flower.id === 'lily' ? 1.7 : 2.3;
              return (
                <g
                  key={flower.id}
                  onClick={() => setSelectedFlower(selectedFlower === flower.id ? null : flower.id)}
                  className="cursor-pointer transition-opacity duration-300"
                  style={{ opacity: isDimmed ? 0.25 : 1 }}
                >
                  {flower.petals.map((petal, pIdx) => (
                    <motion.g
                      key={petal.id}
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={
                        hasGrown
                          ? { opacity: 1, scale: 1 }
                          : { opacity: 0, scale: 0.88 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: baseDelay + pIdx * 0.055,
                        ease: 'easeOut',
                      }}
                      style={{ transformOrigin: '50% 60%' }}
                    >
                      {/* Delicate semi-transparent petal wash */}
                      <path
                        d={petal.outline}
                        fill={petal.fill}
                        fillOpacity={selectedFlower === flower.id ? 0.14 : 0.08}
                        stroke={petal.stroke}
                        strokeOpacity={selectedFlower === flower.id ? 0.45 : 0.22}
                        strokeWidth={selectedFlower === flower.id ? 1.1 : 0.6}
                      />

                      {/* Curved Multilingual Typography forming the petal */}
                      {petal.ribs.map((rib) => {
                        const lang = LANGUAGES[rib.langIndex % LANGUAGES.length];
                        const repeatedPhrase = `${lang.phrase} · ${lang.phrase} · ${lang.phrase}`;
                        return (
                          <text
                            key={rib.id}
                            fill={rib.color}
                            fillOpacity={rib.opacity}
                            fontSize={rib.fontSize}
                            fontFamily="var(--font-unicode)"
                            letterSpacing="0.4px"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedFlower(flower.id);
                              setActiveLangIdx(rib.langIndex);
                            }}
                            className="hover:fill-[#D5B47A] transition-colors"
                          >
                            <textPath href={`#${rib.id}`} startOffset="2%">
                              {repeatedPhrase}
                            </textPath>
                          </text>
                        );
                      })}
                    </motion.g>
                  ))}

                  {/* Golden pollen centers for Lilies & Peonies */}
                  {flower.centers.map((c, idx) => (
                    <motion.g
                      key={`${flower.id}-c-${idx}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={hasGrown ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ duration: 0.7, delay: baseDelay + 0.5 }}
                    >
                      <circle cx={c.cx} cy={c.cy} r={c.r} fill="#D5B47A" fillOpacity="0.45" />
                      <circle cx={c.cx} cy={c.cy} r={c.r * 0.45} fill="#F4EBDD" fillOpacity="0.85" />
                    </motion.g>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Zoom instruction hint */}
        <div className="relative z-20 bg-[#1A1514]/90 border-t border-[#D5B47A]/20 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7C3A5]/85 font-body italic">
          <span>Tap any flower or zoom in to inspect individual languages</span>
          <span>Pinch or scroll to zoom · Drag to pan</span>
        </div>
      </div>

      {/* Interactive Translation Explorer & Selected Flower Caption */}
      <div className="max-w-4xl mx-auto mt-6 grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Flower Story Caption */}
        <div className="md:col-span-6 antique-parchment rounded-sm p-5 border border-[#765B46]/25">
          <p className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#89947A] mb-1">
            {selectedFlower ? `${selectedFlower.toUpperCase()} · Selected` : 'The Three Blooms'}
          </p>
          {selectedFlower ? (
            <p className="font-body italic text-base text-[#30251F] leading-relaxed">
              “{getFlowerCaption(selectedFlower)}”
            </p>
          ) : (
            <div className="space-y-2 text-sm font-body text-[#30251F]">
              <p><strong className="font-heading text-[#765B46]">Lilies:</strong> {bouquetSection.lilyCaption}</p>
              <p><strong className="font-heading text-[#765B46]">Tulips:</strong> {bouquetSection.tulipCaption}</p>
              <p><strong className="font-heading text-[#765B46]">Peonies:</strong> {bouquetSection.peonyCaption}</p>
            </div>
          )}
        </div>

        {/* Individual Translation Inspector */}
        <div className="md:col-span-6 antique-parchment rounded-sm p-5 border border-[#765B46]/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-heading italic text-xs tracking-[0.18em] uppercase text-[#765B46]">
                Petal Phrase Inspector
              </span>
              {activeLang.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-body text-[#89947A]">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified ({activeLang.script})
                </span>
              )}
            </div>
            <p className="font-unicode text-2xl text-[#30251F] mb-1">
              {activeLang.phrase}
            </p>
            <p className="font-body text-sm text-[#765B46]">
              <strong>{activeLang.language}</strong>
              {activeLang.transliteration !== activeLang.phrase
                ? ` · "${activeLang.transliteration}"`
                : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveLangIdx((i) => (i + 1) % LANGUAGES.length)}
            className="mt-4 self-start inline-flex items-center gap-1.5 text-xs font-heading tracking-wider uppercase text-[#30251F] border-b border-[#765B46]/40 hover:border-[#30251F] pb-0.5 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-[#D5B47A]" />
            <span>Explore another language ({activeLangIdx + 1}/{LANGUAGES.length})</span>
          </button>
        </div>
      </div>

      {/* Final Flower Message Below Bouquet */}
      <div className="text-center max-w-xl mx-auto mt-12 space-y-3">
        <p className="font-body text-base sm:text-lg text-[#30251F]">
          {bouquetSection.belowLine1}
        </p>
        <p className="font-body italic text-base sm:text-lg text-[#765B46]">
          {bouquetSection.belowLine2}
        </p>
        <p className="font-script text-3xl sm:text-4xl text-[#30251F] pt-2">
          {bouquetSection.belowFinal}
        </p>
      </div>
    </section>
  );
};
