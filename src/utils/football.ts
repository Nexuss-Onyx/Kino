import type {
  FootballDayId,
  FootballLeague,
  FootballMatch,
  FootballNewsItem,
  FootballNewsTab,
  FootballTVFilter,
  FootballVideo,
} from '../data/football';

export function filterFootballNews(
  items: FootballNewsItem[],
  tab: FootballNewsTab
): FootballNewsItem[] {
  return items.filter((item) => item.tabs.includes(tab));
}

export interface GroupedMatchSection {
  league: FootballLeague;
  matches: FootballMatch[];
}

export interface MatchesByDayResult {
  followedMatches: FootballMatch[];
  followedSections: GroupedMatchSection[];
  allSections: GroupedMatchSection[];
  liveCount: number;
}

export function groupMatchesByDay(
  matches: FootballMatch[],
  leagues: Record<string, FootballLeague>,
  day: FootballDayId,
  followedMatchIds: string[],
  onlyFollowed: boolean
): MatchesByDayResult {
  const dayMatches = matches.filter((m) => m.day === day);
  const followedSet = new Set(followedMatchIds);
  const followedMatches = dayMatches.filter((m) => followedSet.has(m.id));
  const liveCount = dayMatches.filter((m) => m.status === 'live').length;

  const sourceMatches = onlyFollowed ? followedMatches : dayMatches;

  const byLeague = new Map<string, FootballMatch[]>();
  for (const match of sourceMatches) {
    const existing = byLeague.get(match.leagueId) ?? [];
    existing.push(match);
    byLeague.set(match.leagueId, existing);
  }

  const followedSections: GroupedMatchSection[] = [];
  const allSections: GroupedMatchSection[] = [];

  for (const [leagueId, leagueMatches] of byLeague.entries()) {
    const league = leagues[leagueId];
    if (!league) continue;
    const section: GroupedMatchSection = { league, matches: leagueMatches };
    if (league.followed) {
      followedSections.push(section);
    } else {
      allSections.push(section);
    }
  }

  return {
    followedMatches,
    followedSections,
    allSections,
    liveCount,
  };
}

export function filterFootballVideos(
  videos: FootballVideo[],
  filter: FootballTVFilter
): FootballVideo[] {
  if (filter === 'all') return videos;
  return videos.filter((video) => video.category === filter);
}

export function countLiveMatchesForDay(
  matches: FootballMatch[],
  day: FootballDayId
): number {
  return matches.filter((m) => m.day === day && m.status === 'live').length;
}

export type ChannelCategoryFilter =
  | 'All'
  | 'Live Now'
  | 'Matchday'
  | 'Sports TV'
  | 'Studio'
  | 'Regional'
  | 'Tactical'
  | 'Press';

export interface LiveChannelFilterInput {
  name: string;
  nowPlaying: string;
  subtitle: string;
  category: string;
  isLive: boolean;
}

export function filterLiveChannels<T extends LiveChannelFilterInput>(
  channels: T[],
  category: ChannelCategoryFilter,
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  return channels.filter((ch) => {
    const matchesCategory =
      category === 'All'
        ? true
        : category === 'Live Now'
        ? ch.isLive
        : ch.category === category;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      ch.name.toLowerCase().includes(q) ||
      ch.nowPlaying.toLowerCase().includes(q) ||
      ch.subtitle.toLowerCase().includes(q) ||
      ch.category.toLowerCase().includes(q)
    );
  });
}

export type MixedVideoBlock =
  | { kind: 'wide'; video: FootballVideo }
  | { kind: 'pair'; videos: FootballVideo[] };

/**
 * Organizes videos into an editorial rhythm mixing wide highlight cards
 * with 2-column short portrait video pairs.
 */
export function buildMixedVideoBlocks(videos: FootballVideo[]): MixedVideoBlock[] {
  const blocks: MixedVideoBlock[] = [];
  let pendingShorts: FootballVideo[] = [];

  const flushShorts = () => {
    while (pendingShorts.length >= 2) {
      blocks.push({ kind: 'pair', videos: pendingShorts.slice(0, 2) });
      pendingShorts = pendingShorts.slice(2);
    }
    if (pendingShorts.length === 1) {
      blocks.push({ kind: 'wide', video: pendingShorts[0] });
      pendingShorts = [];
    }
  };

  for (const video of videos) {
    if (video.orientation === 'landscape') {
      flushShorts();
      blocks.push({ kind: 'wide', video });
    } else {
      pendingShorts.push(video);
      if (pendingShorts.length === 2) {
        blocks.push({ kind: 'pair', videos: pendingShorts });
        pendingShorts = [];
      }
    }
  }

  flushShorts();
  return blocks;
}
