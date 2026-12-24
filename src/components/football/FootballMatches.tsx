import { useMemo, useState } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import {
  CLUBS,
  DAY_OPTIONS,
  FOOTBALL_LEAGUES,
  FOOTBALL_MATCHES,
  type FootballDayId,
  type FootballMatch,
} from '../../data/football';
import {
  countLiveMatchesForDay,
  groupMatchesByDay,
  type GroupedMatchSection,
} from '../../utils/football';
import { HalftoneBackdrop } from '../HalftoneBackdrop';
import { ClubCrest } from './ClubCrest';

interface FootballMatchesProps {
  activeDay: FootballDayId;
  onDayChange: (day: FootballDayId) => void;
  followedMatchIds: string[];
  onToggleFollowMatch: (matchId: string) => void;
  onFrozenHint: (label: string) => void;
}

export function FootballMatches({
  activeDay,
  onDayChange,
  followedMatchIds,
  onToggleFollowMatch,
  onFrozenHint,
}: FootballMatchesProps) {
  const [onlyFollowed, setOnlyFollowed] = useState(false);

  const grouped = useMemo(
    () =>
      groupMatchesByDay(
        FOOTBALL_MATCHES,
        FOOTBALL_LEAGUES,
        activeDay,
        followedMatchIds,
        onlyFollowed
      ),
    [activeDay, followedMatchIds, onlyFollowed]
  );

  const renderSection = (section: GroupedMatchSection) => (
    <div
      key={section.league.id}
      className="relative overflow-hidden rounded-2xl bg-[var(--bg-card)] ring-1 ring-white/[0.09]"
    >
      {/* Clean visual league bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-display text-[10.5px] font-black ring-1 ring-white/12"
            style={{
              backgroundColor: 'rgba(255,255,255,0.05)',
              color: section.league.accent,
            }}
          >
            {section.league.monogram}
          </span>
          <h3 className="font-display truncate text-[15px] font-bold tracking-[-0.015em] text-[#f4f7f4]">
            {section.league.name}
          </h3>
        </div>
        <span className="shrink-0 text-[11.5px] font-medium text-[#7e9280]">
          {section.league.round}
        </span>
      </div>

      {/* Match Rows */}
      <div className="divide-y divide-white/[0.06]">
        {section.matches.map((match: FootballMatch) => {
          const home = CLUBS[match.homeClubId];
          const away = CLUBS[match.awayClubId];
          const isFollowed = followedMatchIds.includes(match.id);
          const isLive = match.status === 'live';

          return (
            <div
              key={match.id}
              className="group relative flex items-center gap-2 transition-colors hover:bg-white/[0.03]"
            >
              {isLive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#fd3e00] to-transparent"
                />
              )}

              <button
                type="button"
                onClick={() =>
                  onFrozenHint(
                    `${home?.shortName ?? match.homeClubId} vs ${away?.shortName ?? match.awayClubId}`
                  )
                }
                className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left sm:px-5"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ClubCrest clubId={match.homeClubId} size={23} />
                      <span
                        className={`truncate text-[14px] font-semibold ${
                          match.status === 'ft' &&
                          (match.homeScore ?? 0) < (match.awayScore ?? 0)
                            ? 'text-[#8ea190]'
                            : 'text-[#eef3ef]'
                        }`}
                      >
                        {home?.name ?? match.homeClubId}
                      </span>
                    </div>
                    {match.status !== 'upcoming' && (
                      <span
                        className={`font-display text-[15px] font-bold tabular-nums ${
                          isLive ? 'text-[#fd3e00]' : 'text-[#f4f7f4]'
                        }`}
                      >
                        {match.homeScore}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ClubCrest clubId={match.awayClubId} size={23} />
                      <span
                        className={`truncate text-[14px] font-semibold ${
                          match.status === 'ft' &&
                          (match.awayScore ?? 0) < (match.homeScore ?? 0)
                            ? 'text-[#8ea190]'
                            : 'text-[#eef3ef]'
                        }`}
                      >
                        {away?.name ?? match.awayClubId}
                      </span>
                    </div>
                    {match.status !== 'upcoming' && (
                      <span
                        className={`font-display text-[15px] font-bold tabular-nums ${
                          isLive ? 'text-[#fd3e00]' : 'text-[#f4f7f4]'
                        }`}
                      >
                        {match.awayScore}
                      </span>
                    )}
                  </div>
                </div>

                <span className="h-9 w-px shrink-0 bg-white/[0.08]" aria-hidden="true" />

                <div className="flex w-[68px] shrink-0 flex-col items-center justify-center text-center sm:w-[82px]">
                  {isLive && (
                    <span className="inline-flex items-center gap-1.5 font-display text-[14px] font-bold tabular-nums text-[#fd3e00]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#fd3e00] animate-pulse" />
                      {match.minute}
                    </span>
                  )}
                  {match.status === 'ft' && (
                    <span className="text-[12.5px] font-semibold text-[#c7d5c8]">
                      FT
                    </span>
                  )}
                  {match.status === 'upcoming' && (
                    <>
                      <span className="font-display text-[13px] font-semibold tabular-nums text-[#eef3ef]">
                        {match.kickoff}
                      </span>
                      {match.broadcastChannel && (
                        <span className="mt-0.5 text-[10px] font-semibold text-[#5fd174]">
                          {match.broadcastChannel}
                        </span>
                      )}
                    </>
                  )}
                </div>

              </button>

              <button
                type="button"
                onClick={() => onToggleFollowMatch(match.id)}
                aria-label={isFollowed ? 'Unfollow match' : 'Follow match'}
                aria-pressed={isFollowed}
                className={`mr-1.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors sm:mr-2.5 ${
                  isFollowed
                    ? 'bg-[#fd3e00]/16 text-[#fd3e00]'
                    : 'text-[#6e8270] hover:bg-white/[0.08] hover:text-[#dce6dd]'
                }`}
              >
                <Star
                  className="h-[17px] w-[17px]"
                  strokeWidth={2}
                  fill={isFollowed ? '#fd3e00' : 'none'}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Compact table link */}
      <button
        type="button"
        onClick={() => onFrozenHint(`${section.league.name} · ${section.league.actionLabel}`)}
        className="flex h-10 w-full items-center justify-center gap-1 border-t border-white/[0.06] bg-white/[0.015] text-[12.5px] font-semibold text-[#c7d5c8] transition-colors hover:bg-white/[0.05] hover:text-[#fd3e00]"
      >
        <span>{section.league.actionLabel}</span>
        <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.2} />
      </button>
    </div>
  );

  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10">
      <HalftoneBackdrop variant="corner" accentHex="#3da846" />

      {/* SINGLE scrollable top strip: Days + Star filter */}
      <div
        role="tablist"
        aria-label="Match schedule and filters"
        className="relative flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
      >
        {DAY_OPTIONS.map((day) => {
          const active = activeDay === day.id;
          const liveCount = countLiveMatchesForDay(FOOTBALL_MATCHES, day.id);
          return (
            <button
              key={day.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={(e) => {
                onDayChange(day.id);
                e.currentTarget.scrollIntoView({
                  behavior: 'smooth',
                  inline: 'center',
                  block: 'nearest',
                });
              }}
              className={`relative inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-[13px] font-semibold transition-all ${
                active
                  ? 'bg-[#fd3e00] text-[#041404] shadow-[0_6px_18px_rgba(253,62,0,0.28)]'
                  : 'bg-[var(--bg-surface)] text-[#c6d3c7] ring-1 ring-white/[0.08] hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{day.label.replace(' Dec', '')}</span>
              {liveCount > 0 && (
                <span
                  aria-label={`${liveCount} live`}
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? 'bg-[#041404]' : 'bg-[#fd3e00]'
                  }`}
                />
              )}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setOnlyFollowed((v) => !v)}
          aria-pressed={onlyFollowed}
          aria-label="Followed matches only"
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${
            onlyFollowed
              ? 'bg-[#fd3e00] text-[#041404]'
              : 'bg-[var(--bg-card)] text-[#dce6dd] ring-1 ring-white/10 hover:bg-white/10'
          }`}
        >
          <Star
            className="h-4 w-4"
            fill={onlyFollowed ? '#041404' : 'none'}
          />
        </button>
      </div>

      {/* Match Groups */}
      <div className="relative mt-5 space-y-5">
        {grouped.followedSections.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-[#a7b8a8]">
              Followed
            </h2>
            <div
              className={`grid gap-3.5 ${
                grouped.followedSections.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
              }`}
            >
              {grouped.followedSections.map(renderSection)}
            </div>
          </div>
        )}

        {grouped.allSections.length > 0 && (
          <div className="space-y-2.5">
            {grouped.followedSections.length > 0 && (
              <h2 className="font-display text-[15px] font-bold tracking-[-0.01em] text-[#a7b8a8]">
                All Matches
              </h2>
            )}
            <div
              className={`grid gap-3.5 ${
                grouped.allSections.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
              }`}
            >
              {grouped.allSections.map(renderSection)}
            </div>
          </div>
        )}

        {grouped.followedSections.length === 0 && grouped.allSections.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl bg-[var(--bg-surface)] px-6 py-12 text-center ring-1 ring-white/[0.08]">
            <Star className="h-7 w-7 text-[#fd3e00]/80" strokeWidth={1.6} />
            <p className="font-display mt-3 text-[17px] font-bold text-[#f4f7f4]">
              No starred matches
            </p>
            <button
              type="button"
              onClick={() => setOnlyFollowed(false)}
              className="mt-4 h-9 rounded-full bg-[#fd3e00] px-5 text-[12.5px] font-bold text-[#041404]"
            >
              Show All
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
