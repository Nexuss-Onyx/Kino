import { useEffect, useRef } from 'react';
import { Check, Search, Trash2, X } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { CLUBS, MY_CLUB_OPTIONS } from '../data/football';
import { filterCatalog } from '../utils/catalog';
import { ClubCrest } from './football/ClubCrest';
import type { UtilityPanel } from './Header';
import { PosterArt } from './PosterArt';

export type ThemeMode = 'forest' | 'voltage' | 'obsidian';

interface UtilityDrawerProps {
  panel: UtilityPanel;
  catalog: TitleItem[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  historyIds: string[];
  downloadIds: string[];
  onClearHistory: () => void;
  onRemoveDownload: (id: string) => void;
  onSelectTitle: (item: TitleItem) => void;
  onClose: () => void;
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  myClubId: string;
  onMyClubChange: (clubId: string) => void;
}

const THEME_OPTIONS: Array<{ id: ThemeMode; label: string; note: string; swatch: string }> = [
  {
    id: 'forest',
    label: 'Forest Canvas',
    note: 'Balanced deep emerald-obsidian for long viewing sessions',
    swatch: '#09180a',
  },
  {
    id: 'voltage',
    label: 'Forest Voltage',
    note: 'Signature bold #002901 green surface with vivid contrast',
    swatch: '#002901',
  },
  {
    id: 'obsidian',
    label: 'Deep Obsidian',
    note: 'Neutral low-glare slate with pure Blaze Punch accents',
    swatch: '#111513',
  },
];

export function UtilityDrawer({
  panel,
  catalog,
  searchQuery,
  onSearchChange,
  historyIds,
  downloadIds,
  onClearHistory,
  onRemoveDownload,
  onSelectTitle,
  onClose,
  theme,
  onThemeChange,
  myClubId,
  onMyClubChange,
}: UtilityDrawerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (panel === 'search') {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [panel]);

  if (!panel) return null;

  const byId = new Map(catalog.map((i) => [i.id, i]));
  const historyItems = historyIds.map((id) => byId.get(id)).filter(Boolean) as TitleItem[];
  const downloadItems = downloadIds.map((id) => byId.get(id)).filter(Boolean) as TitleItem[];
  const searchResults =
    searchQuery.trim().length > 0
      ? filterCatalog(catalog, { query: searchQuery })
      : catalog.slice(0, 6);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-black/68 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${panel} panel`}
      onClick={onClose}
    >
      <div
        className="glass-panel flex h-full w-full max-w-[440px] flex-col rounded-none border-l border-white/12 sm:rounded-l-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <h2 className="font-display text-[20px] font-bold capitalize text-[#f4f7f4]">
            {panel === 'profile' ? 'Studio Profile' : panel === 'history' ? 'Watch History' : panel}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${panel}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#cfe0d0] transition-colors hover:bg-white/10 hover:text-[#fd3e00]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {panel === 'search' && (
            <div>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8ea190]" />
                <input
                  ref={inputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search titles, directors, genres..."
                  aria-label="Search titles"
                  className="h-11 w-full rounded-xl bg-white/8 pl-10 pr-4 text-[14px] text-white placeholder:text-[#7c907e] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#fd3e00]"
                />
              </div>

              <p className="mt-5 mb-3 text-[12px] font-semibold tracking-[0.06em] text-[#8ea190] uppercase">
                {searchQuery.trim()
                  ? `${searchResults.length} result${searchResults.length === 1 ? '' : 's'}`
                  : 'Popular searches'}
              </p>

              {searchResults.length === 0 ? (
                <div className="rounded-2xl bg-white/5 px-5 py-10 text-center">
                  <p className="text-[14px] font-medium text-[#d4e0d5]">
                    No titles matched “{searchQuery}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="mt-3 text-[13px] font-semibold text-[#fd3e00] hover:text-[#ff6a38]"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {searchResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTitle(item)}
                      className="group flex w-full items-center gap-3.5 rounded-xl p-2 text-left transition-colors hover:bg-white/8"
                    >
                      <PosterArt
                        item={item}
                        showTitle={false}
                        className="aspect-[2/3] w-12 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold text-[#f4f7f4] group-hover:text-[#fd3e00]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-[#8ea190]">
                          {item.kind === 'series' ? 'Series' : item.kind === 'anime' ? 'Animation' : 'Movie'} · {item.genres[0]} · {item.year}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {panel === 'history' && (
            <div>
              {historyItems.length > 0 && (
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[12.5px] text-[#8ea190]">
                    {historyItems.length} recently viewed
                  </span>
                  <button
                    type="button"
                    onClick={onClearHistory}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#fd3e00] hover:text-[#ff6b39]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear all
                  </button>
                </div>
              )}

              {historyItems.length === 0 ? (
                <div className="rounded-2xl bg-white/5 px-5 py-12 text-center">
                  <p className="text-[14px] font-medium text-[#d4e0d5]">No viewing history yet.</p>
                  <p className="mt-1 text-[13px] text-[#8ea190]">
                    Titles you inspect or preview will appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {historyItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectTitle(item)}
                      className="group flex w-full items-center gap-3.5 rounded-xl p-2 text-left transition-colors hover:bg-white/8"
                    >
                      <PosterArt
                        item={item}
                        showTitle={false}
                        className="aspect-[2/3] w-12 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[14px] font-semibold text-[#f4f7f4] group-hover:text-[#fd3e00]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-[#8ea190]">
                          {item.networkLabel} · {item.runtime}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {panel === 'downloads' && (
            <div>
              {downloadItems.length === 0 ? (
                <div className="rounded-2xl bg-white/5 px-5 py-12 text-center">
                  <p className="text-[14px] font-medium text-[#d4e0d5]">Your offline library is empty.</p>
                  <p className="mt-1 text-[13px] text-[#8ea190]">
                    Open any title detail sheet and select Download.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {downloadItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl bg-white/5 p-2.5 ring-1 ring-white/8"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectTitle(item)}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <PosterArt
                          item={item}
                          showTitle={false}
                          className="aspect-[2/3] w-12 shrink-0 rounded-lg"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[14px] font-semibold text-[#f4f7f4]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-[12.5px] text-[#8ea190]">
                            {item.format} · {item.runtime}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveDownload(item.id)}
                        aria-label={`Remove ${item.title} from downloads`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#8ea190] transition-colors hover:bg-white/10 hover:text-[#fd3e00]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {panel === 'profile' && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] ring-1 ring-white/16">
                  <ClubCrest clubId={myClubId} size={38} />
                </span>
                <div>
                  <p className="font-display text-[17px] font-bold text-[#f4f7f4]">
                    {(CLUBS[myClubId] ?? CLUBS.newcastle).name}
                  </p>
                  <p className="text-[13px] text-[#8ea190]">Favorite Club · 4K HDR</p>
                </div>
              </div>

              <div>
                <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#8ea190] uppercase">
                  Favorite Club
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {MY_CLUB_OPTIONS.map((clubId) => {
                    const club = CLUBS[clubId];
                    if (!club) return null;
                    const active = myClubId === clubId;
                    return (
                      <button
                        key={clubId}
                        type="button"
                        onClick={() => onMyClubChange(clubId)}
                        aria-pressed={active}
                        className={`flex flex-col items-center gap-2 rounded-2xl px-2.5 py-3 text-center ring-1 transition-all ${
                          active
                            ? 'bg-[#fd3e00]/14 ring-[#fd3e00]/70'
                            : 'bg-white/4 ring-white/10 hover:bg-white/8'
                        }`}
                      >
                        <ClubCrest clubId={clubId} size={30} />
                        <span className="truncate text-[11.5px] font-semibold text-[#eef3ef]">
                          {club.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-[12px] font-semibold tracking-[0.06em] text-[#8ea190] uppercase">
                  Viewing Surface Theme
                </h3>
                <div className="mt-3 space-y-2.5">
                  {THEME_OPTIONS.map((opt) => {
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onThemeChange(opt.id)}
                        aria-pressed={active}
                        className={`flex w-full items-center gap-3.5 rounded-2xl p-3.5 text-left ring-1 transition-all ${
                          active
                            ? 'bg-[#fd3e00]/12 ring-[#fd3e00]/60'
                            : 'bg-white/4 ring-white/10 hover:bg-white/8'
                        }`}
                      >
                        <span
                          className="h-9 w-9 shrink-0 rounded-xl ring-1 ring-white/25"
                          style={{ backgroundColor: opt.swatch }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[14px] font-semibold text-[#f4f7f4]">{opt.label}</p>
                          <p className="text-[12px] text-[#8ea190]">{opt.note}</p>
                        </div>
                        {active && <Check className="h-4 w-4 shrink-0 text-[#fd3e00]" strokeWidth={2.6} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
