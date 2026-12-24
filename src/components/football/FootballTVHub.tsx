import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  Radio,
} from 'lucide-react';
import {
  CLUBS,
  FOOTBALL_VIDEOS,
  LIVE_CHANNELS,
  LIVE_HERO_EVENTS,
  OVERVIEW_CARDS,
  type FootballTVFilter,
  type FootballVideo,
  type LiveChannel,
  type LiveHeroEvent,
} from '../../data/football';
import {
  buildMixedVideoBlocks,
  filterFootballVideos,
} from '../../utils/football';
import { HalftoneBackdrop } from '../HalftoneBackdrop';
import { ClubCrest } from './ClubCrest';
import { FootballThumbArt } from './FootballThumbArt';

interface FootballTVHubProps {
  activeFilter: FootballTVFilter;
  onFilterChange: (filter: FootballTVFilter) => void;
  onWatchEvent: (event: LiveHeroEvent) => void;
  onWatchChannel: (channel: LiveChannel) => void;
  onOpenAllChannels: () => void;
  onOpenVideo: (video: FootballVideo, list: FootballVideo[]) => void;
  onFrozenHint: (label: string) => void;
  autoSlidePaused?: boolean;
}

const HERO_SLIDE_MS = 6000;
const INITIAL_CHANNEL_COUNT = 6;
const INITIAL_VIDEO_COUNT = 6;

const VIDEO_FILTERS: Array<{ id: FootballTVFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'live', label: 'Live' },
  { id: 'feed', label: 'Feed' },
];

