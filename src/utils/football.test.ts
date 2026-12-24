import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  FOOTBALL_LEAGUES,
  FOOTBALL_MATCHES,
  FOOTBALL_NEWS,
  FOOTBALL_VIDEOS,
  LIVE_CHANNELS,
} from '../data/football.ts';
import {
  buildMixedVideoBlocks,
  countLiveMatchesForDay,
  filterFootballNews,
  filterFootballVideos,
  filterLiveChannels,
  groupMatchesByDay,
} from './football.ts';

describe('football utils', () => {
  it('filters editorial news by active category tab', () => {
    const transfers = filterFootballNews(FOOTBALL_NEWS, 'transfers');
    assert.ok(transfers.length >= 2);
    assert.ok(transfers.every((item) => item.tabs.includes('transfers')));

    const myClub = filterFootballNews(FOOTBALL_NEWS, 'my-club');
    assert.ok(myClub.length >= 2);
    assert.ok(myClub.every((item) => item.tabs.includes('my-club')));
  });

  it('groups Today matches into allSections with live match count', () => {
    const result = groupMatchesByDay(
      FOOTBALL_MATCHES,
      FOOTBALL_LEAGUES,
      'today',
      [],
      false
    );
    assert.equal(result.liveCount, 1);
    assert.equal(result.followedMatches.length, 0);
    assert.ok(result.allSections.some((s) => s.league.id === 'egyptian-pl'));
    assert.ok(result.allSections.some((s) => s.league.id === 'turkiye-kupasi'));
  });

  it('separates followed competitions from all matches on Tomorrow', () => {
    const result = groupMatchesByDay(
      FOOTBALL_MATCHES,
      FOOTBALL_LEAGUES,
      'tomorrow',
      ['m-tom-1'],
      false
    );
    assert.equal(result.followedMatches.length, 1);
    assert.equal(result.followedSections.length, 1);
    assert.equal(result.followedSections[0].league.id, 'premier-league');
    assert.ok(result.allSections.some((s) => s.league.id === 'championship'));
    assert.ok(result.allSections.some((s) => s.league.id === 'pro-league'));
  });

  it('filters only followed matches when onlyFollowed is true', () => {
    const emptyResult = groupMatchesByDay(
      FOOTBALL_MATCHES,
      FOOTBALL_LEAGUES,
      'today',
      [],
      true
    );
    assert.equal(emptyResult.followedSections.length, 0);
    assert.equal(emptyResult.allSections.length, 0);

    const activeResult = groupMatchesByDay(
      FOOTBALL_MATCHES,
      FOOTBALL_LEAGUES,
      'today',
      ['m-today-1'],
      true
    );
    assert.equal(activeResult.allSections.length, 1);
    assert.equal(activeResult.allSections[0].matches[0].id, 'm-today-1');
  });

  it('filters TV videos by category tab', () => {
    const all = filterFootballVideos(FOOTBALL_VIDEOS, 'all');
    const live = filterFootballVideos(FOOTBALL_VIDEOS, 'live');
    const highlights = filterFootballVideos(FOOTBALL_VIDEOS, 'highlights');
    assert.equal(all.length, FOOTBALL_VIDEOS.length);
    assert.ok(live.length >= 2 && live.every((v) => v.category === 'live'));
    assert.ok(highlights.length >= 2 && highlights.every((v) => v.category === 'highlights'));
  });

  it('counts live matches per day accurately', () => {
    assert.equal(countLiveMatchesForDay(FOOTBALL_MATCHES, 'today'), 1);
    assert.equal(countLiveMatchesForDay(FOOTBALL_MATCHES, 'yesterday'), 0);
  });

  it('provides 60 live channels and filters accurately by category and query', () => {
    assert.equal(LIVE_CHANNELS.length, 60);
    const liveOnly = filterLiveChannels(LIVE_CHANNELS, 'Live Now', '');
    assert.ok(liveOnly.length > 20 && liveOnly.every((c) => c.isLive));
    const sportsTv = filterLiveChannels(LIVE_CHANNELS, 'Sports TV', '');
    assert.ok(sportsTv.length >= 8 && sportsTv.every((c) => c.category === 'Sports TV'));
    const byQuery = filterLiveChannels(LIVE_CHANNELS, 'All', 'palermo');
    assert.equal(byQuery.length, 1);
    assert.equal(byQuery[0].id, 'ch-kv1');
  });

  it('builds mixed wide highlight and 2-col short video blocks in editorial order', () => {
    const initialSix = FOOTBALL_VIDEOS.slice(0, 6);
    const blocks = buildMixedVideoBlocks(initialSix);
    assert.equal(blocks.length, 4);
    assert.equal(blocks[0].kind, 'wide');
    assert.equal(blocks[1].kind, 'pair');
    assert.equal(blocks[1].videos.length, 2);
    assert.equal(blocks[2].kind, 'wide');
    assert.equal(blocks[3].kind, 'pair');
    assert.equal(blocks[3].videos.length, 2);
  });
});
