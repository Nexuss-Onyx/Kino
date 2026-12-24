import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { computeDockHidden, isFastScrollVelocity } from './scroll';

describe('computeDockHidden', () => {
  it('always keeps dock visible near the top of the page', () => {
    assert.equal(
      computeDockHidden({ prevY: 120, currentY: 20, currentlyHidden: true }),
      false
    );
    assert.equal(
      computeDockHidden({ prevY: 0, currentY: 48, currentlyHidden: true }),
      false
    );
  });

  it('hides dock temporarily when scrolling content up (scrollY increasing)', () => {
    assert.equal(
      computeDockHidden({ prevY: 100, currentY: 145, currentlyHidden: false }),
      true
    );
  });

  it('brings dock back when scrolling back down toward the top (scrollY decreasing)', () => {
    assert.equal(
      computeDockHidden({ prevY: 320, currentY: 260, currentlyHidden: true }),
      false
    );
  });

  it('preserves current state for tiny jitter deltas below threshold', () => {
    assert.equal(
      computeDockHidden({ prevY: 200, currentY: 205, currentlyHidden: true }),
      true
    );
    assert.equal(
      computeDockHidden({ prevY: 200, currentY: 196, currentlyHidden: false }),
      false
    );
  });

  it('clamps negative overscroll values to top visible state', () => {
    assert.equal(
      computeDockHidden({ prevY: 80, currentY: -15, currentlyHidden: true }),
      false
    );
  });
});

describe('isFastScrollVelocity', () => {
  it('returns true for rapid scroll flicks above threshold', () => {
    // 400px in 100ms = 4000 px/s
    assert.equal(isFastScrollVelocity(400, 100), true);
    assert.equal(isFastScrollVelocity(-350, 120), true);
  });

  it('returns false for calm reading scrolls below threshold', () => {
    // 80px in 120ms = 666 px/s
    assert.equal(isFastScrollVelocity(80, 120), false);
    assert.equal(isFastScrollVelocity(0, 50), false);
  });

  it('safely handles invalid or zero time intervals', () => {
    assert.equal(isFastScrollVelocity(500, 0), false);
    assert.equal(isFastScrollVelocity(500, -16), false);
  });
});