export function FootballTVHub({
  activeFilter,
  onFilterChange,
  onWatchEvent,
  onWatchChannel,
  onOpenAllChannels,
  onOpenVideo,
  onFrozenHint,
  autoSlidePaused = false,
}: FootballTVHubProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const totalSlides = LIVE_HERO_EVENTS.length;
  const currentEvent = LIVE_HERO_EVENTS[heroIndex % totalSlides];
  const home = CLUBS[currentEvent.homeClubId];
  const away = CLUBS[currentEvent.awayClubId];
  const isPaused = autoSlidePaused || hovered;

  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setHeroIndex((i) => (i + 1) % totalSlides);
    }, HERO_SLIDE_MS);
    return () => window.clearInterval(id);
  }, [isPaused, totalSlides, heroIndex]);

  const goPrev = () => setHeroIndex((i) => (i - 1 + totalSlides) % totalSlides);
  const goNext = () => setHeroIndex((i) => (i + 1) % totalSlides);

  const previewChannels = useMemo(
    () => LIVE_CHANNELS.slice(0, INITIAL_CHANNEL_COUNT),
    []
  );

  const filteredVideos = useMemo(
    () => filterFootballVideos(FOOTBALL_VIDEOS, activeFilter),
    [activeFilter]
  );

  const visibleVideos = useMemo(
    () =>
      showAllVideos
        ? filteredVideos
        : filteredVideos.slice(0, INITIAL_VIDEO_COUNT),
    [filteredVideos, showAllVideos]
  );

  const mixedBlocks = useMemo(
    () => buildMixedVideoBlocks(visibleVideos),
    [visibleVideos]
  );

  const hasMoreVideos =
    !showAllVideos && filteredVideos.length > INITIAL_VIDEO_COUNT;

  const renderWideCard = (video: FootballVideo, className = '') => {
    const isLive = video.duration === 'LIVE';
    return (
      <button
        key={video.id}
        type="button"
        onClick={() => onOpenVideo(video, filteredVideos)}
        className={`group relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#071109] text-left ring-1 ring-white/[0.11] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:ring-[#fd3e00]/60 lg:aspect-auto lg:h-full lg:min-h-[380px] ${className}`}
      >
        <FootballThumbArt
          theme={video.artTheme}
          className="h-full w-full rounded-none ring-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/32 to-transparent"
          aria-hidden="true"
        />

        <span
          className={`absolute right-3 top-3 rounded-md px-2.5 py-0.5 text-[11px] font-bold tabular-nums backdrop-blur-md ${
            isLive
              ? 'bg-[#fd3e00] text-[#041404]'
              : 'bg-black/65 text-white ring-1 ring-white/15'
          }`}
        >
          {video.duration}
        </span>

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md ring-1 ring-white/25 transition-all duration-200 group-hover:scale-110 group-hover:bg-[#fd3e00] group-hover:text-[#041404] sm:h-14 sm:w-14">
            <Play className="ml-0.5 h-5 w-5 fill-current sm:h-6 sm:w-6" />
          </span>
        </span>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[8.5px] font-black text-white"
              style={{ backgroundColor: video.channelColor }}
              aria-hidden="true"
            >
              {video.channelCode}
            </span>
            <span className="truncate text-[12px] font-semibold text-white/85">
              {video.channel}
            </span>
            {video.verified && (
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#5fd174]" />
            )}
            <span className="ml-auto shrink-0 text-[11px] font-medium tabular-nums text-white/65">
              {video.views}
            </span>
          </div>
          <h3 className="font-display mt-1.5 line-clamp-2 text-[19px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[22px]">
            {video.title}
          </h3>
        </div>
      </button>
    );
  };

  const renderShortCard = (video: FootballVideo, className = '') => {
    const isLive = video.duration === 'LIVE';
    return (
      <button
        key={video.id}
        type="button"
        onClick={() => onOpenVideo(video, filteredVideos)}
        className={`group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#071109] text-left ring-1 ring-white/[0.1] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:ring-[#fd3e00]/55 lg:aspect-[3/4] lg:h-full ${className}`}
      >
        <FootballThumbArt
          theme={video.artTheme}
          className="h-full w-full rounded-none ring-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/92 via-black/42 to-transparent"
          aria-hidden="true"
        />

        <span
          className={`absolute right-2.5 top-2.5 rounded-md px-2 py-0.5 text-[10.5px] font-bold tabular-nums backdrop-blur-md ${
            isLive
              ? 'bg-[#fd3e00] text-[#041404]'
              : 'bg-black/65 text-white ring-1 ring-white/15'
          }`}
        >
          {video.duration}
        </span>

        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center opacity-85 transition-opacity group-hover:opacity-100"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#fd3e00] group-hover:text-[#041404]">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="font-display line-clamp-2 text-[14px] font-bold leading-[1.22] text-white sm:text-[15px]">
            {video.title}
          </p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span
              className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded text-[7.5px] font-black text-white"
              style={{ backgroundColor: video.channelColor }}
              aria-hidden="true"
            >
              {video.channelCode}
            </span>
            <span className="truncate text-[11px] font-medium text-white/75">
              {video.channel}
            </span>
            {video.verified && (
              <BadgeCheck className="h-3 w-3 shrink-0 text-[#5fd174]" />
            )}
          </div>
        </div>
      </button>
    );
  };

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10">
      <HalftoneBackdrop variant="corner" accentHex="#fd3e00" />

      {/* 1. Live Events Hero */}
      <div
        className="relative overflow-hidden rounded-[22px] bg-[var(--bg-card)] ring-1 ring-white/[0.12] shadow-[0_28px_64px_rgba(0,0,0,0.52)]"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onPointerDown={(e) => {
          pointerStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (pointerStartX.current === null) return;
          const dx = e.clientX - pointerStartX.current;
          pointerStartX.current = null;
          if (dx > 50) goPrev();
          else if (dx < -50) goNext();
        }}
      >
        <div
          key={currentEvent.id}
          className="animate-fade-in relative grid h-[215px] grid-cols-2 sm:h-[270px] lg:h-[310px]"
        >
          <div
            className="relative flex flex-col items-center justify-center p-4"
            style={{ backgroundColor: currentEvent.leftTint }}
          >
            <div className="halftone-art-layer pointer-events-none absolute inset-0 opacity-24">
              <img
                src="/assets/aistudio/0733355ca97b5e38f3263fe87bd76395_bf5af796.jpg"
                alt=""
                className="halftone-art-img"
              />
            </div>
            <ClubCrest
              clubId={currentEvent.homeClubId}
              size={74}
              className="relative z-10 drop-shadow-[0_14px_26px_rgba(0,0,0,0.35)] sm:scale-110"
            />
            <span
              className="font-display relative z-10 mt-2.5 text-[14px] font-black tracking-[-0.02em] uppercase sm:text-[17px]"
              style={{ color: currentEvent.leftInk }}
            >
              {home?.shortName}
            </span>
          </div>

          <div
            className="relative flex flex-col items-center justify-center p-4"
            style={{ backgroundColor: currentEvent.rightTint }}
          >
            <div className="halftone-art-layer pointer-events-none absolute inset-0 opacity-24">
              <img
                src="/assets/aistudio/0733355ca97b5e38f3263fe87bd76395_bf5af796.jpg"
                alt=""
                className="halftone-art-img"
              />
            </div>
            <ClubCrest
              clubId={currentEvent.awayClubId}
              size={74}
              className="relative z-10 drop-shadow-[0_14px_26px_rgba(0,0,0,0.35)] sm:scale-110"
            />
            <span
              className="font-display relative z-10 mt-2.5 text-[14px] font-black tracking-[-0.02em] uppercase sm:text-[17px]"
              style={{ color: currentEvent.rightInk }}
            >
              {away?.shortName}
            </span>
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/72 via-black/28 to-transparent"
            aria-hidden="true"
          />

          <div className="pointer-events-none absolute inset-y-0 left-1/2 flex -translate-x-1/2 flex-col items-center justify-center">
            <div className="h-full w-px bg-white/25" />
            <div className="absolute shrink-0 whitespace-nowrap rounded-xl bg-[#041404]/88 px-3.5 py-1.5 backdrop-blur-md ring-1 ring-white/20 shadow-xl">
              {currentEvent.homeScore !== undefined &&
              currentEvent.awayScore !== undefined ? (
                <span className="font-display whitespace-nowrap text-[17px] font-black tracking-[0.04em] tabular-nums text-[#f4f7f4] sm:text-[20px]">
                  {currentEvent.homeScore} — {currentEvent.awayScore}
                </span>
              ) : (
                <span className="font-display whitespace-nowrap text-[13px] font-black tracking-[0.12em] text-[#fd3e00]">
                  VS
                </span>
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {currentEvent.isLive && (
                <span className="h-2 w-2 rounded-full bg-[#fd3e00] animate-pulse" />
              )}
              <span className="font-display text-[17px] font-black tracking-[0.06em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-[21px]">
                {currentEvent.statusText}
              </span>
            </div>

            <div className="pointer-events-auto flex items-center gap-1.5">
              {LIVE_HERO_EVENTS.map((ev, idx) => {
                const active = idx === heroIndex;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setHeroIndex(idx)}
                    aria-label={`Event ${idx + 1}`}
                    className={`relative h-[5px] overflow-hidden rounded-full transition-all duration-300 ${
                      active ? 'w-9 bg-white/30' : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  >
                    {active && (
                      <span
                        key={`${ev.id}-${heroIndex}`}
                        className={`locomotive-progress-fill-live block h-full w-full rounded-full bg-[#fd3e00] ${
                          isPaused ? 'paused' : ''
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous live event"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md ring-1 ring-white/20 transition-colors hover:bg-black/70 sm:absolute sm:left-4 sm:top-1/2 sm:inline-flex sm:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next live event"
            className="hidden h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md ring-1 ring-white/20 transition-colors hover:bg-black/70 sm:absolute sm:right-4 sm:top-1/2 sm:inline-flex sm:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h2 className="font-display truncate text-[17px] font-bold tracking-[-0.02em] text-[#f4f7f4] sm:text-[19px]">
              {home?.shortName} vs {away?.shortName}
            </h2>
            <p className="truncate text-[12px] font-medium text-[#8ea190]">
              {currentEvent.channelName} · <span className="tabular-nums">{currentEvent.viewers}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => onWatchEvent(currentEvent)}
            className="btn-blaze inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-6 text-[12.5px] font-extrabold tracking-[0.06em] uppercase"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch
          </button>
        </div>
      </div>

      {/* 2. Compact current match results cards */}
      <div className="relative mt-4 grid grid-flow-col auto-cols-[minmax(138px,1fr)] gap-2.5 overflow-x-auto pb-1 no-scrollbar sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
        {OVERVIEW_CARDS.map((card) => {
          const isLive = card.statusLabel.includes("'");
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onFrozenHint(`${card.subtitle}`)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-card)] px-3.5 py-3 text-left ring-1 ring-white/[0.09] transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#fd3e00]/45"
            >
              <div
                className="pointer-events-none absolute -right-5 -top-5 h-16 w-16 rounded-full opacity-22 blur-xl"
                style={{ backgroundColor: card.accent }}
                aria-hidden="true"
              />
              {isLive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-[#fd3e00]"
                />
              )}
              <div className="relative flex items-center justify-between gap-2">
                {card.kind === 'match' && card.homeClubId && card.awayClubId ? (
                  <div className="flex items-center gap-1.5">
                    <ClubCrest clubId={card.homeClubId} size={22} />
                    <ClubCrest clubId={card.awayClubId} size={22} />
                  </div>
                ) : (
                  <ClubCrest clubId="premier-league" size={22} />
                )}
                <span
                  className={`font-display text-[11px] font-bold tracking-[0.06em] tabular-nums uppercase ${
                    isLive ? 'text-[#fd3e00]' : 'text-[#8ea190]'
                  }`}
                >
                  {card.kind === 'league' ? 'EPL' : card.statusLabel}
                </span>
              </div>

              <div className="relative mt-2.5 flex items-baseline justify-between gap-2">
                <p className="font-display text-[18px] font-bold leading-none tracking-[-0.025em] text-[#f4f7f4] tabular-nums">
                  {card.kind === 'league' ? 'Table' : card.title}
                </p>
                <p className="truncate text-[11px] font-medium text-[#8ea190]">
                  {card.subtitle.split('·')[0].trim().replace('Matchday ', 'MD ')}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3. Live Channels (6 cards preview + Show more -> 60 channels directory) */}
      <div className="relative mt-7">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-[#fd3e00]" strokeWidth={2.2} />
            <h2 className="font-display text-[18px] font-bold tracking-[-0.02em] text-[#f4f7f4]">
              Channels
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAllChannels}
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-[#fd3e00] ring-1 ring-white/10 transition-colors hover:bg-[#fd3e00] hover:text-[#041404]"
          >
            <span>Show more</span>
            <span className="tabular-nums opacity-80">({LIVE_CHANNELS.length})</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {previewChannels.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onWatchChannel(ch)}
              className="group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-card)] p-4 text-left ring-1 ring-white/[0.09] transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#fd3e00]/55 sm:min-h-[150px] sm:p-5"
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                style={{ backgroundColor: ch.accent }}
                aria-hidden="true"
              />
              <div className="halftone-art-layer pointer-events-none absolute inset-0 opacity-[0.13]">
                <img
                  src="/assets/aistudio/0733355ca97b5e38f3263fe87bd76395_bf5af796.jpg"
                  alt=""
                  className="halftone-art-img"
                  loading="lazy"
                />
              </div>

              <div className="relative flex items-center justify-between gap-2">
                <span className="font-display text-[11px] font-bold tracking-[0.12em] text-[#9eb19f] tabular-nums">
                  {ch.code}
                </span>
                {ch.isLive ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tabular-nums text-[#fd3e00]">
                    <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                      <span className="live-eq-bar h-full w-[2px] rounded-full bg-[#fd3e00]" />
                      <span
                        className="live-eq-bar h-full w-[2px] rounded-full bg-[#fd3e00]"
                        style={{ animationDelay: '0.25s' }}
                      />
                      <span
                        className="live-eq-bar h-full w-[2px] rounded-full bg-[#fd3e00]"
                        style={{ animationDelay: '0.5s' }}
                      />
                    </span>
                    {ch.minuteLabel ?? 'LIVE'}
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold text-[#7d917f]">
                    TV
                  </span>
                )}
              </div>

              <div className="relative mt-3.5 min-w-0">
                <p className="font-display truncate text-[16px] font-bold text-[#f4f7f4] transition-colors group-hover:text-[#fd3e00] sm:text-[18px]">
                  {ch.name}
                </p>
                <p className="mt-0.5 truncate text-[12px] font-medium text-[#cbd7cc] sm:text-[13px]">
                  {ch.nowPlaying}
                </p>
              </div>

              <div className="relative mt-3 flex items-center justify-between text-[11.5px] text-[#849986]">
                <span className="tabular-nums">{ch.viewers}</span>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.08] text-[#eef3ef] transition-colors group-hover:bg-[#fd3e00] group-hover:text-[#041404]">
                  <Play className="ml-0.5 h-3 w-3 fill-current" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Mixed Highlights (wide cards) & Short Video Cards (2-col grid) */}
      <div className="relative mt-8">
        <div className="mb-3.5 flex items-center justify-between gap-2.5">
          <h2 className="font-display shrink-0 text-[18px] font-bold tracking-[-0.02em] text-[#f4f7f4]">
            Highlights
          </h2>
          <div
            role="tablist"
            aria-label="Filter videos"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {VIDEO_FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onFilterChange(f.id);
                    setShowAllVideos(false);
                  }}
                  className={`h-8 shrink-0 whitespace-nowrap rounded-lg px-2.5 text-[12px] font-semibold transition-all sm:px-3 ${
                    active
                      ? 'bg-[#fd3e00] text-[#041404]'
                      : 'bg-[var(--bg-surface)] text-[#b9c9ba] ring-1 ring-white/[0.07] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: stacked wide highlight -> 2-col shorts. Desktop: flush 4-col asymmetric bento (wide spans 2 + 2 portrait 3:4 shorts, flipping rhythm per row!) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {mixedBlocks.map((block, idx) =>
            block.kind === 'wide' ? (
              <div
                key={`wide-${block.video.id}`}
                className={`col-span-2 ${
                  Math.floor(idx / 2) % 2 === 1 ? 'lg:order-none' : ''
                }`}
              >
                {renderWideCard(block.video)}
              </div>
            ) : (
              block.videos.map((video) => (
                <div key={video.id} className="col-span-1">
                  {renderShortCard(video)}
                </div>
              ))
            )
          )}
        </div>

        {hasMoreVideos && (
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowAllVideos(true)}
              className="flex h-11 w-full items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[13px] font-semibold text-[#f4f7f4] ring-1 ring-white/10 transition-colors hover:bg-white/14 hover:text-[#fd3e00]"
            >
              See more ({filteredVideos.length - INITIAL_VIDEO_COUNT})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
