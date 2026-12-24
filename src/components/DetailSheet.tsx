import { Bookmark, Check, Download, Play, Star, X } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { HalftoneBackdrop } from './HalftoneBackdrop';
import { PosterArt } from './PosterArt';

interface DetailSheetProps {
  item: TitleItem | null;
  related: TitleItem[];
  isSaved: boolean;
  isDownloaded: boolean;
  onClose: () => void;
  onPlay: (item: TitleItem) => void;
  onToggleWatchlist: (id: string) => void;
  onToggleDownload: (id: string) => void;
  onSelectRelated: (item: TitleItem) => void;
}

export function DetailSheet({
  item,
  related,
  isSaved,
  isDownloaded,
  onClose,
  onPlay,
  onToggleWatchlist,
  onToggleDownload,
  onSelectRelated,
}: DetailSheetProps) {
  if (!item) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/76 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
      onClick={onClose}
    >
      <div
        className="glass-panel animate-modal-rise relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-t-[24px] sm:rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle halftone wash in top-right modal corner */}
        <HalftoneBackdrop variant="card" accentHex={item.accentHex} className="opacity-70" />

        {/* Ambient poster tone wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-60"
          style={{
            background: `radial-gradient(ellipse 80% 100% at 30% 0%, ${item.accentHex}38 0%, transparent 72%)`,
          }}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/15 backdrop-blur-md transition-colors hover:bg-white/15 hover:text-[#fd3e00]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative p-5 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="mx-auto w-[158px] shrink-0 sm:mx-0 sm:w-[196px]">
              <PosterArt
                item={item}
                showTitle={false}
                className="aspect-[2/3] w-full shadow-[0_18px_40px_rgba(0,0,0,0.65)]"
              />
            </div>

            <div className="min-w-0 flex-1 pt-1">
              <p className="text-[12px] font-semibold tracking-[0.08em] text-[#fd3e00] uppercase">
                {item.networkLabel}
              </p>

              <h2
                id="detail-title"
                className="font-display mt-1 text-balance text-[28px] leading-[1.1] font-bold tracking-[-0.025em] text-[#f4f7f4] sm:text-[34px]"
              >
                {item.title}
              </h2>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium text-[#b5c4b6]">
                <span className="inline-flex items-center gap-1 tabular-nums text-[#f4f7f4]">
                  <Star className="h-3.5 w-3.5 fill-[#fd3e00] text-[#fd3e00]" />
                  {item.rating}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.year}</span>
                <span aria-hidden="true">·</span>
                <span>{item.runtime}</span>
                <span aria-hidden="true">·</span>
                <span>{item.ageRating}</span>
                <span aria-hidden="true">·</span>
                <span>{item.format}</span>
              </p>

              <p className="mt-4 text-[14.5px] leading-[1.65] text-[#d9e4da] sm:text-[15px]">
                {item.synopsis}
              </p>

              <div className="mt-4 space-y-1 text-[13px] text-[#98ab99]">
                <p>
                  <span className="font-semibold text-[#e6eee7]">Director</span>
                  <span aria-hidden="true"> · </span>
                  {item.director}
                </p>
                <p>
                  <span className="font-semibold text-[#e6eee7]">Cast</span>
                  <span aria-hidden="true"> · </span>
                  {item.cast.join(', ')}
                </p>
                <p>
                  <span className="font-semibold text-[#e6eee7]">Genres</span>
                  <span aria-hidden="true"> · </span>
                  {item.genres.join(' · ')}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onPlay(item)}
                  className="btn-blaze inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13.5px] font-bold tracking-[0.03em] whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current" />
                  WATCH NOW
                </button>
                <button
                  type="button"
                  onClick={() => onToggleWatchlist(item.id)}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold whitespace-nowrap ring-1 transition-colors ${
                    isSaved
                      ? 'bg-[#fd3e00]/16 text-[#fd3e00] ring-[#fd3e00]/45'
                      : 'bg-white/6 text-[#edf3ee] ring-white/14 hover:bg-white/12'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      In Watch List
                    </>
                  ) : (
                    <>
                      <Bookmark className="h-4 w-4" />
                      Add List
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onToggleDownload(item.id)}
                  aria-label={isDownloaded ? `Remove download for ${item.title}` : `Download ${item.title}`}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-4 text-[13.5px] font-semibold whitespace-nowrap ring-1 transition-colors ${
                    isDownloaded
                      ? 'bg-emerald-500/15 text-[#9df59f] ring-emerald-400/40'
                      : 'bg-white/6 text-[#edf3ee] ring-white/14 hover:bg-white/12'
                  }`}
                >
                  <Download className="h-4 w-4" />
                  {isDownloaded ? 'Saved Offline' : 'Download'}
                </button>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="font-display mb-3.5 text-[16px] font-semibold text-[#f4f7f4]">
                More like this
              </h3>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4">
                {related.slice(0, 4).map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectRelated(rel)}
                    className="group text-left"
                  >
                    <PosterArt
                      item={rel}
                      showTitle={false}
                      className="aspect-[2/3] w-full transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:ring-[#fd3e00]/45"
                    />
                    <p className="mt-1.5 truncate text-[12.5px] font-semibold text-[#dce6dd] group-hover:text-white">
                      {rel.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
