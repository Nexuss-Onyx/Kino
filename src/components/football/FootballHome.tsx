import { useMemo } from 'react';
import {
  Bookmark,
  MessageSquare,
  ThumbsUp,
} from 'lucide-react';
import {
  FOOTBALL_NEWS,
  FOOTBALL_NEWS_TABS,
  OVERVIEW_CARDS,
  type FootballNewsTab,
} from '../../data/football';
import { filterFootballNews } from '../../utils/football';
import { HalftoneBackdrop } from '../HalftoneBackdrop';
import { ClubCrest } from './ClubCrest';
import { FootballThumbArt } from './FootballThumbArt';

interface FootballHomeProps {
  activeTab: FootballNewsTab;
  onTabChange: (tab: FootballNewsTab) => void;
  likedNewsIds: string[];
  onToggleLike: (id: string) => void;
  savedNewsIds: string[];
  onToggleSave: (id: string) => void;
  onJumpToMatches: () => void;
  onFrozenHint: (label: string) => void;
}

export function FootballHome({
  activeTab,
  onTabChange,
  likedNewsIds,
  onToggleLike,
  savedNewsIds,
  onToggleSave,
  onJumpToMatches,
  onFrozenHint,
}: FootballHomeProps) {
  const articles = useMemo(
    () => filterFootballNews(FOOTBALL_NEWS, activeTab),
    [activeTab]
  );

  const leadArticle = articles[0];
  const restArticles = articles.slice(1);

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10">
      <HalftoneBackdrop variant="corner" accentHex="#fd3e00" />

      {/* Single scrollable top bar: news categories */}
      <div
        role="tablist"
        aria-label="Football news categories"
        className="relative flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >

        {FOOTBALL_NEWS_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={(e) => {
                onTabChange(tab.id);
                e.currentTarget.scrollIntoView({
                  behavior: 'smooth',
                  inline: 'center',
                  block: 'nearest',
                });
              }}
              className={`h-9 shrink-0 whitespace-nowrap rounded-xl px-3.5 text-[13px] font-semibold transition-all duration-150 ${
                active
                  ? 'bg-[#fd3e00] text-[#041404] shadow-[0_6px_18px_rgba(253,62,0,0.28)]'
                  : 'bg-[var(--bg-surface)] text-[#b6c6b7] ring-1 ring-white/[0.07] hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.id === 'transfers' ? 'Transfers' : tab.label}
            </button>
          );
        })}
      </div>

      {/* Visual Score Overview Strip */}
      <div className="relative mt-4 grid grid-flow-col auto-cols-[minmax(138px,1fr)] gap-2.5 overflow-x-auto pb-1 no-scrollbar sm:grid-flow-row sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
        {OVERVIEW_CARDS.map((card) => {
          const isLive = card.statusLabel.includes("'");
          return (
            <button
              key={card.id}
              type="button"
              onClick={() =>
                card.kind === 'league'
                  ? onJumpToMatches()
                  : onFrozenHint(`${card.subtitle}`)
              }
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-card)] px-3.5 py-3 text-left ring-1 ring-white/[0.09] transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#fd3e00]/45"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-28 transition-opacity group-hover:opacity-45"
                style={{
                  background: `radial-gradient(circle at 92% 8%, ${card.accent} 0%, transparent 58%)`,
                }}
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

      {/* Lead visual-first story */}
      {leadArticle && (
        <article className="relative mt-5 overflow-hidden rounded-2xl bg-[var(--bg-card)] ring-1 ring-white/[0.1] transition-colors hover:ring-white/20">
          <HalftoneBackdrop variant="card" accentHex="#fd3e00" />
          <div className="relative grid gap-0 lg:grid-cols-[1.15fr_1fr]">
            <button
              type="button"
              onClick={() => onFrozenHint('Reader coming next')}
              className="block p-2.5 pb-0 lg:order-2 lg:p-3"
            >
              <FootballThumbArt
                theme={leadArticle.artTheme}
                homeClubId={leadArticle.homeClubId}
                awayClubId={leadArticle.awayClubId}
                className="aspect-[16/9] h-full w-full lg:aspect-auto lg:min-h-[210px]"
              />
            </button>

            <div className="flex flex-col justify-between p-4 sm:p-6 lg:order-1">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex h-5 w-5 items-center justify-center rounded text-[9px] font-black text-white"
                      style={{ backgroundColor: leadArticle.sourceColor }}
                      aria-hidden="true"
                    >
                      {leadArticle.sourceCode}
                    </span>
                    <span className="text-[12px] font-bold text-[#eef3ef]">
                      {leadArticle.source}
                    </span>
                  </div>
                  <span className="text-[11.5px] font-medium tabular-nums text-[#8ea190]">
                    {leadArticle.timeAgo}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onFrozenHint('Reader coming next')}
                  className="mt-3 block text-left"
                >
                  <h2 className="font-display text-[22px] font-bold leading-[1.16] tracking-[-0.025em] text-[#f4f7f4] transition-colors hover:text-[#fd3e00] sm:text-[26px]">
                    {leadArticle.headline}
                  </h2>
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleLike(leadArticle.id)}
                    aria-pressed={likedNewsIds.includes(leadArticle.id)}
                    className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[12px] font-semibold tabular-nums transition-colors ${
                      likedNewsIds.includes(leadArticle.id)
                        ? 'bg-[#fd3e00]/18 text-[#fd3e00]'
                        : 'bg-white/[0.05] text-[#cbd7cc] hover:bg-white/10'
                    }`}
                  >
                    <ThumbsUp className="h-3.5 w-3.5" strokeWidth={2.1} />
                    {leadArticle.likes + (likedNewsIds.includes(leadArticle.id) ? 1 : 0)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onFrozenHint('Comments coming next')}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/[0.05] px-2.5 text-[12px] font-semibold tabular-nums text-[#cbd7cc] hover:bg-white/10"
                  >
                    <MessageSquare className="h-3.5 w-3.5" strokeWidth={2} />
                    {leadArticle.comments}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave(leadArticle.id)}
                  aria-label="Bookmark"
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    savedNewsIds.includes(leadArticle.id)
                      ? 'bg-[#fd3e00] text-[#041404]'
                      : 'bg-white/[0.05] text-[#cbd7cc] hover:bg-white/10'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Visual editorial grid */}
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {restArticles.map((item) => {
          const liked = likedNewsIds.includes(item.id);
          const saved = savedNewsIds.includes(item.id);
          return (
            <article
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-card)] p-3.5 ring-1 ring-white/[0.08] transition-all duration-200 hover:-translate-y-0.5 hover:ring-white/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded text-[8.5px] font-black text-white"
                      style={{ backgroundColor: item.sourceColor }}
                      aria-hidden="true"
                    >
                      {item.sourceCode}
                    </span>
                    <span className="truncate text-[11.5px] font-semibold text-[#b9c9ba]">
                      {item.source}
                    </span>
                    <span className="shrink-0 text-[11px] tabular-nums text-[#728574]">
                      · {item.timeAgo.replace(' ago', '').replace('minutes', 'm').replace('hours', 'h')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onFrozenHint('Reader coming next')}
                    className="mt-2 block text-left"
                  >
                    <h3 className="font-display line-clamp-3 text-[15.5px] font-bold leading-[1.24] tracking-[-0.015em] text-[#f4f7f4] transition-colors group-hover:text-[#fd3e00]">
                      {item.headline}
                    </h3>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onFrozenHint('Reader coming next')}
                  className="shrink-0"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <FootballThumbArt
                    theme={item.artTheme}
                    homeClubId={item.homeClubId}
                    awayClubId={item.awayClubId}
                    compact
                    className="h-[72px] w-[84px]"
                  />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between pt-1">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleLike(item.id)}
                    aria-pressed={liked}
                    className={`inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold tabular-nums transition-colors ${
                      liked
                        ? 'bg-[#fd3e00]/16 text-[#fd3e00]'
                        : 'text-[#9eb19f] hover:bg-white/[0.06]'
                    }`}
                  >
                    <ThumbsUp className="h-3 w-3" strokeWidth={2} />
                    {item.likes + (liked ? 1 : 0)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onFrozenHint('Comments coming next')}
                    className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11.5px] font-semibold tabular-nums text-[#9eb19f] hover:bg-white/[0.06]"
                  >
                    <MessageSquare className="h-3 w-3" strokeWidth={2} />
                    {item.comments}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  aria-label="Bookmark"
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                    saved
                      ? 'bg-[#fd3e00] text-[#041404]'
                      : 'text-[#8ea190] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
