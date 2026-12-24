import { memo } from 'react';
import {
  Bookmark,
  Clapperboard,
  Film,
  Home,
  Tv,
} from 'lucide-react';
import { FootballBallIcon, FootballPitchIcon } from './football/ClubCrest';

export type DockMode = 'hub' | 'movies' | 'football';
export type AppMode = 'movies' | 'football';
export type NavTab = 'home' | 'movies' | 'series' | 'watchlist';
export type FootballTab = 'home' | 'matches' | 'tv';

interface GlassDockProps {
  dockMode: DockMode;
  activeTab: NavTab;
  footballTab: FootballTab;
  onSelectMoviesIcon: () => void;
  onSelectFootballIcon: () => void;
  onSelectHomeIcon: () => void;
  onTabChange: (tab: NavTab) => void;
  onFootballTabChange: (tab: FootballTab) => void;
  watchlistCount: number;
  liveMatchCount: number;
  hidden?: boolean;
}

interface DualSlotProps {
  expanded: boolean;
  isFootball: boolean;
  delayMs: number;
  movieLabel: string;
  footballLabel: string;
  movieActive: boolean;
  footballActive: boolean;
  onMovieClick: () => void;
  onFootballClick: () => void;
  movieIcon: (active: boolean) => React.ReactNode;
  footballIcon: (active: boolean) => React.ReactNode;
  movieDot?: boolean;
  footballDot?: boolean;
}

function DualSlidingSlot({
  expanded,
  isFootball,
  delayMs,
  movieLabel,
  footballLabel,
  movieActive,
  footballActive,
  onMovieClick,
  onFootballClick,
  movieIcon,
  footballIcon,
  movieDot = false,
  footballDot = false,
}: DualSlotProps) {
  const active = isFootball ? footballActive : movieActive;
  const label = isFootball ? footballLabel : movieLabel;
  const showDot = isFootball ? footballDot && !active : movieDot && !active;

  return (
    <div
      className={`dock-slot relative flex h-11 shrink-0 items-center justify-center overflow-hidden ${
        expanded ? 'dock-slot-open' : 'dock-slot-closed'
      }`}
      style={{ transitionDelay: `${delayMs}ms` }}
      aria-hidden={!expanded}
    >
      <button
        type="button"
        tabIndex={expanded ? 0 : -1}
        onClick={isFootball ? onFootballClick : onMovieClick}
        aria-label={label}
        aria-current={expanded && active ? 'page' : undefined}
        title={label}
        className={`group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full transition-colors duration-250 ease-cinema active:scale-[0.94] sm:w-[52px] ${
          active
            ? 'btn-blaze'
            : 'text-[#d4dfd5] hover:bg-white/10 hover:text-white'
        }`}
      >
        {/* Continuous horizontal dual-icon track — slides smoothly left/right with zero unmount */}
        <span
          className="absolute inset-y-0 left-0 flex w-[200%] items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isFootball
              ? 'translate3d(-50%, 0, 0)'
              : 'translate3d(0%, 0, 0)',
            transitionDelay: `${expanded ? delayMs * 0.6 : 0}ms`,
          }}
        >
          <span className="flex h-full w-1/2 shrink-0 items-center justify-center">
            {movieIcon(movieActive)}
          </span>
          <span className="flex h-full w-1/2 shrink-0 items-center justify-center">
            {footballIcon(footballActive)}
          </span>
        </span>

        {showDot && (
          <span
            aria-hidden="true"
            className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
          />
        )}
      </button>
    </div>
  );
}

