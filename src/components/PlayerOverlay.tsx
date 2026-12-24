import { useEffect, useState } from 'react';
import { Pause, Play, Subtitles, Volume2, VolumeX, X } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { formatPlaybackTime } from '../utils/catalog';
import { HalftoneBackdrop } from './HalftoneBackdrop';

interface PlayerOverlayProps {
  item: TitleItem | null;
  onClose: () => void;
}

const PREVIEW_DURATION = 180;

export function PlayerOverlay({ item, onClose }: PlayerOverlayProps) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [subtitles, setSubtitles] = useState(true);
  const [elapsed, setElapsed] = useState(14);

  useEffect(() => {
    if (!item) return;
    setPlaying(true);
    setElapsed(14);
  }, [item?.id]);

  useEffect(() => {
    if (!item || !playing) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => (prev >= PREVIEW_DURATION ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [item, playing]);

  if (!item) return null;

  const progress = Math.min(100, (elapsed / PREVIEW_DURATION) * 100);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex flex-col justify-between bg-[#020703]"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing preview for ${item.title}`}
    >
      {/* Atmospheric widescreen halftone + tone stage backdrop */}
      <HalftoneBackdrop variant="player" accentHex={item.accentHex} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 75% 65% at 50% 45%, ${item.accentHex}30 0%, ${item.bgTo}65 40%, #020703 88%)`,
        }}
      />

      {/* Top minimal chrome */}
      <div className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
        <div>
          <p className="text-[12px] font-medium tracking-[0.08em] text-[#fd3e00] uppercase">
            Preview Stage · {item.format}
          </p>
          <h2 className="font-display text-[20px] font-bold text-white sm:text-[24px]">
            {item.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close player"
          className="glass-dock inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#fd3e00]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Center focal composition */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 text-center">
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause preview' : 'Play preview'}
          className="group glass-dock flex h-20 w-20 items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-105 hover:text-[#fd3e00]"
        >
          {playing ? (
            <Pause className="h-8 w-8" />
          ) : (
            <Play className="ml-1 h-8 w-8 fill-current" />
          )}
        </button>
        <p className="mt-6 text-[14px] font-medium tracking-[0.02em] text-white/85">
          {subtitles ? `“${item.tagline}”` : 'Subtitles off'}
        </p>
        <p className="mt-2 text-[12px] text-[#a7b8a8]">
          {item.director} · {item.networkLabel} · {item.runtime}
        </p>
      </div>

      {/* Bottom glass control bar */}
      <div className="relative z-10 px-4 pb-6 sm:px-8 sm:pb-8">
        <div className="glass-dock mx-auto max-w-4xl rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center gap-3">
            <span className="w-11 text-[12px] font-medium tabular-nums text-white/85">
              {formatPlaybackTime(elapsed)}
            </span>
            <input
              type="range"
              aria-label="Preview scrubber"
              min={0}
              max={PREVIEW_DURATION}
              value={elapsed}
              onChange={(e) => setElapsed(Number(e.target.value))}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#fd3e00]"
              style={{
                background: `linear-gradient(to right, #fd3e00 ${progress}%, rgba(255,255,255,0.18) ${progress}%)`,
              }}
            />
            <span className="w-11 text-right text-[12px] font-medium tabular-nums text-white/65">
              {formatPlaybackTime(PREVIEW_DURATION)}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#fd3e00]"
                aria-label={playing ? 'Pause' : 'Play'}
              >
                {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 fill-current" />}
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#fd3e00]"
                aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              >
                {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSubtitles((s) => !s)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-colors ${
                subtitles
                  ? 'bg-[#fd3e00]/20 text-[#fd3e00] ring-1 ring-[#fd3e00]/45'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
              aria-pressed={subtitles}
            >
              <Subtitles className="h-4 w-4" />
              Captions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
