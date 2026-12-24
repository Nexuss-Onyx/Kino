import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  safeReadString,
  safeReadStringList,
  safeWriteStorage,
  type StorageLike,
} from './storage';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

describe('storage utils', () => {
  it('reads valid string arrays and strips non-string entries', () => {
    const store = createMemoryStorage({
      list: JSON.stringify(['a', 42, '', null, 'b', 'c']),
    });
    assert.deepEqual(safeReadStringList('list', ['fallback'], 2, store), ['a', 'b']);
  });

  it('falls back cleanly on corrupted JSON or null storage', () => {
    const store = createMemoryStorage({ bad: '{not-json' });
    assert.deepEqual(safeReadStringList('bad', ['safe'], 10, store), ['safe']);
    assert.deepEqual(safeReadStringList('bad', ['safe'], 10, null), ['safe']);
  });

  it('enforces allowed values in safeReadString', () => {
    const store = createMemoryStorage({ theme: 'invalid', ok: 'voltage' });
    assert.equal(
      safeReadString('theme', 'forest', ['forest', 'voltage', 'obsidian'] as const, store),
      'forest'
    );
    assert.equal(
      safeReadString('ok', 'forest', ['forest', 'voltage', 'obsidian'] as const, store),
      'voltage'
    );
  });

  it('returns false without throwing when storage throws quota errors', () => {
    const throwing: StorageLike = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
    };
    assert.equal(safeWriteStorage('k', 'v', throwing), false);
    assert.equal(safeReadString('k', 'fallback', undefined, throwing), 'fallback');
  });
});
