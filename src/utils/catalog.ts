import type { MediaKind, NetworkId, TitleItem } from '../data/catalog';

export type FeedMode = 'trending' | 'popular';

export interface FilterOptions {
  kind?: MediaKind | 'all';
  network?: NetworkId | 'all';
  genre?: string | 'all';
  query?: string;
}

export function getHeroItems(catalog: TitleItem[], mode: FeedMode): TitleItem[] {
  const sorted = [...catalog].sort((a, b) => {
    if (mode === 'trending') {
      const rankA = a.trendingRank ?? 999;
      const rankB = b.trendingRank ?? 999;
      if (rankA !== rankB) return rankA - rankB;
      return b.popularityScore - a.popularityScore;
    }
    return b.popularityScore - a.popularityScore;
  });
  return sorted.slice(0, 5);
}

export function filterCatalog(catalog: TitleItem[], options: FilterOptions): TitleItem[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();

  return catalog.filter((item) => {
    if (options.kind && options.kind !== 'all' && item.kind !== options.kind) {
      return false;
    }
    if (options.network && options.network !== 'all' && item.network !== options.network) {
      return false;
    }
    if (
      options.genre &&
      options.genre !== 'all' &&
      !item.genres.some((g) => g.toLowerCase() === options.genre!.toLowerCase())
    ) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        item.title,
        item.networkLabel,
        item.director,
        item.kind,
        ...item.genres,
        ...item.cast,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function getVisibleSlice<T>(items: T[], visibleCount: number): {
  items: T[];
  hasMore: boolean;
  remaining: number;
} {
  const safeCount = Math.max(0, visibleCount);
  const sliced = items.slice(0, safeCount);
  const remaining = Math.max(0, items.length - sliced.length);
  return {
    items: sliced,
    hasMore: remaining > 0,
    remaining,
  };
}

export function toggleIdInList(list: string[], id: string): string[] {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }
  return [id, ...list];
}

export function pushHistoryId(list: string[], id: string, maxItems = 12): string[] {
  const deduped = [id, ...list.filter((item) => item !== id)];
  return deduped.slice(0, maxItems);
}

export function cycleIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return (current + delta + length) % length;
}

export function formatPlaybackTime(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function pickNextSuggestion(
  catalog: TitleItem[],
  currentId?: string,
  rng: () => number = Math.random
): TitleItem | undefined {
  const movies = catalog.filter((item) => item.kind === 'movie');
  const pool = movies.length > 0 ? movies : catalog;
  if (pool.length === 0) return undefined;
  if (pool.length === 1) return pool[0];

  const candidates = currentId
    ? pool.filter((item) => item.id !== currentId)
    : pool;
  const pickFrom = candidates.length > 0 ? candidates : pool;
  const safeRng = Math.min(0.999999, Math.max(0, rng()));
  const index = Math.floor(safeRng * pickFrom.length);
  return pickFrom[index];
}

