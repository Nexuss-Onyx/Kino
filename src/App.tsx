import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Bookmark } from 'lucide-react';
import {
  CATALOG,
  INITIAL_DOWNLOAD_IDS,
  INITIAL_HISTORY_IDS,
  INITIAL_WATCHLIST_IDS,
  type NetworkId,
  type TitleItem,
} from './data/catalog';
import {
  filterCatalog,
  getHeroItems,
  getVisibleSlice,
  pickNextSuggestion,
  pushHistoryId,
  toggleIdInList,
  type FeedMode,
} from './utils/catalog';
import {
  FOOTBALL_MATCHES,
  type FootballDayId,
  type FootballNewsTab,
  type FootballTVFilter,
  type FootballVideo,
} from './data/football';
import { countLiveMatchesForDay } from './utils/football';
import { computeDockHidden, isFastScrollVelocity } from './utils/scroll';
import {
  safeReadString,
  safeReadStringList,
  safeWriteStorage,
} from './utils/storage';
import {
  ScrollSkeletonView,
  type SkeletonVariant,
} from './components/ScrollSkeletonView';
import { ContentRail } from './components/ContentRail';
import { DesktopRail } from './components/DesktopRail';
import {
  GlassDock,
  type AppMode,
  type DockMode,
  type FootballTab,
  type NavTab,
} from './components/GlassDock';
import { HalftoneBackdrop } from './components/HalftoneBackdrop';
import { Header, type UtilityPanel } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { MovieSuggestionBanner } from './components/MovieSuggestionBanner';
import { PosterArt } from './components/PosterArt';
import type { ThemeMode } from './components/UtilityDrawer';
import type { ActiveBroadcast } from './components/football/LiveMatchPlayer';

const DetailSheet = lazy(() =>
  import('./components/DetailSheet').then((m) => ({ default: m.DetailSheet }))
);
const PlayerOverlay = lazy(() =>
  import('./components/PlayerOverlay').then((m) => ({ default: m.PlayerOverlay }))
);
const UtilityDrawer = lazy(() =>
  import('./components/UtilityDrawer').then((m) => ({ default: m.UtilityDrawer }))
);
const FootballHome = lazy(() =>
  import('./components/football/FootballHome').then((m) => ({
    default: m.FootballHome,
  }))
);
const FootballMatches = lazy(() =>
  import('./components/football/FootballMatches').then((m) => ({
    default: m.FootballMatches,
  }))
);
const FootballTVHub = lazy(() =>
  import('./components/football/FootballTVHub').then((m) => ({
    default: m.FootballTVHub,
  }))
);
const AllChannelsSheet = lazy(() =>
  import('./components/football/AllChannelsSheet').then((m) => ({
    default: m.AllChannelsSheet,
  }))
);
const LiveMatchPlayer = lazy(() =>
  import('./components/football/LiveMatchPlayer').then((m) => ({
    default: m.LiveMatchPlayer,
  }))
);
const TikTokVideoViewer = lazy(() =>
  import('./components/football/TikTokVideoViewer').then((m) => ({
    default: m.TikTokVideoViewer,
  }))
);

const STORAGE_KEYS = {
  watchlist: 'kinovolt.watchlist',
  downloads: 'kinovolt.downloads',
  history: 'kinovolt.history',
  theme: 'kinovolt.theme',
  followedMatches: 'kinovolt.football.followed',
  likedNews: 'kinovolt.football.liked',
  savedNews: 'kinovolt.football.saved',
  likedVideos: 'kinovolt.football.likedVideos',
  myClub: 'kinovolt.football.club',
} as const;

const ALLOWED_THEMES: readonly ThemeMode[] = ['forest', 'voltage', 'obsidian'];

const MOVIE_FILTERS: Array<{ id: NetworkId | 'all'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'prime-studio', label: 'Prime' },
  { id: 'volt-plus', label: 'Volt+' },
  { id: 'atelier', label: 'Atelier' },
];

const SERIES_GENRES = ['All', 'Drama', 'Crime', 'Fantasy', 'Docuseries', 'Variety'];

