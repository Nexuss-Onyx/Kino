export interface DockVisibilityInput {
  prevY: number;
  currentY: number;
  currentlyHidden: boolean;
  topThreshold?: number;
  deltaThreshold?: number;
}

/**
 * Determines whether the bottom floating navigation dock should be hidden
 * based on scroll direction.
 *
 * - Near the top of the page (`currentY <= topThreshold`): always visible (`false`).
 * - Scrolling content upward / moving further down (`delta >= deltaThreshold`): hide (`true`).
 * - Scrolling back downward / pulling toward top (`delta <= -deltaThreshold`): show (`false`).
 * - Small movements within `deltaThreshold`: retain previous state to prevent flicker.
 */
export function computeDockHidden({
  prevY,
  currentY,
  currentlyHidden,
  topThreshold = 48,
  deltaThreshold = 10,
}: DockVisibilityInput): boolean {
  const safeY = Math.max(0, currentY);
  if (safeY <= topThreshold) return false;

  const delta = safeY - Math.max(0, prevY);
  if (delta >= deltaThreshold) return true;
  if (delta <= -deltaThreshold) return false;
  return currentlyHidden;
}

/**
 * Detects rapid scroll bursts (wheel flicks / touch flings) so cards can surface
 * a crisp shimmer skeleton veil instead of exposing raw blank or faded surfaces.
 */
export function isFastScrollVelocity(
  deltaY: number,
  deltaMs: number,
  thresholdPxPerSec = 1800
): boolean {
  if (!Number.isFinite(deltaY) || !Number.isFinite(deltaMs) || deltaMs <= 0) {
    return false;
  }
  const pxPerSec = Math.abs(deltaY) / (deltaMs / 1000);
  return pxPerSec >= thresholdPxPerSec;
}
