'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import { Pause, Play, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HugeiconsIcon } from '@hugeicons/react';
import { VolumeHighIcon, VolumeLowIcon } from '@hugeicons/core-free-icons';
import ElasticSlider from '@/components/ui/ElasticSlider';

const BGM_SRC =
  process.env.NEXT_PUBLIC_BGM_URL || encodeURI('/The Weeknd, Playboi Carti - Timeless.mp3');
const COVER_SRC = '/timeless-cover.webp';
const START_SECOND = 17;
const DEFAULT_VOLUME = 55;

export function MusicPlayer() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin') || pathname?.startsWith('/dashboard');

  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(DEFAULT_VOLUME);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(DEFAULT_VOLUME);

  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio(BGM_SRC);
    audio.preload = 'none';
    audio.volume = volumeRef.current / 100;

    const setStartSecond = () => {
      try {
        if (audio.currentTime < START_SECOND) {
          audio.currentTime = START_SECOND;
        }
      } catch {
        // Metadata not ready yet
      }
    };

    audio.addEventListener('loadedmetadata', setStartSecond);
    audio.addEventListener('canplay', setStartSecond);

    const handleEnded = () => {
      try {
        audio.currentTime = START_SECOND;
        audio.play().catch(() => {});
      } catch {
        // Ignored
      }
    };
    audio.addEventListener('ended', handleEnded);

    const handlePlay = () => {
      setIsPlaying(true);
      window.dispatchEvent(new CustomEvent('music-status', { detail: { isPlaying: true } }));
    };

    const handlePause = () => {
      setIsPlaying(false);
      window.dispatchEvent(new CustomEvent('music-status', { detail: { isPlaying: false } }));
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    audioRef.current = audio;
    return audio;
  }, []);

  const startPlayback = useCallback(() => {
    const audio = getAudio();
    if (!audio.paused) return;

    if (audio.currentTime < START_SECOND) {
      try {
        audio.currentTime = START_SECOND;
      } catch {
        // Metadata not ready yet
      }
    }

    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch((err) => {
        console.log('Audio playback prevented:', err);
      });
  }, [getAudio]);

  const togglePlay = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      const audio = getAudio();

      if (!audio.paused) {
        audio.pause();
        setIsPlaying(false);
      } else {
        startPlayback();
      }
    },
    [getAudio, startPlayback]
  );

  useEffect(() => {
    if (isAdminRoute) return;

    const handleStartMusicEvent = () => startPlayback();
    const handleToggleMusicEvent = () => togglePlay();

    window.addEventListener('start-music', handleStartMusicEvent);
    window.addEventListener('toggle-music', handleToggleMusicEvent);

    return () => {
      window.removeEventListener('start-music', handleStartMusicEvent);
      window.removeEventListener('toggle-music', handleToggleMusicEvent);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    };
  }, [isAdminRoute, startPlayback, togglePlay]);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDownOutside = (e: globalThis.PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleOpenAndPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(true);
    startPlayback();
  };

  const handleVolumeChange = (nextVolume: number) => {
    const clamped = Math.min(100, Math.max(0, Math.round(nextVolume)));
    volumeRef.current = clamped;
    setVolume(clamped);

    const audio = audioRef.current;
    if (audio) {
      audio.volume = clamped / 100;
      audio.muted = clamped === 0;
    }
  };

  if (isAdminRoute) {
    return null;
  }

  return (
    <div ref={containerRef} className="no-print fixed bottom-6 right-6 z-40 select-none">
      <AnimatePresence mode="wait" initial={false}>
        {!isOpen ? (
          <motion.button
            key="music-cover-trigger"
            type="button"
            onClick={handleOpenAndPlay}
            aria-label={isPlaying ? 'Open music player controls' : 'Play music and open player'}
            aria-expanded={false}
            title="Timeless — The Weeknd, Playboi Carti"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative block w-12 h-12 sm:w-13 sm:h-13 rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer shadow-[0_10px_28px_rgba(0,0,0,0.28)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.65)] hover:scale-105 active:scale-95 ${
              isPlaying
                ? 'border-primary/70 ring-2 ring-primary/35'
                : 'border-neutral-300/80 dark:border-white/15 hover:border-primary/60'
            }`}
          >
            <img
              src={COVER_SRC}
              alt="The Weeknd, Playboi Carti - Timeless"
              draggable={false}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </motion.button>
        ) : (
          <motion.div
            key="music-expanded-card"
            role="region"
            aria-label="Music player controls"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[292px] sm:w-[320px] rounded-3xl bg-white/92 dark:bg-[#0E0E12]/92 backdrop-blur-2xl border border-neutral-300/80 dark:border-white/15 shadow-[0_18px_48px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_56px_rgba(0,0,0,0.72)] p-4 text-neutral-900 dark:text-white origin-bottom-right"
          >
            {/* Track Header */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`relative w-11 h-11 rounded-xl overflow-hidden border shrink-0 transition-all ${
                    isPlaying
                      ? 'border-primary/60 ring-2 ring-primary/20'
                      : 'border-neutral-200/80 dark:border-white/10'
                  }`}
                >
                  <img
                    src={COVER_SRC}
                    alt="The Weeknd, Playboi Carti - Timeless"
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isPlaying ? 'bg-primary animate-pulse' : 'bg-neutral-400 dark:bg-neutral-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-primary">
                      {volume === 0 ? 'Muted' : isPlaying ? 'Now Playing' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-sm font-display font-bold truncate mt-0.5 text-neutral-950 dark:text-white">
                    Timeless
                  </p>
                  <p className="text-[11px] font-sans truncate text-neutral-500 dark:text-neutral-400">
                    The Weeknd, Playboi Carti
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  title={isPlaying ? 'Pause' : 'Play'}
                  className="w-9 h-9 rounded-full bg-primary hover:bg-tertiary flex items-center justify-center transition-transform active:scale-95 cursor-pointer shadow-sm"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 translate-x-[0.5px]" />}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  aria-label="Minimize music player"
                  title="Minimize"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/70 dark:hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Elastic Volume Slider */}
            <div className="mt-3 pt-2.5 border-t border-neutral-200/80 dark:border-white/10 px-1">
              <ElasticSlider
                value={volume}
                startingValue={0}
                maxValue={100}
                stepSize={1}
                onChange={handleVolumeChange}
                leftIcon={<HugeiconsIcon icon={VolumeLowIcon} size={18} strokeWidth={1.75} />}
                rightIcon={<HugeiconsIcon icon={VolumeHighIcon} size={18} strokeWidth={1.75} />}
                valuePosition="top"
                formatValue={(val) => `${Math.round(val)}%`}
                rangeColor="var(--color-primary, #FF5A1F)"
                iconColor="currentColor"
                thickness={6}
                activeThickness={11}
                maxStretch={24}
                bounce={0.55}
                restOpacity={0.85}
                ariaLabel="Music volume"
                className="!w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default MusicPlayer;
