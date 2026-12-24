export type SkeletonVariant =
  | 'movies-home'
  | 'poster-grid'
  | 'football-home'
  | 'football-matches'
  | 'football-tv';

interface ScrollSkeletonViewProps {
  variant: SkeletonVariant;
}

/**
 * Palette-matched emerald-obsidian skeleton loader displayed smoothly on
 * view transitions so users never see blank black or scratched surfaces.
 */
export function ScrollSkeletonView({ variant }: ScrollSkeletonViewProps) {
  if (variant === 'movies-home') {
    return (
      <div
        aria-busy="true"
        aria-label="Loading catalog"
        className="mx-auto w-full max-w-[1440px] px-4 pt-20 sm:px-6 md:pt-24 lg:px-10"
      >
        <div className="skeleton-shimmer mx-auto h-[340px] w-full max-w-[780px] rounded-[22px] ring-1 ring-white/[0.06] sm:h-[400px]" />
        <div className="mx-auto mt-6 flex max-w-[340px] flex-col items-center gap-3">
          <div className="skeleton-shimmer h-7 w-52 rounded-lg" />
          <div className="skeleton-shimmer h-4 w-40 rounded-md" />
          <div className="mt-1 flex gap-2.5">
            <div className="skeleton-shimmer h-10 w-24 rounded-full" />
            <div className="skeleton-shimmer h-10 w-32 rounded-full" />
            <div className="skeleton-shimmer h-10 w-24 rounded-full" />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="skeleton-shimmer aspect-[2/3] w-full rounded-[12px] ring-1 ring-white/[0.06]" />
              <div className="skeleton-shimmer h-3.5 w-3/4 rounded" />
              <div className="skeleton-shimmer h-3 w-1/2 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'poster-grid') {
    return (
      <div
        aria-busy="true"
        aria-label="Loading titles"
        className="mx-auto w-full max-w-[1440px] px-4 pt-[72px] sm:px-6 md:pt-20 lg:px-10"
      >
        <div className="flex items-center gap-2.5">
          <div className="skeleton-shimmer h-8 w-24 rounded-lg" />
          <div className="skeleton-shimmer h-9 w-16 rounded-xl" />
          <div className="skeleton-shimmer h-9 w-20 rounded-xl" />
          <div className="skeleton-shimmer h-9 w-20 rounded-xl" />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-5 lg:grid-cols-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="skeleton-shimmer aspect-[2/3] w-full rounded-[12px] ring-1 ring-white/[0.06]" />
              <div className="skeleton-shimmer h-3.5 w-4/5 rounded" />
              <div className="skeleton-shimmer h-3 w-1/2 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'football-tv') {
    return (
      <div
        aria-busy="true"
        aria-label="Loading TV hub"
        className="mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10"
      >
        <div className="skeleton-shimmer h-[265px] w-full rounded-[22px] ring-1 ring-white/[0.06] sm:h-[325px] lg:h-[365px]" />
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-shimmer h-[76px] rounded-2xl ring-1 ring-white/[0.06]" />
          ))}
        </div>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-shimmer h-[142px] rounded-2xl ring-1 ring-white/[0.06]" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'football-matches') {
    return (
      <div
        aria-busy="true"
        aria-label="Loading matches"
        className="mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10"
      >
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-shimmer h-9 w-24 rounded-xl" />
          ))}
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-shimmer h-[168px] rounded-2xl ring-1 ring-white/[0.06]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      aria-label="Loading football feed"
      className="mx-auto w-full max-w-[1440px] px-4 pt-[68px] sm:px-6 md:pt-20 lg:px-10"
    >
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton-shimmer h-9 w-24 rounded-xl" />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton-shimmer h-[76px] rounded-2xl ring-1 ring-white/[0.06]" />
        ))}
      </div>
      <div className="skeleton-shimmer mt-5 h-[220px] rounded-2xl ring-1 ring-white/[0.06]" />
      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton-shimmer h-[142px] rounded-2xl ring-1 ring-white/[0.06]" />
        ))}
      </div>
    </div>
  );
}
