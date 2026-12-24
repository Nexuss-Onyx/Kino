import { memo } from 'react';
import {
  Bookmark,
  Clapperboard,
  Film,
  Home,
  Tv,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { FootballBallIcon, FootballPitchIcon } from './football/ClubCrest';
import type { AppMode, FootballTab, NavTab } from './GlassDock';

interface DesktopRailProps {
  appMode: AppMode;
  activeTab: NavTab;
  footballTab: FootballTab;
  watchlistCount: number;
  liveMatchCount: number;
  onSwitchMode: (mode: AppMode) => void;
  onTabChange: (tab: NavTab) => void;
  onFootballTabChange: (tab: FootballTab) => void;
  onBrandClick: () => void;
}

interface RailIconButtonProps {
  active: boolean;
  label: string;
  onClick: () => void;
  showDot?: boolean;
  tabIndex?: number;
  children: React.ReactNode;
}

function RailIconButton({
  active,
  label,
  onClick,
  showDot = false,
  tabIndex = 0,
  children,
}: RailIconButtonProps) {
  return (
    <button
      type="button"
      tabIndex={tabIndex}
      onClick={onClick}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      title={label}
      className={`group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.94] focus-visible:outline-[#fd3e00] ${
        active
          ? 'btn-blaze'
          : 'text-[#c9d7ca] hover:bg-white/[0.1] hover:text-white'
      }`}
    >
      {children}
      {showDot && !active && (
        <span
          aria-hidden="true"
          className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
        />
      )}
    </button>
  );
}

/**
 * Desktop-only icon-only vertical glassmorphism rail (`>= 1024px`).
 * Top vertical toggle switch glides smoothly between Movies and Football;
 * the middle navigation icons cross-slide cleanly with zero pop or unmount.
 */
export const DesktopRail = memo(function DesktopRail({
  appMode,
  activeTab,
  footballTab,
  watchlistCount,
  liveMatchCount,
  onSwitchMode,
  onTabChange,
  onFootballTabChange,
  onBrandClick,
}: DesktopRailProps) {
  const isFootball = appMode === 'football';

  return (
    <aside
      aria-label="Desktop navigation"
      className="glass-dock fixed bottom-4 left-4 top-4 z-40 hidden w-[64px] flex-col items-center justify-between rounded-[32px] py-3 lg:flex"
    >
      {/* Top: Smooth vertical Movies <-> Football toggle switch */}
      <div
        role="group"
        aria-label="Switch mode between Movies and Football"
        className="relative flex h-[86px] w-[44px] shrink-0 flex-col items-center justify-between rounded-full bg-black/42 p-1 ring-1 ring-white/[0.12] shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)]"
      >
        {/* Sliding Blaze Punch thumb */}
        <span
          aria-hidden="true"
          className="btn-blaze pointer-events-none absolute left-1 top-1 h-9 w-9 rounded-full transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: isFootball
              ? 'translate3d(0, 42px, 0)'
              : 'translate3d(0, 0, 0)',
          }}
        />

        <button
          type="button"
          onClick={() => onSwitchMode('movies')}
          aria-label="Movies mode"
          aria-pressed={!isFootball}
          title="Movies"
          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${
            !isFootball
              ? 'text-[#041404]'
              : 'text-[#a4b6a5] hover:text-white'
          }`}
        >
          <Film className="h-[18px] w-[18px]" strokeWidth={!isFootball ? 2.4 : 1.9} />
        </button>

        <button
          type="button"
          onClick={() => onSwitchMode('football')}
          aria-label="Football mode"
          aria-pressed={isFootball}
          title="Football"
          className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 ${
            isFootball
              ? 'text-[#041404]'
              : 'text-[#a4b6a5] hover:text-[#fd3e00]'
          }`}
        >
          <FootballBallIcon
            className={`h-[19px] w-[19px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isFootball ? 'rotate-[180deg]' : ''
            }`}
            strokeWidth={isFootball ? 2.3 : 1.9}
          />
          {liveMatchCount > 0 && !isFootball && (
            <span
              aria-hidden="true"
              className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
            />
          )}
        </button>
      </div>

      {/* Middle: Icon-only cross-sliding nav track */}
      <div className="flex w-full flex-col items-center">
        <span
          aria-hidden="true"
          className="mb-4 h-px w-7 bg-gradient-to-r from-transparent via-white/18 to-transparent"
        />

        <div className="relative w-full overflow-hidden py-1">
          <div
            className="flex w-[200%] items-center transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: isFootball
                ? 'translate3d(-50%, 0, 0)'
                : 'translate3d(0%, 0, 0)',
            }}
          >
            {/* Movies nav stack */}
            <nav
              aria-label="Movies navigation"
              aria-hidden={isFootball}
              className="flex w-1/2 shrink-0 flex-col items-center gap-3"
            >
              <RailIconButton
                active={!isFootball && activeTab === 'home'}
                label="Movies Home"
                tabIndex={isFootball ? -1 : 0}
                onClick={() => onTabChange('home')}
              >
                <Home
                  className="h-[20px] w-[20px]"
                  strokeWidth={!isFootball && activeTab === 'home' ? 2.4 : 1.85}
                />
              </RailIconButton>

              <RailIconButton
                active={!isFootball && activeTab === 'movies'}
                label="Movies"
                tabIndex={isFootball ? -1 : 0}
                onClick={() => onTabChange('movies')}
              >
                <Film
                  className="h-[20px] w-[20px]"
                  strokeWidth={!isFootball && activeTab === 'movies' ? 2.4 : 1.85}
                />
              </RailIconButton>

              <RailIconButton
                active={!isFootball && activeTab === 'series'}
                label="TV Series"
                tabIndex={isFootball ? -1 : 0}
                onClick={() => onTabChange('series')}
              >
                <Clapperboard
                  className="h-[19px] w-[19px]"
                  strokeWidth={!isFootball && activeTab === 'series' ? 2.4 : 1.85}
                />
              </RailIconButton>

              <RailIconButton
                active={!isFootball && activeTab === 'watchlist'}
                label={watchlistCount > 0 ? `Watch List (${watchlistCount})` : 'Watch List'}
                showDot={watchlistCount > 0}
                tabIndex={isFootball ? -1 : 0}
                onClick={() => onTabChange('watchlist')}
              >
                <Bookmark
                  className="h-[20px] w-[20px]"
                  strokeWidth={!isFootball && activeTab === 'watchlist' ? 2.4 : 1.85}
                />
              </RailIconButton>
            </nav>

            {/* Football nav stack */}
            <nav
              aria-label="Football navigation"
              aria-hidden={!isFootball}
              className="flex w-1/2 shrink-0 flex-col items-center gap-3"
            >
              <RailIconButton
                active={isFootball && footballTab === 'home'}
                label="Football Home"
                tabIndex={isFootball ? 0 : -1}
                onClick={() => onFootballTabChange('home')}
              >
                <Home
                  className="h-[20px] w-[20px]"
                  strokeWidth={isFootball && footballTab === 'home' ? 2.4 : 1.85}
                />
              </RailIconButton>

              <RailIconButton
                active={isFootball && footballTab === 'matches'}
                label="Matches"
                showDot={liveMatchCount > 0}
                tabIndex={isFootball ? 0 : -1}
                onClick={() => onFootballTabChange('matches')}
              >
                <FootballPitchIcon
                  className="h-[21px] w-[21px]"
                  strokeWidth={isFootball && footballTab === 'matches' ? 2.3 : 1.85}
                />
              </RailIconButton>

              <RailIconButton
                active={isFootball && footballTab === 'tv'}
                label="TV"
                tabIndex={isFootball ? 0 : -1}
                onClick={() => onFootballTabChange('tv')}
              >
                <Tv
                  className="h-[20px] w-[20px]"
                  strokeWidth={isFootball && footballTab === 'tv' ? 2.4 : 1.85}
                />
              </RailIconButton>
            </nav>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="mt-4 h-px w-7 bg-gradient-to-r from-transparent via-white/18 to-transparent"
        />
      </div>

      {/* Bottom: Quiet brand home anchor */}
      <button
        type="button"
        onClick={onBrandClick}
        aria-label="KinoVolt Home"
        title="KinoVolt"
        className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:outline-[#fd3e00]"
      >
        <BrandMark size={28} />
      </button>
    </aside>
  );
});