export const GlassDock = memo(function GlassDock({
  dockMode,
  activeTab,
  footballTab,
  onSelectMoviesIcon,
  onSelectFootballIcon,
  onSelectHomeIcon,
  onTabChange,
  onFootballTabChange,
  watchlistCount,
  liveMatchCount,
  hidden = false,
}: GlassDockProps) {
  const expanded = dockMode !== 'hub';
  const isFootball = dockMode === 'football';

  const moviesIconActive = dockMode === 'movies' && activeTab === 'movies';
  const homeIconActive =
    dockMode === 'hub' ||
    (dockMode === 'movies' && activeTab === 'home') ||
    (dockMode === 'football' && footballTab === 'home');

  return (
    <div
      data-dock-hidden={hidden ? 'true' : 'false'}
      aria-hidden={hidden}
      className={`pointer-events-none fixed inset-x-0 bottom-3.5 z-40 flex justify-center px-3 transition-[transform,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] sm:bottom-5 sm:px-4 lg:hidden ${
        hidden
          ? 'translate-y-[145%] scale-[0.94] opacity-0'
          : 'translate-y-0 scale-100 opacity-100'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`glass-dock flex items-center rounded-full p-1.5 transition-[padding,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {/* SLOT 0: Movies anchor (always far left) */}
        <button
          type="button"
          onClick={onSelectMoviesIcon}
          aria-label="Movies"
          aria-current={moviesIconActive ? 'page' : undefined}
          title="Movies"
          className={`group relative flex h-11 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] sm:w-[54px] ${
            moviesIconActive
              ? 'btn-blaze'
              : dockMode === 'movies'
              ? 'text-[#fd3e00] hover:bg-white/10'
              : 'text-[#d4dfd5] hover:bg-white/10 hover:text-white'
          }`}
        >
          <Film
            className="h-[20px] w-[20px] transition-transform duration-200 group-hover:scale-105"
            strokeWidth={moviesIconActive ? 2.4 : 1.9}
          />
        </button>

        {/* SLOT 1: TV Series (Movies) <-> Matches (Football) */}
        <DualSlidingSlot
          expanded={expanded}
          isFootball={isFootball}
          delayMs={0}
          movieLabel="TV Series"
          footballLabel="Matches"
          movieActive={activeTab === 'series'}
          footballActive={footballTab === 'matches'}
          onMovieClick={() => onTabChange('series')}
          onFootballClick={() => onFootballTabChange('matches')}
          movieIcon={(active) => (
            <Clapperboard className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 1.85} />
          )}
          footballIcon={(active) => (
            <FootballPitchIcon className="h-[21px] w-[21px]" strokeWidth={active ? 2.3 : 1.85} />
          )}
          footballDot={liveMatchCount > 0}
        />

        {/* SLOT 2: Shared HOME anchor — ALWAYS dead center (index 1 of 3 in Hub, index 2 of 5 in Movies/Football) */}
        <button
          type="button"
          onClick={onSelectHomeIcon}
          aria-label="Home"
          aria-current={homeIconActive ? 'page' : undefined}
          title={expanded ? 'Collapse to Hub' : 'Home'}
          className={`group relative mx-0.5 flex h-11 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] sm:w-[54px] ${
            homeIconActive
              ? 'btn-blaze'
              : 'text-[#d4dfd5] hover:bg-white/10 hover:text-white'
          }`}
        >
          <Home
            className="h-[20px] w-[20px] transition-transform duration-200 group-hover:scale-105"
            strokeWidth={homeIconActive ? 2.4 : 1.85}
          />
        </button>

        {/* SLOT 3: Watch List (Movies) <-> Unified TV (Football: Live Channels + Highlights + Videos) */}
        <DualSlidingSlot
          expanded={expanded}
          isFootball={isFootball}
          delayMs={55}
          movieLabel={watchlistCount > 0 ? `Watch List (${watchlistCount})` : 'Watch List'}
          footballLabel="TV"
          movieActive={activeTab === 'watchlist'}
          footballActive={footballTab === 'tv'}
          onMovieClick={() => onTabChange('watchlist')}
          onFootballClick={() => onFootballTabChange('tv')}
          movieIcon={(active) => (
            <Bookmark className="h-[20px] w-[20px]" strokeWidth={active ? 2.4 : 1.85} />
          )}
          footballIcon={(active) => (
            <Tv className="h-[20px] w-[20px]" strokeWidth={active ? 2.4 : 1.85} />
          )}
          movieDot={watchlistCount > 0}
        />

        {/* SLOT 4: Football Ball anchor (always far right) */}
        <button
          type="button"
          onClick={onSelectFootballIcon}
          aria-label="Football"
          title="Football"
          className={`group relative flex h-11 w-12 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] sm:w-[54px] ${
            isFootball
              ? 'text-[#fd3e00] hover:bg-white/10'
              : 'text-[#d4dfd5] hover:bg-white/10 hover:text-[#fd3e00]'
          }`}
        >
          <FootballBallIcon
            className={`h-[20px] w-[20px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFootball ? 'rotate-[180deg]' : 'group-hover:rotate-45'
            }`}
            strokeWidth={isFootball ? 2.15 : 1.9}
          />
          {liveMatchCount > 0 && !isFootball && (
            <span
              aria-hidden="true"
              className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
            />
          )}
        </button>
      </nav>
    </div>
  );
});
