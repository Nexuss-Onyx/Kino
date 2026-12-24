import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG } from '../data/catalog';
import {
  cycleIndex,
  filterCatalog,
  formatPlaybackTime,
  getHeroItems,
  getVisibleSlice,
  pickNextSuggestion,
  pushHistoryId,
  toggleIdInList,
} from './catalog';

test('getHeroItems sorts trending items by trendingRank and popular by popularityScore', () => {
  const trending = getHeroItems(CATALOG, 'trending');
  assert.equal(trending.length, 5);
  assert.equal(trending[0].id, 'obsidian-accord');

  const popular = getHeroItems(CATALOG, 'popular');
  assert.equal(popular.length, 5);
  assert.ok(popular[0].popularityScore >= popular[1].popularityScore);
});

test('filterCatalog filters accurately by kind, network, genre, and query', () => {
  const movies = filterCatalog(CATALOG, { kind: 'movie' });
  assert.ok(movies.length > 0);
  assert.ok(movies.every((m) => m.kind === 'movie'));

  const voltMovies = filterCatalog(CATALOG, { kind: 'movie', network: 'volt-plus' });
  assert.ok(voltMovies.length > 0);
  assert.ok(voltMovies.every((m) => m.network === 'volt-plus' && m.kind === 'movie'));

  const search = filterCatalog(CATALOG, { query: 'solaris' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 'solaris-meridian');

  const genre = filterCatalog(CATALOG, { kind: 'series', genre: 'Fantasy' });
  assert.ok(genre.length >= 1);
  assert.equal(genre[0].id, 'iron-dominion');
});

test('getVisibleSlice returns bounded slice and accurate remaining count', () => {
  const result = getVisibleSlice(['a', 'b', 'c', 'd', 'e'], 3);
  assert.deepEqual(result.items, ['a', 'b', 'c']);
  assert.equal(result.hasMore, true);
  assert.equal(result.remaining, 2);

  const full = getVisibleSlice(['a', 'b'], 6);
  assert.deepEqual(full.items, ['a', 'b']);
  assert.equal(full.hasMore, false);
  assert.equal(full.remaining, 0);
});

test('toggleIdInList adds missing id to front and removes existing id', () => {
  const added = toggleIdInList(['a', 'b'], 'c');
  assert.deepEqual(added, ['c', 'a', 'b']);

  const removed = toggleIdInList(['c', 'a', 'b'], 'a');
  assert.deepEqual(removed, ['c', 'b']);
});

test('pushHistoryId deduplicates, prepends, and enforces cap', () => {
  const updated = pushHistoryId(['a', 'b', 'c'], 'b', 3);
  assert.deepEqual(updated, ['b', 'a', 'c']);

  const capped = pushHistoryId(['a', 'b', 'c'], 'd', 3);
  assert.deepEqual(capped, ['d', 'a', 'b']);
});

test('cycleIndex wraps smoothly forward and backward', () => {
  assert.equal(cycleIndex(0, -1, 5), 4);
  assert.equal(cycleIndex(4, 1, 5), 0);
  assert.equal(cycleIndex(2, 1, 5), 3);
  assert.equal(cycleIndex(0, 1, 0), 0);
});

test('formatPlaybackTime renders zero-padded mm:ss timestamps', () => {
  assert.equal(formatPlaybackTime(0), '00:00');
  assert.equal(formatPlaybackTime(65), '01:05');
  assert.equal(formatPlaybackTime(-5), '00:00');
});

test('pickNextSuggestion returns a movie distinct from currentId when possible', () => {
  const first = pickNextSuggestion(CATALOG, undefined, () => 0);
  assert.ok(first);
  assert.equal(first.kind, 'movie');

  const next = pickNextSuggestion(CATALOG, first.id, () => 0);
  assert.ok(next);
  assert.equal(next.kind, 'movie');
  assert.notEqual(next.id, first.id);

  assert.equal(pickNextSuggestion([], undefined, () => 0.5), undefined);

  const single = [CATALOG[0]];
  assert.equal(pickNextSuggestion(single, CATALOG[0].id, () => 0.5)?.id, CATALOG[0].id);
});

