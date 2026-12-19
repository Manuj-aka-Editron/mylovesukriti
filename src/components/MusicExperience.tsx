import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Upload, Music } from 'lucide-react';
import { worldContent } from '../content/worldContent';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hue: 'purple' | 'amber' | 'pink' | 'gold';
  alpha: number;
  band: number;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MusicExperience: React.FC = () => {
  const { musicExperience } = worldContent;

  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);

  const [audioSrc, setAudioSrc] = useState<string>(musicExperience.localAudioUrl);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const startAt = musicExperience.startTimeSeconds ?? 0;
  const [currentTime, setCurrentTime] = useState(startAt);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [isMuted, setIsMuted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const initializedStartRef = useRef(false);

  const syncedLines = musicExperience.syncedLines ?? [];
  const activeSyncedIndex = (() => {
    let idx = 0;
    for (let i = 0; i < syncedLines.length; i++) {
      if (currentTime >= syncedLines[i].time) idx = i;
    }
    return idx;
  })();

  const hasAudioSource = Boolean(audioSrc && audioSrc.trim() !== '');
  const hasSpotifyEmbed = Boolean(
    musicExperience.spotifyEmbedUrl && musicExperience.spotifyEmbedUrl.trim() !== ''
  );

  // Pause canvas loop when section is not visible
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Rotate poetic phrases gently while playing or viewing with Spotify embed
  useEffect(() => {
    if (ended) return;
    if (!isPlaying && !(isVisible && hasSpotifyEmbed)) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % musicExperience.poeticPhrases.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPlaying, isVisible, hasSpotifyEmbed, ended, musicExperience.poeticPhrases.length]);

  // Connect Web Audio API Analyser when audio element is played
  const ensureAudioGraph = () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }
      if (!analyserRef.current && audioCtxRef.current) {
        analyserRef.current = audioCtxRef.current.createAnalyser();
        analyserRef.current.fftSize = 256;
        analyserRef.current.smoothingTimeConstant = 0.84;
      }
      if (!sourceNodeRef.current && audioCtxRef.current && analyserRef.current) {
        sourceNodeRef.current = audioCtxRef.current.createMediaElementSource(audio);
        sourceNodeRef.current.connect(analyserRef.current);
        analyserRef.current.connect(audioCtxRef.current.destination);
      }
    } catch {
      // Fallback: audio still plays even if Web Audio analyser cannot attach
    }
  };

  // Real-time Audio-Reactive Canvas (1,500 particles + organic waveform + floating shapes)
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.clientWidth);
    let height = (canvas.height = canvas.clientHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.clientWidth;
      height = canvas.height = canvas.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = window.innerWidth < 768 ? 900 : 1600;
    const hues: Particle['hue'][] = ['purple', 'amber', 'pink', 'gold'];
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.8 + 0.5,
      hue: hues[i % hues.length],
      alpha: Math.random() * 0.5 + 0.15,
      band: i % 64,
    }));

    const freqData = new Uint8Array(128);
    let tick = 0;

    const getColor = (hue: Particle['hue'], alpha: number) => {
      switch (hue) {
        case 'purple':
          return `rgba(155, 114, 170, ${alpha})`;
        case 'amber':
          return `rgba(213, 155, 73, ${alpha})`;
        case 'pink':
          return `rgba(217, 155, 165, ${alpha})`;
        case 'gold':
          return `rgba(213, 180, 122, ${alpha})`;
      }
    };

    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      let bassEnergy = 0;
      let midEnergy = 0;

      if (isPlaying && analyserRef.current) {
        analyserRef.current.getByteFrequencyData(freqData);
        let bSum = 0;
        let mSum = 0;
        for (let i = 0; i < 12; i++) bSum += freqData[i];
        for (let i = 12; i < 48; i++) mSum += freqData[i];
        bassEnergy = bSum / (12 * 255);
        midEnergy = mSum / (36 * 255);
      } else {
        freqData.fill(0);
      }

      // Floating abstract ambient orbs (react to bass)
      const pulseRadius = 110 + bassEnergy * 95;
      const g1 = ctx.createRadialGradient(
        width * 0.28 + Math.sin(tick * 0.7) * 35,
        height * 0.42 + Math.cos(tick * 0.5) * 25,
        10,
        width * 0.28,
        height * 0.42,
        pulseRadius * 1.8
      );
      g1.addColorStop(0, `rgba(128, 80, 150, ${0.14 + bassEnergy * 0.18})`);
      g1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.72 + Math.cos(tick * 0.6) * 35,
        height * 0.58 + Math.sin(tick * 0.4) * 25,
        10,
        width * 0.72,
        height * 0.58,
        pulseRadius * 1.6
      );
      g2.addColorStop(0, `rgba(213, 155, 73, ${0.12 + midEnergy * 0.2})`);
      g2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const bandVal = isPlaying ? freqData[p.band] / 255 : 0;
        const boost = 1 + bandVal * 2.8;

        p.x += p.vx * boost + Math.sin(tick + i * 0.01) * 0.12;
        p.y += p.vy * boost - bandVal * 0.45;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dynamicAlpha = Math.min(0.95, p.alpha + bandVal * 0.55);
        const radius = p.size + bandVal * 1.6;

        ctx.fillStyle = getColor(p.hue, dynamicAlpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Organic waveform across center (active when playing)
      if (isPlaying) {
        ctx.save();
        ctx.beginPath();
        const centerY = height * 0.52;
        const step = width / 64;
        for (let i = 0; i <= 64; i++) {
          const val = (freqData[i % 64] / 255) * (42 + bassEnergy * 45);
          const waveY = centerY + Math.sin(tick * 2.5 + i * 0.35) * (8 + val);
          const x = i * step;
          if (i === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.strokeStyle = `rgba(213, 180, 122, ${0.28 + midEnergy * 0.4})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible, isPlaying]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !hasAudioSource) return;

    setEnded(false);
    setAudioError(null);
    ensureAudioGraph();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      if (!initializedStartRef.current && startAt > 0 && audio.duration > startAt) {
        audio.currentTime = startAt;
        setCurrentTime(startAt);
        initializedStartRef.current = true;
      }
      setIsLoading(true);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
          setIsPlaying(false);
          setAudioError('Could not load or play this audio file. Please check the file format or path.');
        });
    }
  };

  const handleReplay = () => {
    const audio = audioRef.current;
    if (!audio || !hasAudioSource) return;
    const resetPos = audio.duration > startAt ? startAt : 0;
    audio.currentTime = resetPos;
    setCurrentTime(resetPos);
    initializedStartRef.current = true;
    setEnded(false);
    setPhraseIndex(0);
    ensureAudioGraph();
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const val = Number(e.target.value);
    audio.currentTime = val;
    setCurrentTime(val);
    if (ended && val < duration) setEnded(false);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setVolume(val);
    setIsMuted(val === 0);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const handleLocalFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setAudioSrc(objectUrl);
    setAudioError(null);
    setEnded(false);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  return (
    <section
      id="m-experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-[#0D0A0B] text-[#F4EBDD]"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(13,10,11,0.72), rgba(21,14,17,0.82), rgba(13,10,11,0.92)), url("./assets/textures/m-atmosphere.png")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Subtle film grain */}
      <div className="film-grain-overlay absolute inset-0 z-0 opacity-60" />

      {/* Audio-Reactive Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full z-0"
        aria-hidden="true"
      />

      {/* Hidden HTML5 Audio Element */}
      {hasAudioSource && (
        <audio
          ref={audioRef}
          src={audioSrc}
          preload="metadata"
          onLoadStart={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onLoadedMetadata={() => {
            if (audioRef.current) {
              setDuration(audioRef.current.duration);
              audioRef.current.volume = volume;
              if (!initializedStartRef.current && startAt > 0 && audioRef.current.duration > startAt) {
                audioRef.current.currentTime = startAt;
                setCurrentTime(startAt);
                initializedStartRef.current = true;
              }
            }
          }}
          onTimeUpdate={() => {
            if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setEnded(true);
          }}
          onError={() => {
            setIsLoading(false);
            setIsPlaying(false);
            setAudioError('Unable to load the configured audio file.');
          }}
        />
      )}

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-heading italic text-xs tracking-[0.26em] uppercase text-[#D5B47A]/80 mb-4"
        >
          A Late-Night Listening Room
        </motion.p>

        {/* Song Title & Artist */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-title text-5xl sm:text-6xl text-[#F4EBDD] font-normal tracking-tight mb-2"
        >
          {musicExperience.title}
        </motion.h2>
        <p className="font-body italic text-base sm:text-lg text-[#D99BA5]/85 mb-12">
          {musicExperience.artist}
        </p>

        {/* Time-Synced English Lines & Poetic Storytelling Stage */}
        <div className="min-h-[140px] flex flex-col items-center justify-center mb-12 px-2">
          <AnimatePresence mode="wait">
            {ended ? (
              <motion.div
                key="ending-message"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.0 }}
                className="space-y-3 max-w-lg"
              >
                <p className="font-heading italic text-2xl sm:text-3xl text-[#F4EBDD] leading-relaxed">
                  “{musicExperience.endingLine1}”
                </p>
                <p className="font-script text-3xl sm:text-4xl text-[#D5B47A]">
                  {musicExperience.endingLine2}
                </p>
              </motion.div>
            ) : syncedLines.length > 0 && !hasSpotifyEmbed ? (
              <motion.div
                key={`synced-${activeSyncedIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.55 }}
                className="space-y-3 max-w-xl"
              >
                <p className="font-heading italic text-2xl sm:text-3xl text-[#F4EBDD] leading-relaxed">
                  “{syncedLines[activeSyncedIndex].text}”
                </p>
                {activeSyncedIndex + 1 < syncedLines.length && (
                  <p className="font-body italic text-sm text-[#D7C3A5]/45">
                    {syncedLines[activeSyncedIndex + 1].text}
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.p
                key={`phrase-${phraseIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.9 }}
                className="font-heading italic text-2xl sm:text-3xl text-[#F4EBDD]/90 max-w-lg leading-relaxed"
              >
                “{musicExperience.poeticPhrases[phraseIndex]}”
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Custom Dark Minimalistic Player */}
        <div className="max-w-lg mx-auto rounded-sm border border-[#D5B47A]/25 bg-[#161013]/85 p-6 sm:p-8 shadow-2xl">
          {hasSpotifyEmbed ? (
            <div className="space-y-4">
              <iframe
                data-testid="embed-iframe"
                title="M. — Anıl Emre Daldal"
                src={musicExperience.spotifyEmbedUrl}
                width="100%"
                height="352"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: '12px' }}
              />
            </div>
          ) : (
            <>
              {/* Audio Status */}
              {!hasAudioSource ? (
                <div className="mb-6 py-4 px-4 rounded-sm border border-[#D5B47A]/20 bg-[#211C1B]/70 text-center">
                  <Music className="w-5 h-5 text-[#D5B47A]/70 mx-auto mb-2" />
                  <p className="font-body text-sm text-[#F4EBDD]/85 mb-1">
                    No audio source is configured yet.
                  </p>
                  <p className="font-body italic text-xs text-[#D7C3A5]/70 mb-4">
                    Place your legitimate audio file in <code className="text-[#D5B47A]">public/assets/music/m.mp3</code> and set <code className="text-[#D5B47A]">localAudioUrl</code> in <code className="text-[#D5B47A]">worldContent.ts</code>, or load a file from your device below.
                  </p>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#D5B47A]/40 text-xs font-heading tracking-wider uppercase text-[#D5B47A] hover:bg-[#D5B47A]/10 cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Load Audio File</span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleLocalFileSelect}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : null}

              {audioError && (
                <p className="text-xs font-body text-[#E8C6C1] mb-4">{audioError}</p>
              )}

              {/* Progress Bar & Timestamps */}
              <div className="mb-5">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  value={currentTime}
                  onChange={handleSeek}
                  disabled={!hasAudioSource || duration === 0}
                  aria-label="Seek audio position"
                  className="w-full h-1 bg-[#30251F] rounded-lg appearance-none cursor-pointer accent-[#D5B47A] disabled:opacity-40"
                />
                <div className="flex justify-between text-[11px] font-body text-[#D7C3A5]/70 mt-1.5">
                  <span>{formatTime(currentTime)}</span>
                  <span>
                    {isLoading ? 'Loading...' : duration > 0 ? formatTime(duration) : '--:--'}
                  </span>
                </div>
              </div>

              {/* Transport & Volume Controls */}
              <div className="flex items-center justify-between gap-4">
                {/* Replay */}
                <button
                  type="button"
                  onClick={handleReplay}
                  disabled={!hasAudioSource}
                  aria-label="Replay track"
                  className="p-2.5 rounded-full border border-[#D5B47A]/25 text-[#D7C3A5] hover:text-[#F4EBDD] hover:border-[#D5B47A]/60 transition-colors disabled:opacity-35 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Play / Pause */}
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={!hasAudioSource}
                  aria-label={isPlaying ? 'Pause track' : 'Play track'}
                  className="w-14 h-14 rounded-full border border-[#D5B47A]/60 bg-[#211C1B] text-[#F4EBDD] flex items-center justify-center shadow-lg hover:bg-[#30251F] transition-all disabled:opacity-35 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 text-[#D5B47A]" />
                  ) : (
                    <Play className="w-5 h-5 text-[#D5B47A] ml-0.5" />
                  )}
                </button>

                {/* Volume */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    disabled={!hasAudioSource}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="p-2 text-[#D7C3A5] hover:text-[#F4EBDD] disabled:opacity-35 cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    disabled={!hasAudioSource}
                    aria-label="Volume control"
                    className="w-16 sm:w-20 h-1 bg-[#30251F] rounded-lg appearance-none cursor-pointer accent-[#D5B47A] disabled:opacity-35"
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
