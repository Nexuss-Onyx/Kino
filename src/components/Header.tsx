import { useEffect, useState } from 'react';
import { Bell, Clock, Download, Search } from 'lucide-react';
import { CLUBS } from '../data/football';
import { BrandMark } from './BrandMark';
import { ClubCrest } from './football/ClubCrest';
import type { FeedMode } from '../utils/catalog';
import type { AppMode } from './GlassDock';

export type UtilityPanel = 'search' | 'history' | 'downloads' | 'profile' | null;

interface HeaderProps {
  appMode: AppMode;
  isHome: boolean;
  feedMode: FeedMode;
  myClubId: string;
  onFeedModeChange: (mode: FeedMode) => void;
  onLogoClick: () => void;
  onOpenPanel: (panel: UtilityPanel) => void;
  onInboxClick?: () => void;
  downloadCount: number;
}

export function Header({
  appMode,
  isHome,
  feedMode,
  myClubId,
  onFeedModeChange,
  onLogoClick,
  onOpenPanel,
  onInboxClick,
  downloadCount,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const myClub = CLUBS[myClubId] ?? CLUBS.newcastle;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-14 md:h-16 lg:pl-[92px] ${
        scrolled ? 'glass-bar-scrolled' : 'glass-bar-top'
      }`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <button
          type="button"
          onClick={onLogoClick}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 pr-2 focus-visible:outline-[#fd3e00]"
          aria-label="KinoVolt Home"
        >
          <BrandMark size={30} className="transition-transform duration-200 ease-cinema group-hover:scale-105" />
          <span className="font-display text-[19px] font-bold tracking-[-0.025em] text-[#f4f7f4]">
            Kino<span className="text-[#fd3e00]">Volt</span>
          </span>
        </button>

        {/* Zone 2: Minimal Trending / Popular toggle only on Movie Home desktop */}
        {appMode === 'movies' && isHome ? (
          <nav
            aria-label="Feed filter"
            className="hidden items-center gap-8 md:flex"
          >
            {(['trending', 'popular'] as FeedMode[]).map((mode) => {
              const active = feedMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onFeedModeChange(mode)}
                  className={`relative whitespace-nowrap shrink-0 py-2 text-[14px] font-semibold tracking-[0.01em] capitalize transition-colors duration-150 ${
                    active ? 'text-[#fd3e00]' : 'text-[#8ea190] hover:text-[#f4f7f4]'
                  }`}
                >
                  {mode}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#fd3e00]"
                    />
                  )}
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="hidden md:block" aria-hidden="true" />
        )}

        {/* Zone 3: Minimal utility icon actions + Favorite Club crest profile trigger */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => onOpenPanel('search')}
            aria-label="Search catalog"
            title="Search"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e8efe9] transition-colors duration-150 hover:bg-white/10 hover:text-[#fd3e00] sm:h-11 sm:w-11"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={2} />
          </button>

          {appMode === 'football' ? (
            <button
              type="button"
              onClick={onInboxClick}
              aria-label="Matchday alerts"
              title="Alerts"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e8efe9] transition-colors duration-150 hover:bg-white/10 hover:text-[#fd3e00] sm:h-11 sm:w-11"
            >
              <Bell className="h-[19px] w-[19px]" strokeWidth={2} />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
              />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenPanel('history')}
                aria-label="Watch history"
                title="History"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e8efe9] transition-colors duration-150 hover:bg-white/10 hover:text-[#fd3e00] sm:h-11 sm:w-11"
              >
                <Clock className="h-[19px] w-[19px]" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => onOpenPanel('downloads')}
                aria-label={`Downloads (${downloadCount} saved)`}
                title="Downloads"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#e8efe9] transition-colors duration-150 hover:bg-white/10 hover:text-[#fd3e00] sm:h-11 sm:w-11"
              >
                <Download className="h-[19px] w-[19px]" strokeWidth={2} />
                {downloadCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#fd3e00]"
                  />
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onOpenPanel('profile')}
            aria-label={`Favorite club: ${myClub.name}. Open profile and club settings`}
            title={myClub.name}
            className="ml-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/18 transition-all duration-150 hover:scale-105 hover:bg-white/12 hover:ring-[#fd3e00]/75 sm:h-10 sm:w-10"
          >
            <ClubCrest clubId={myClub.id} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
