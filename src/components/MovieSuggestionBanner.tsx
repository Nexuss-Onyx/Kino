import { memo, useState } from 'react';
import { Dices, Star } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { HalftoneBackdrop } from './HalftoneBackdrop';
import { PosterArt } from './PosterArt';

interface MovieSuggestionBannerProps {
  movie: TitleItem;
  onSelectMovie: (movie: TitleItem) => void;
  onRollSuggestion: () => void;
}

/**
 * Interactive Movie Suggestion banner replacing the static Networks strip.
 * Clicking the suggested movie opens its full detail sheet; clicking the dice
 * button on the right smoothly rolls a fresh movie pick from the catalog.
 */
export const MovieSuggestionBanner = memo(function MovieSuggestionBanner({
  movie,
  onSelectMovie,
  onRollSuggestion,
}: MovieSuggestionBannerProps) {
  const [rollCount, setRollCount] = useState(0);

  const handleRoll = () => {
    setRollCount((c) => c + 1);
    onRollSuggestion();
  };

  return (
    <div className="relative my-3 overflow-hidden border-y border-white/[0.08] bg-[#061307]/85 py-3.5 sm:my-5 sm:py-4">
      <HalftoneBackdrop variant="band" accentHex="#fd3e00" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 45% 120% at 14% 50%, ${movie.accentHex}28 0%, transparent 72%)`,
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:px-10">
        {/* Clickable suggested movie card */}
        <button
          type="button"
          onClick={() => onSelectMovie(movie)}
          aria-label={`View details for suggested movie ${movie.title}`}
          className="group flex min-w-0 flex-1 items-center gap-3 rounded-2xl p-1 text-left transition-colors hover:bg-white/[0.05] focus-visible:outline-[#fd3e00] sm:gap-4"
        >
          <div className="relative shrink-0">
            <PosterArt
              item={movie}
              showTitle={false}
              showChrome={false}
              className="h-[66px] w-[46px] rounded-lg ring-1 ring-white/15 transition-transform duration-200 ease-cinema group-hover:scale-105 group-hover:ring-[#fd3e00]/65 sm:h-[78px] sm:w-[54px]"
            />
          </div>

          <div key={movie.id} className="animate-hero-glide min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="h-[5px] w-[5px] shrink-0 bg-[#fd3e00]"
                aria-hidden="true"
              />
              <span className="text-[10.5px] font-bold tracking-[0.14em] text-[#fd3e00] uppercase">
                Suggestion
              </span>
              <span className="hidden items-center gap-1 text-[11px] font-semibold tabular-nums text-[#dce6dd] sm:inline-flex">
                <Star className="h-3 w-3 fill-[#fd3e00] text-[#fd3e00]" />
                {movie.rating}
              </span>
            </div>

            <h2 className="font-display mt-0.5 truncate text-[17px] font-bold leading-[1.18] tracking-[-0.02em] text-[#f4f7f4] transition-colors group-hover:text-white sm:text-[21px]">
              {movie.title}
            </h2>

            <p className="mt-0.5 truncate text-[12px] text-[#9eb19f] sm:text-[13px]">
              <span>{movie.genres[0]}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{movie.year}</span>
              <span aria-hidden="true"> · </span>
              <span className="tabular-nums">{movie.runtime}</span>
              <span className="hidden text-[#7c907e] md:inline">
                {' '}
                — {movie.tagline}
              </span>
            </p>
          </div>
        </button>

        {/* Right Dice Suggest button */}
        <button
          type="button"
          onClick={handleRoll}
          aria-label="Suggest another movie"
          className="btn-blaze inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-[12.5px] font-extrabold tracking-[0.04em] uppercase sm:h-11 sm:px-5 sm:text-[13px]"
        >
          <Dices
            className="h-4 w-4 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[18px] sm:w-[18px]"
            style={{ transform: `rotate(${rollCount * 360}deg)` }}
            strokeWidth={2.25}
          />
          <span>Suggest</span>
        </button>
      </div>
    </div>
  );
});