export default function App() {
  const [dockMode, setDockMode] = useState<DockMode>('hub');
  const [appMode, setAppMode] = useState<AppMode>('movies');
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [footballTab, setFootballTab] = useState<FootballTab>('home');
  const [footballNewsTab, setFootballNewsTab] = useState<FootballNewsTab>('for-you');
  const [footballDay, setFootballDay] = useState<FootballDayId>('today');
  const [footballTVFilter, setFootballTVFilter] = useState<FootballTVFilter>('all');
  const [feedMode, setFeedMode] = useState<FeedMode>('trending');
  const [heroIndex, setHeroIndex] = useState(0);

  const [movieNetwork, setMovieNetwork] = useState<NetworkId | 'all'>('all');
  const [movieLimit, setMovieLimit] = useState(6);

  const [seriesGenre, setSeriesGenre] = useState('All');
  const [seriesLimit, setSeriesLimit] = useState(6);
  const [suggestedMovie, setSuggestedMovie] = useState<TitleItem | undefined>(() =>
    pickNextSuggestion(CATALOG, undefined, () => 0.25)
  );

  const [selectedTitle, setSelectedTitle] = useState<TitleItem | null>(null);
  const [playingTitle, setPlayingTitle] = useState<TitleItem | null>(null);
  const [activeBroadcast, setActiveBroadcast] = useState<ActiveBroadcast | null>(null);
  const [allChannelsOpen, setAllChannelsOpen] = useState(false);
  const [videoFeedList, setVideoFeedList] = useState<FootballVideo[]>([]);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [utilityPanel, setUtilityPanel] = useState<UtilityPanel>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hintMessage, setHintMessage] = useState<string | null>(null);
  const [dockHidden, setDockHidden] = useState(false);
  const [isFastScrolling, setIsFastScrolling] = useState(false);
  const [transitionSkeleton, setTransitionSkeleton] =
    useState<SkeletonVariant | null>(null);

  const lastScrollYRef = useRef(0);
  const lastScrollTimeRef = useRef(0);
  const dockHiddenRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const fastScrollTimerRef = useRef<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const triggerSkeletonTransition = useCallback((variant: SkeletonVariant) => {
    setDockHidden(false);
    dockHiddenRef.current = false;
    setIsFastScrolling(false);
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
    }
    setTransitionSkeleton(variant);
    transitionTimerRef.current = window.setTimeout(() => {
      setTransitionSkeleton(null);
      transitionTimerRef.current = null;
    }, 180);
  }, []);

  const [watchlist, setWatchlist] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.watchlist, INITIAL_WATCHLIST_IDS)
  );
  const [downloads, setDownloads] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.downloads, INITIAL_DOWNLOAD_IDS)
  );
  const [history, setHistory] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.history, INITIAL_HISTORY_IDS, 40)
  );
  const [followedMatches, setFollowedMatches] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.followedMatches, [])
  );
  const [likedNews, setLikedNews] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.likedNews, [])
  );
  const [savedNews, setSavedNews] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.savedNews, [])
  );
  const [likedVideos, setLikedVideos] = useState<string[]>(() =>
    safeReadStringList(STORAGE_KEYS.likedVideos, [])
  );
  const [myClubId, setMyClubId] = useState<string>(() =>
    safeReadString(STORAGE_KEYS.myClub, 'newcastle')
  );
  const [theme, setTheme] = useState<ThemeMode>(() =>
    safeReadString(STORAGE_KEYS.theme, 'forest', ALLOWED_THEMES)
  );

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    safeWriteStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.watchlist, JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.downloads, JSON.stringify(downloads));
  }, [downloads]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    safeWriteStorage(
      STORAGE_KEYS.followedMatches,
      JSON.stringify(followedMatches)
    );
  }, [followedMatches]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.likedNews, JSON.stringify(likedNews));
  }, [likedNews]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.savedNews, JSON.stringify(savedNews));
  }, [savedNews]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.likedVideos, JSON.stringify(likedVideos));
  }, [likedVideos]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.myClub, myClubId);
  }, [myClubId]);

  useEffect(() => {
    if (!hintMessage) return;
    const t = window.setTimeout(() => setHintMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [hintMessage]);

  // Passive scroll listener: hides floating dock when scrolling up through content,
  // brings it back on downward scroll, and surfaces a shimmer veil on ultra-fast flings.
  useEffect(() => {
    const anyOverlayOpen = Boolean(
      selectedTitle ||
        playingTitle ||
        utilityPanel ||
        activeBroadcast ||
        activeVideoId ||
        allChannelsOpen
    );

    if (anyOverlayOpen) {
      setDockHidden(false);
      dockHiddenRef.current = false;
      setIsFastScrolling(false);
      return;
    }

    lastScrollYRef.current = window.scrollY;
    lastScrollTimeRef.current = performance.now();

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const now = performance.now();
        const currentY = window.scrollY;
        const prevY = lastScrollYRef.current;
        const deltaY = currentY - prevY;
        const deltaMs = now - lastScrollTimeRef.current;

        const nextHidden = computeDockHidden({
          prevY,
          currentY,
          currentlyHidden: dockHiddenRef.current,
        });

        if (nextHidden !== dockHiddenRef.current) {
          dockHiddenRef.current = nextHidden;
          setDockHidden(nextHidden);
        }

        if (isFastScrollVelocity(deltaY, deltaMs, 2100)) {
          setIsFastScrolling(true);
          if (fastScrollTimerRef.current !== null) {
            window.clearTimeout(fastScrollTimerRef.current);
          }
          fastScrollTimerRef.current = window.setTimeout(() => {
            setIsFastScrolling(false);
            fastScrollTimerRef.current = null;
          }, 190);
        }

        lastScrollYRef.current = currentY;
        lastScrollTimeRef.current = now;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (fastScrollTimerRef.current !== null) {
        window.clearTimeout(fastScrollTimerRef.current);
        fastScrollTimerRef.current = null;
      }
    };
  }, [
    selectedTitle,
    playingTitle,
    utilityPanel,
    activeBroadcast,
    activeVideoId,
    allChannelsOpen,
  ]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current !== null) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  // Escape closes topmost modal/drawer/player (TikTokVideoViewer & AllChannelsSheet handle their own Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeVideoId || allChannelsOpen) return;
      if (activeBroadcast) setActiveBroadcast(null);
      else if (playingTitle) setPlayingTitle(null);
      else if (selectedTitle) setSelectedTitle(null);
      else if (utilityPanel) setUtilityPanel(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideoId, allChannelsOpen, activeBroadcast, playingTitle, selectedTitle, utilityPanel]);

  const heroItems = useMemo(() => getHeroItems(CATALOG, feedMode), [feedMode]);

  const trendingRail = useMemo(
    () =>
      [...CATALOG]
        .filter((i) => i.trendingRank !== undefined)
        .sort((a, b) => (a.trendingRank ?? 99) - (b.trendingRank ?? 99)),
    []
  );
  const primeRail = useMemo(() => filterCatalog(CATALOG, { network: 'prime-studio' }), []);
  const voltRail = useMemo(() => filterCatalog(CATALOG, { network: 'volt-plus' }), []);
  const moviesRail = useMemo(() => filterCatalog(CATALOG, { kind: 'movie' }), []);
  const latestMoviesRail = useMemo(
    () => CATALOG.filter((i) => i.kind === 'movie' && i.isLatest),
    []
  );
  const seriesRail = useMemo(() => filterCatalog(CATALOG, { kind: 'series' }), []);
  const animeRail = useMemo(() => filterCatalog(CATALOG, { kind: 'anime' }), []);
  const upcomingRail = useMemo(() => CATALOG.filter((i) => i.isUpcoming), []);

  const filteredMovies = useMemo(
    () => filterCatalog(CATALOG, { kind: 'movie', network: movieNetwork }),
    [movieNetwork]
  );
  const movieSlice = useMemo(
    () => getVisibleSlice(filteredMovies, movieLimit),
    [filteredMovies, movieLimit]
  );

  const filteredSeries = useMemo(
    () =>
      filterCatalog(CATALOG, {
        kind: 'series',
        genre: seriesGenre === 'All' ? 'all' : seriesGenre,
      }),
    [seriesGenre]
  );
  const seriesSlice = useMemo(
    () => getVisibleSlice(filteredSeries, seriesLimit),
    [filteredSeries, seriesLimit]
  );

  const watchlistItems = useMemo(() => {
    const byId = new Map(CATALOG.map((i) => [i.id, i]));
    return watchlist.map((id) => byId.get(id)).filter(Boolean) as TitleItem[];
  }, [watchlist]);

  const relatedItems = useMemo(() => {
    if (!selectedTitle) return [];
    return CATALOG.filter(
      (i) =>
        i.id !== selectedTitle.id &&
        (i.kind === selectedTitle.kind ||
          i.genres.some((g) => selectedTitle.genres.includes(g)))
    ).slice(0, 4);
  }, [selectedTitle]);

  const handleOpenDetail = useCallback((item: TitleItem) => {
    setUtilityPanel(null);
    setSelectedTitle(item);
    setHistory((prev) => pushHistoryId(prev, item.id));
  }, []);

  const handlePlay = useCallback((item: TitleItem) => {
    setSelectedTitle(null);
    setUtilityPanel(null);
    setPlayingTitle(item);
    setHistory((prev) => pushHistoryId(prev, item.id));
  }, []);

  const handleTabChange = useCallback(
    (tab: NavTab) => {
      if (tab !== activeTab || appMode !== 'movies') {
        triggerSkeletonTransition(tab === 'home' ? 'movies-home' : 'poster-grid');
      }
      setActiveTab(tab);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeTab, appMode, triggerSkeletonTransition]
  );

  const handleFeedModeChange = useCallback((mode: FeedMode) => {
    setFeedMode(mode);
    setHeroIndex(0);
  }, []);

  const handleJumpToNetwork = useCallback(
    (network: NetworkId) => {
      setMovieNetwork(network);
      setMovieLimit(9);
      handleTabChange('movies');
    },
    [handleTabChange]
  );

  const handleSelectMoviesIcon = useCallback(() => {
    setAppMode('movies');
    if (dockMode === 'movies') {
      if (activeTab !== 'movies') triggerSkeletonTransition('poster-grid');
      setActiveTab('movies');
    } else {
      triggerSkeletonTransition('movies-home');
      setDockMode('movies');
      setActiveTab('home');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [dockMode, activeTab, triggerSkeletonTransition]);

  const handleSelectFootballIcon = useCallback(() => {
    if (appMode !== 'football' || footballTab !== 'home') {
      triggerSkeletonTransition('football-home');
    }
    setDockMode('football');
    setAppMode('football');
    setFootballTab('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [appMode, footballTab, triggerSkeletonTransition]);

  const handleSelectHomeIcon = useCallback(() => {
    // Clicking Home collapses the expanded dock back to the 3-icon hub (Movies · Home · Football)
    // and lands on the current section's Home screen.
    if (dockMode === 'football') {
      if (footballTab !== 'home') triggerSkeletonTransition('football-home');
      setAppMode('football');
      setFootballTab('home');
    } else {
      if (activeTab !== 'home' || appMode !== 'movies') {
        triggerSkeletonTransition('movies-home');
      }
      setAppMode('movies');
      setActiveTab('home');
    }
    setDockMode('hub');
    setDockHidden(false);
    dockHiddenRef.current = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [dockMode, footballTab, activeTab, appMode, triggerSkeletonTransition]);

  const handleFootballTabChange = useCallback(
    (tab: FootballTab) => {
      if (appMode !== 'football' || footballTab !== tab) {
        triggerSkeletonTransition(
          tab === 'tv'
            ? 'football-tv'
            : tab === 'matches'
            ? 'football-matches'
            : 'football-home'
        );
      }
      setDockMode('football');
      setAppMode('football');
      setFootballTab(tab);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [appMode, footballTab, triggerSkeletonTransition]
  );

  const handleDesktopSwitchMode = useCallback(
    (mode: AppMode) => {
      if (mode === appMode) return;
      if (mode === 'football') {
        triggerSkeletonTransition(
          footballTab === 'tv'
            ? 'football-tv'
            : footballTab === 'matches'
            ? 'football-matches'
            : 'football-home'
        );
        setAppMode('football');
        setDockMode('football');
      } else {
        triggerSkeletonTransition(
          activeTab === 'home' ? 'movies-home' : 'poster-grid'
        );
        setAppMode('movies');
        setDockMode('movies');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [appMode, footballTab, activeTab, triggerSkeletonTransition]
  );

  const handleDesktopTabChange = useCallback(
    (tab: NavTab) => {
      setAppMode('movies');
      setDockMode('movies');
      handleTabChange(tab);
    },
    [handleTabChange]
  );

  const handleRollSuggestion = useCallback(() => {
    setSuggestedMovie((prev) => pickNextSuggestion(CATALOG, prev?.id));
  }, []);

  const handleGoMoviesTab = useCallback(() => {
    handleTabChange('movies');
  }, [handleTabChange]);

  const handleGoAllMoviesTab = useCallback(() => {
    setMovieNetwork('all');
    handleTabChange('movies');
  }, [handleTabChange]);

  const handleGoSeriesTab = useCallback(() => {
    handleTabChange('series');
  }, [handleTabChange]);

  const handleJumpToPrime = useCallback(() => {
    handleJumpToNetwork('prime-studio');
  }, [handleJumpToNetwork]);

  const handleJumpToVolt = useCallback(() => {
    handleJumpToNetwork('volt-plus');
  }, [handleJumpToNetwork]);

  const handleToggleWatchlist = useCallback((id: string) => {
    setWatchlist((prev) => toggleIdInList(prev, id));
  }, []);

  const handleToggleDownload = useCallback((id: string) => {
    setDownloads((prev) => toggleIdInList(prev, id));
  }, []);

  const handleToggleLikeNews = useCallback((id: string) => {
    setLikedNews((prev) => toggleIdInList(prev, id));
  }, []);

  const handleToggleSaveNews = useCallback((id: string) => {
    setSavedNews((prev) => toggleIdInList(prev, id));
  }, []);

  const handleToggleFollowMatch = useCallback((id: string) => {
    setFollowedMatches((prev) => toggleIdInList(prev, id));
  }, []);

  const handleToggleLikeVideo = useCallback((id: string) => {
    setLikedVideos((prev) => toggleIdInList(prev, id));
  }, []);

  const handleLogoClick = useCallback(() => {
    if (appMode === 'football') handleFootballTabChange('home');
    else handleTabChange('home');
  }, [appMode, handleFootballTabChange, handleTabChange]);

  const handleInboxClick = useCallback(() => {
    setHintMessage('No new matchday alerts');
  }, []);

  const handleOpenVideo = useCallback(
    (video: FootballVideo, list: FootballVideo[]) => {
      setVideoFeedList(list);
      setActiveVideoId(video.id);
    },
    []
  );

  const activeHero = heroItems[heroIndex % heroItems.length];
  const liveTodayCount = useMemo(
    () => countLiveMatchesForDay(FOOTBALL_MATCHES, 'today'),
    []
  );

  return (
    <div
      data-fast-scroll={isFastScrolling ? 'true' : 'false'}
      className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-[#fd3e00] focus:px-4 focus:py-2 focus:text-[13px] focus:font-bold focus:text-[#041404]"
      >
        Skip to content
      </a>

      {/* Ultra-light GPU-safe static micro-grain layer */}
      <div className="film-grain-layer" aria-hidden="true" />

      <Header
        appMode={appMode}
        isHome={appMode === 'movies' && activeTab === 'home'}
        feedMode={feedMode}
        myClubId={myClubId}
        onFeedModeChange={handleFeedModeChange}
        onLogoClick={handleLogoClick}
        onOpenPanel={setUtilityPanel}
        onInboxClick={handleInboxClick}
        downloadCount={downloads.length}
      />

      <main id="main-content" className="pb-28 sm:pb-32 lg:pb-12 lg:pl-[92px]">
        {transitionSkeleton ? (
          <ScrollSkeletonView variant={transitionSkeleton} />
        ) : (
        <>
        {/* FOOTBALL MODE */}
        {appMode === 'football' && (
          <Suspense
            fallback={
              <ScrollSkeletonView
                variant={
                  footballTab === 'tv'
                    ? 'football-tv'
                    : footballTab === 'matches'
                    ? 'football-matches'
                    : 'football-home'
                }
              />
            }
          >
            {footballTab === 'home' && (
              <FootballHome
                activeTab={footballNewsTab}
                onTabChange={setFootballNewsTab}
                likedNewsIds={likedNews}
                onToggleLike={handleToggleLikeNews}
                savedNewsIds={savedNews}
                onToggleSave={handleToggleSaveNews}
                onJumpToMatches={() => handleFootballTabChange('matches')}
                onFrozenHint={setHintMessage}
              />
            )}

            {footballTab === 'matches' && (
              <FootballMatches
                activeDay={footballDay}
                onDayChange={setFootballDay}
                followedMatchIds={followedMatches}
                onToggleFollowMatch={handleToggleFollowMatch}
                onFrozenHint={setHintMessage}
              />
            )}

            {footballTab === 'tv' && (
              <FootballTVHub
                activeFilter={footballTVFilter}
                onFilterChange={setFootballTVFilter}
                onWatchEvent={(event) => setActiveBroadcast({ kind: 'event', event })}
                onWatchChannel={(channel) =>
                  setActiveBroadcast({ kind: 'channel', channel })
                }
                onOpenAllChannels={() => setAllChannelsOpen(true)}
                onOpenVideo={handleOpenVideo}
                onFrozenHint={setHintMessage}
                autoSlidePaused={Boolean(
                  activeBroadcast || utilityPanel || activeVideoId || allChannelsOpen
                )}
              />
            )}
          </Suspense>
        )}

        {/* HOME VIEW */}
        {appMode === 'movies' && activeTab === 'home' && (
          <>
            <HeroCarousel
              items={heroItems}
              activeIndex={heroIndex}
              feedMode={feedMode}
              autoSlidePaused={Boolean(
                selectedTitle || playingTitle || utilityPanel || appMode !== 'movies'
              )}
              onFeedModeChange={handleFeedModeChange}
              onIndexChange={setHeroIndex}
              onOpenDetail={handleOpenDetail}
              onPlay={handlePlay}
              onToggleWatchlist={handleToggleWatchlist}
              isSaved={activeHero ? watchlist.includes(activeHero.id) : false}
            />

            <div className="space-y-3 sm:space-y-5">
              <ContentRail
                title="Trending"
                items={trendingRail}
                actionLabel="More"
                onAction={handleGoMoviesTab}
                onSelect={handleOpenDetail}
              />

              {/* Interactive Movie Suggestion banner with dice roll */}
              {suggestedMovie && (
                <MovieSuggestionBanner
                  movie={suggestedMovie}
                  onSelectMovie={handleOpenDetail}
                  onRollSuggestion={handleRollSuggestion}
                />
              )}

              <ContentRail
                title="Prime Originals"
                items={primeRail}
                actionLabel="More"
                onAction={handleJumpToPrime}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="Volt+ Studio"
                items={voltRail}
                actionLabel="More"
                onAction={handleJumpToVolt}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="Movies"
                items={moviesRail}
                actionLabel="More"
                onAction={handleGoAllMoviesTab}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="Latest Movies"
                items={latestMoviesRail}
                actionLabel="More"
                onAction={handleGoAllMoviesTab}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="TV Shows"
                items={seriesRail}
                actionLabel="More"
                onAction={handleGoSeriesTab}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="Anime"
                items={animeRail}
                actionLabel="More"
                onAction={handleGoSeriesTab}
                onSelect={handleOpenDetail}
              />

              <ContentRail
                title="Upcoming"
                items={upcomingRail}
                actionLabel="More"
                onAction={handleGoMoviesTab}
                onSelect={handleOpenDetail}
              />
            </div>
          </>
        )}

        {/* MOVIES VIEW */}
        {appMode === 'movies' && activeTab === 'movies' && (
          <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-[72px] sm:px-6 md:pt-20 lg:px-10">
            <HalftoneBackdrop variant="corner" accentHex="#fd3e00" />
            {/* Single scrollable top row */}
            <div
              className="relative flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              role="group"
              aria-label="Filter movies by network"
            >
              <h1 className="font-display mr-2 shrink-0 text-[22px] font-bold tracking-[-0.025em] text-[#f4f7f4]">
                Movies
              </h1>
              {MOVIE_FILTERS.map((filter) => {
                const active = movieNetwork === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => {
                      setMovieNetwork(filter.id);
                      setMovieLimit(6);
                    }}
                    aria-pressed={active}
                    className={`h-9 shrink-0 whitespace-nowrap rounded-xl px-4 text-[13px] font-semibold transition-all duration-150 ${
                      active
                        ? 'bg-[#fd3e00] text-[#051605] shadow-[0_6px_18px_rgba(253,62,0,0.3)]'
                        : 'bg-[var(--bg-elevated)] text-[#dce6dd] ring-1 ring-white/10 hover:bg-white/12'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
              {movieSlice.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleOpenDetail(item)}
                  className="group text-left transition-transform duration-200 ease-cinema hover:-translate-y-1"
                >
                  <PosterArt
                    item={item}
                    showTitle={false}
                    className="aspect-[2/3] w-full group-hover:ring-[#fd3e00]/50"
                  />
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.3] font-semibold text-[#eef3ef] sm:text-[14px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-[#7c907e]">
                    {item.network === 'volt-plus' ? 'Volt+' : item.network === 'prime-studio' ? 'Prime' : 'Atelier'}
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{item.year}</span>
                  </p>
                </button>
              ))}
            </div>

            {movieSlice.hasMore && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setMovieLimit((n) => n + 6)}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[13px] font-bold tracking-[0.08em] text-[#f4f7f4] uppercase ring-1 ring-white/10 transition-colors hover:bg-white/14 hover:text-[#fd3e00]"
                >
                  Load More ({movieSlice.remaining} remaining)
                </button>
              </div>
            )}
          </section>
        )}

        {/* TV SERIES VIEW */}
        {appMode === 'movies' && activeTab === 'series' && (
          <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-[72px] sm:px-6 md:pt-20 lg:px-10">
            <HalftoneBackdrop variant="corner" accentHex="#3da846" />
            {/* Single scrollable top row */}
            <div
              className="relative flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              role="group"
              aria-label="Filter series by genre"
            >
              <h1 className="font-display mr-2 shrink-0 text-[22px] font-bold tracking-[-0.025em] text-[#f4f7f4]">
                Series
              </h1>
              {SERIES_GENRES.map((genre) => {
                const active = seriesGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => {
                      setSeriesGenre(genre);
                      setSeriesLimit(6);
                    }}
                    aria-pressed={active}
                    className={`h-9 shrink-0 whitespace-nowrap rounded-xl px-4 text-[13px] font-semibold transition-all duration-150 ${
                      active
                        ? 'bg-[#fd3e00] text-[#051605] shadow-[0_6px_18px_rgba(253,62,0,0.3)]'
                        : 'bg-[var(--bg-elevated)] text-[#dce6dd] ring-1 ring-white/10 hover:bg-white/12'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>

            {seriesSlice.items.length === 0 ? (
              <div className="mt-10 rounded-2xl bg-[var(--bg-surface)] px-6 py-14 text-center ring-1 ring-white/8">
                <p className="text-[15px] font-semibold text-[#e6eee7]">
                  No series found for {seriesGenre}.
                </p>
                <button
                  type="button"
                  onClick={() => setSeriesGenre('All')}
                  className="mt-3 text-[13px] font-semibold text-[#fd3e00]"
                >
                  Show all series
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
                {seriesSlice.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="group text-left transition-transform duration-200 ease-cinema hover:-translate-y-1"
                  >
                    <PosterArt
                      item={item}
                      showTitle={false}
                      className="aspect-[2/3] w-full group-hover:ring-[#fd3e00]/50"
                    />
                    <p className="mt-2 line-clamp-2 text-[13px] leading-[1.3] font-semibold text-[#eef3ef] sm:text-[14px]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-[#7c907e]">
                      {item.genres[0]}
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{item.year}</span>
                    </p>
                  </button>
                ))}
              </div>
            )}

            {seriesSlice.hasMore && (
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setSeriesLimit((n) => n + 6)}
                  className="flex h-12 w-full items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[13px] font-bold tracking-[0.08em] text-[#f4f7f4] uppercase ring-1 ring-white/10 transition-colors hover:bg-white/14 hover:text-[#fd3e00]"
                >
                  Load More ({seriesSlice.remaining} remaining)
                </button>
              </div>
            )}
          </section>
        )}

        {/* WATCH LIST VIEW */}
        {appMode === 'movies' && activeTab === 'watchlist' && (
          <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-20 sm:px-6 md:pt-24 lg:px-10">
            <HalftoneBackdrop variant="corner" accentHex="#fd3e00" />
            <div className="relative flex items-end justify-between gap-4">
              <div>
                <h1 className="font-display text-[30px] font-bold tracking-[-0.03em] text-[#fd3e00] sm:text-[36px]">
                  Watch List
                </h1>
                <p className="mt-1 text-[14px] text-[#8ea190]">
                  Saved for your next session · <span className="tabular-nums">{watchlistItems.length}</span> titles
                </p>
              </div>
              {watchlistItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => setWatchlist([])}
                  className="text-[13px] font-semibold text-[#a7b8a8] transition-colors hover:text-[#fd3e00]"
                >
                  Clear list
                </button>
              )}
            </div>

            {watchlistItems.length === 0 ? (
              <div className="mt-10 flex flex-col items-center rounded-2xl bg-[var(--bg-surface)] px-6 py-16 text-center ring-1 ring-white/8">
                <Bookmark className="h-9 w-9 text-[#fd3e00]/80" strokeWidth={1.6} />
                <p className="font-display mt-4 text-[20px] font-bold text-[#f4f7f4]">
                  Your watch list is empty
                </p>
                <p className="mt-1.5 max-w-sm text-[14px] text-[#8ea190]">
                  Tap Add List on any featured film, series, or anime to keep it ready here.
                </p>
                <button
                  type="button"
                  onClick={() => handleTabChange('home')}
                  className="mt-6 h-11 rounded-full bg-[#fd3e00] px-6 text-[13.5px] font-bold text-[#051605] transition-colors hover:bg-[#ff5822]"
                >
                  Explore Catalog
                </button>
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
                {watchlistItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleOpenDetail(item)}
                    className="group text-left transition-transform duration-200 ease-cinema hover:-translate-y-1"
                  >
                    <PosterArt
                      item={item}
                      showTitle={false}
                      className="aspect-[2/3] w-full group-hover:ring-[#fd3e00]/50"
                    />
                    <p className="mt-2 line-clamp-2 text-[13px] leading-[1.3] font-semibold text-[#eef3ef] sm:text-[14px]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 truncate text-[12px] text-[#7c907e]">
                      {item.runtime}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        </>
        )}

        {/* Quiet minimalist colophon */}
        <footer className="mx-auto mt-10 w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-4 text-[11.5px] text-[#5e7160]">
            <span className="font-display font-semibold text-[#8ea190]">KinoVolt</span>
            <span className="tabular-nums">2026</span>
          </div>
        </footer>
      </main>

      {/* Subtle transient whisper feedback for frozen/preview actions */}
      {hintMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in pointer-events-none fixed inset-x-0 bottom-[88px] z-[60] flex justify-center px-4 sm:bottom-[96px] lg:bottom-8 lg:pl-[92px]"
        >
          <span className="glass-dock inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-medium text-[#f4f7f4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fd3e00]" aria-hidden="true" />
            {hintMessage}
          </span>
        </div>
      )}

      {/* Desktop left glassmorphism vertical icon rail (>= 1024px) */}
      <DesktopRail
        appMode={appMode}
        activeTab={activeTab}
        footballTab={footballTab}
        watchlistCount={watchlist.length}
        liveMatchCount={liveTodayCount}
        onSwitchMode={handleDesktopSwitchMode}
        onTabChange={handleDesktopTabChange}
        onFootballTabChange={handleFootballTabChange}
        onBrandClick={handleSelectHomeIcon}
      />

      {/* Unified sliding glassmorphism navigation dock (mobile/tablet only; hides on scroll up, returns on scroll down) */}
      <GlassDock
        dockMode={dockMode}
        activeTab={activeTab}
        footballTab={footballTab}
        onSelectMoviesIcon={handleSelectMoviesIcon}
        onSelectFootballIcon={handleSelectFootballIcon}
        onSelectHomeIcon={handleSelectHomeIcon}
        onTabChange={handleTabChange}
        onFootballTabChange={handleFootballTabChange}
        watchlistCount={watchlist.length}
        liveMatchCount={liveTodayCount}
        hidden={
          dockHidden ||
          Boolean(activeBroadcast || playingTitle || activeVideoId || allChannelsOpen)
        }
      />

      {/* Code-split interactive overlays — chunks load strictly on demand */}
      <Suspense fallback={null}>
        {selectedTitle && (
          <DetailSheet
            item={selectedTitle}
            related={relatedItems}
            isSaved={watchlist.includes(selectedTitle.id)}
            isDownloaded={downloads.includes(selectedTitle.id)}
            onClose={() => setSelectedTitle(null)}
            onPlay={handlePlay}
            onToggleWatchlist={handleToggleWatchlist}
            onToggleDownload={handleToggleDownload}
            onSelectRelated={handleOpenDetail}
          />
        )}

        {playingTitle && (
          <PlayerOverlay item={playingTitle} onClose={() => setPlayingTitle(null)} />
        )}

        {allChannelsOpen && (
          <AllChannelsSheet
            open={allChannelsOpen}
            onClose={() => setAllChannelsOpen(false)}
            onWatchChannel={(channel) => setActiveBroadcast({ kind: 'channel', channel })}
          />
        )}

        {activeBroadcast && (
          <LiveMatchPlayer
            broadcast={activeBroadcast}
            onClose={() => setActiveBroadcast(null)}
          />
        )}

        {activeVideoId && (
          <TikTokVideoViewer
            videos={videoFeedList}
            initialVideoId={activeVideoId}
            likedVideoIds={likedVideos}
            onToggleLikeVideo={handleToggleLikeVideo}
            onShareHint={setHintMessage}
            onClose={() => setActiveVideoId(null)}
          />
        )}

        {utilityPanel && (
          <UtilityDrawer
            panel={utilityPanel}
            catalog={CATALOG}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            historyIds={history}
            downloadIds={downloads}
            onClearHistory={() => setHistory([])}
            onRemoveDownload={(id) =>
              setDownloads((prev) => prev.filter((d) => d !== id))
            }
            onSelectTitle={handleOpenDetail}
            onClose={() => setUtilityPanel(null)}
            theme={theme}
            onThemeChange={setTheme}
            myClubId={myClubId}
            onMyClubChange={setMyClubId}
          />
        )}
      </Suspense>
    </div>
  );
}
