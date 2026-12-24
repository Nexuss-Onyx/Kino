import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, ChevronLeft, ChevronRight, Info, Play } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { cycleIndex, type FeedMode } from '../utils/catalog';
import { HalftoneBackdrop, PixelDivider } from './HalftoneBackdrop';
import { PosterArt } from './PosterArt';

const AUTO_SLIDE_MS = 5600;

interface HeroCarouselProps {
  items: TitleItem[];
  activeIndex: number;
  feedMode: FeedMode;
  autoSlidePaused?: boolean;
  onFeedModeChange: (mode: FeedMode) => void;
  onIndexChange: (index: number) => void;
  onOpenDetail: (item: TitleItem) => void;
  onPlay: (item: TitleItem) => void;
  onToggleWatchlist: (id: string) => void;
  isSaved: boolean;
}

/**
 * Shortest circular offset between index and activeIndex so every slide card
 * glides continuously across the locomotive stage without teleporting.
 */
function getCircularOffset(index: number, active: number, length: number): number {
  let diff = (index - active) % length;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function HeroCarousel({
  items,
  activeIndex,
  feedMode,
  autoSlidePaused = false,
  onFeedModeChange,
  onIndexChange,
  onOpenDetail,
  onPlay,
  onToggleWatchlist,
  isSaved,
}: HeroCarouselProps) {
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [docHidden, setDocHidden] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const [isWideDesktop, setIsWideDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : true
  );
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [isTablet, setIsTablet] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 640 : true
  );

  useEffect(() => {
    const onResize = () => {
      setIsWideDesktop(window.innerWidth >= 1280);
      setIsDesktop(window.innerWidth >= 1024);
      setIsTablet(window.innerWidth >= 640);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const isPaused = autoSlidePaused || hovered || dragging || docHidden || items.length <= 1;

  // Hidden smooth locomotive auto-advance timer
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setTimeout(() => {
      onIndexChange(cycleIndex(activeIndex, 1, items.length));
    }, AUTO_SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, items.length, onIndexChange]);

  if (items.length === 0) return null;

  const safeActive = ((activeIndex % items.length) + items.length) % items.length;
  const active = items[safeActive];
  const prevIdx = cycleIndex(safeActive, -1, items.length);
  const nextIdx = cycleIndex(safeActive, 1, items.length);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onIndexChange(prevIdx);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      onIndexChange(nextIdx);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStartX.current = event.clientX;
    setDragging(true);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      setDragging(false);
      return;
    }
    const deltaX = event.clientX - dragStartX.current;
    dragStartX.current = null;
    setDragging(false);
    if (Math.abs(deltaX) > 48) {
      onIndexChange(deltaX < 0 ? nextIdx : prevIdx);
    }
  };

  // Continuous horizontal spacing calibrated per breakpoint (accounting for desktop left rail)
  const spacingPrimary = isWideDesktop ? 280 : isDesktop ? 248 : isTablet ? 215 : 196;
  const spacingSecondary = isWideDesktop ? 482 : isDesktop ? 426 : isTablet ? 372 : 340;

  return (
    <section
      aria-label="Featured showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        dragStartX.current = null;
        setDragging(false);
      }}
      className="relative overflow-hidden pt-16 pb-6 sm:pt-20 md:pt-22 md:pb-8"
    >
      {/* Signature organic halftone dot-matrix + pixel-matrix stage backdrop */}
      <HalftoneBackdrop variant="hero" accentHex={active.accentHex} />

      {/* Subtle architectural viewfinder registration ticks on desktop shoulders */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto hidden max-w-[1440px] justify-between px-10 lg:flex"
      >
        <span className="h-3 w-3 border-l border-t border-white/15" />
        <span className="h-3 w-3 border-r border-t border-white/15" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Mobile Trending / Popular segmented underline */}
        <div className="mb-4 flex items-center justify-center gap-10 md:hidden">
          {(['trending', 'popular'] as FeedMode[]).map((mode) => {
            const isActive = feedMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onFeedModeChange(mode)}
                className={`relative py-1.5 text-[15px] font-semibold capitalize transition-colors ${
                  isActive ? 'text-[#fd3e00]' : 'text-[#8ea190]'
                }`}
              >
                {mode}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#fd3e00]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Continuous Locomotive Sliding Poster Stage */}
        <div
          className="relative flex h-[346px] touch-pan-y select-none items-center justify-center sm:h-[416px] lg:h-[464px]"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            dragStartX.current = null;
            setDragging(false);
          }}
        >
          {/* Desktop prev arrow */}
          <button
            type="button"
            onClick={() => onIndexChange(prevIdx)}
            aria-label="Previous featured title"
            className="glass-dock absolute left-2 z-30 hidden h-11 w-11 items-center justify-center rounded-full text-[#f4f7f4] transition-all duration-150 hover:scale-105 hover:text-[#fd3e00] active:scale-95 md:flex lg:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {items.map((item, idx) => {
            const offset = getCircularOffset(idx, safeActive, items.length);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;

            const tx =
              offset === 0
                ? 0
                : offset === 1
                ? spacingPrimary
                : offset === -1
                ? -spacingPrimary
                : offset === 2
                ? spacingSecondary
                : -spacingSecondary;

            const scale = isCenter ? 1 : absOffset === 1 ? 0.74 : 0.56;
            const opacity = isCenter
              ? 1
              : absOffset === 1
              ? isDesktop
                ? 0.54
                : 0.44
              : isDesktop
              ? 0.28
              : 0;
            const zIndex = isCenter ? 20 : absOffset === 1 ? 10 : 5;
            const rotateY = offset === 0 ? 0 : offset > 0 ? -12 : 12;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => (isCenter ? onOpenDetail(item) : onIndexChange(idx))}
                aria-label={isCenter ? `View details for ${item.title}` : `Focus ${item.title}`}
                aria-current={isCenter ? 'true' : undefined}
                tabIndex={absOffset > 2 ? -1 : 0}
                className="group absolute w-[228px] rounded-[14px] text-left focus-visible:outline-[#fd3e00] sm:w-[272px] lg:w-[306px]"
                style={{
                  zIndex,
                  opacity,
                  transform: `translate3d(${tx}px, ${isCenter ? 0 : 8}px, 0) perspective(1100px) rotateY(${rotateY}deg) scale(${scale})`,
                  transition:
                    'transform 680ms cubic-bezier(0.22, 1, 0.36, 1), opacity 580ms cubic-bezier(0.22, 1, 0.36, 1)',
                  pointerEvents: opacity === 0 ? 'none' : 'auto',
                  willChange: 'transform, opacity',
                }}
              >
                <PosterArt
                  item={item}
                  priority={isCenter}
                  showTitle={false}
                  showChrome={isCenter}
                  className={`aspect-[2/3] w-full ${
                    isCenter
                      ? 'shadow-[0_32px_80px_rgba(0,0,0,0.8)] ring-1 ring-white/24'
                      : 'shadow-[0_18px_42px_rgba(0,0,0,0.55)] ring-1 ring-white/10 hover:ring-white/28'
                  }`}
                />
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[14px] ring-1 ring-inset ring-white/18"
                  />
                )}
              </button>
            );
          })}

          {/* Desktop next arrow */}
          <button
            type="button"
            onClick={() => onIndexChange(nextIdx)}
            aria-label="Next featured title"
            className="glass-dock absolute right-2 z-30 hidden h-11 w-11 items-center justify-center rounded-full text-[#f4f7f4] transition-all duration-150 hover:scale-105 hover:text-[#fd3e00] active:scale-95 md:flex lg:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Center Title, Unboxed Metadata, and Primary Action Row */}
        <div className="mx-auto mt-4 flex max-w-lg flex-col items-center text-center sm:mt-6">
          <div key={active.id} className="animate-hero-glide">
            <h1 className="font-display text-balance text-[26px] leading-[1.1] font-bold tracking-[-0.025em] text-[#f4f7f4] sm:text-[33px]">
              {active.title}
            </h1>

            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#a7b8a8]">
              <span className="capitalize">{active.kind === 'series' ? 'Series' : active.kind}</span>
              <span aria-hidden="true">·</span>
              <span>{active.genres.join(' · ')}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{active.year}</span>
            </p>
          </div>

          {/* Signature 3-control bar: Detail | Watch Now | Add List */}
          <div className="mt-4 flex w-full max-w-[390px] items-center justify-center gap-4 sm:mt-5 sm:gap-6">
            <button
              type="button"
              onClick={() => onOpenDetail(active)}
              className="group flex min-w-[64px] flex-col items-center gap-1.5 rounded-xl py-1 text-[#dce6dd] transition-colors hover:text-white active:scale-95"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/8 ring-1 ring-white/12 transition-colors group-hover:bg-white/16">
                <Info className="h-[18px] w-[18px]" strokeWidth={2.1} />
              </span>
              <span className="text-[12px] font-medium whitespace-nowrap">Detail</span>
            </button>

            <button
              type="button"
              onClick={() => onPlay(active)}
              className="btn-blaze inline-flex h-12 flex-1 max-w-[216px] items-center justify-center gap-2 rounded-full px-6 text-[14px] font-bold tracking-[0.04em] whitespace-nowrap"
            >
              <Play className="h-4 w-4 fill-current" />
              WATCH NOW
            </button>

            <button
              type="button"
              onClick={() => onToggleWatchlist(active.id)}
              aria-pressed={isSaved}
              className={`group flex min-w-[64px] flex-col items-center gap-1.5 rounded-xl py-1 transition-colors active:scale-95 ${
                isSaved ? 'text-[#fd3e00]' : 'text-[#dce6dd] hover:text-white'
              }`}
            >
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 transition-colors ${
                  isSaved
                    ? 'bg-[#fd3e00]/16 ring-[#fd3e00]/45'
                    : 'bg-white/8 ring-white/12 group-hover:bg-white/16'
                }`}
              >
                {isSaved ? (
                  <Check className="h-[18px] w-[18px]" strokeWidth={2.5} />
                ) : (
                  <Bookmark className="h-[18px] w-[18px]" strokeWidth={2} />
                )}
              </span>
              <span className="text-[12px] font-medium whitespace-nowrap">
                {isSaved ? 'In List' : 'Add List'}
              </span>
            </button>
          </div>

          {/* Sleek hidden-timer locomotive progress track + quiet slide count */}
          <div className="mt-4 flex items-center gap-3.5 sm:mt-5">
            <span className="text-[11px] font-medium tabular-nums tracking-[0.08em] text-[#7c917e]">
              {String(safeActive + 1).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured slides">
              {items.map((item, idx) => {
                const current = idx === safeActive;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={current}
                    aria-label={`Show ${item.title}`}
                    onClick={() => onIndexChange(idx)}
                    className={`relative h-[4px] overflow-hidden rounded-full transition-all duration-300 ${
                      current ? 'w-9 bg-white/20' : 'w-2 bg-white/22 hover:bg-white/45'
                    }`}
                  >
                    {current && (
                      <span
                        key={`${safeActive}-${feedMode}`}
                        className={`locomotive-progress-fill absolute inset-0 rounded-full bg-[#fd3e00] ${
                          isPaused ? 'paused' : ''
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="text-[11px] font-medium tabular-nums tracking-[0.08em] text-[#5c705e]">
              {String(items.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Stepped pixel-dither horizon divider separating hero stage from catalog rails */}
      <PixelDivider className="mt-6 sm:mt-8" />
    </section>
  );
}
