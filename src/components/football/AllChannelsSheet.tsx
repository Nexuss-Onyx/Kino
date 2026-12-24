import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Radio, Search, X } from 'lucide-react';
import { LIVE_CHANNELS, type LiveChannel } from '../../data/football';
import {
  filterLiveChannels,
  type ChannelCategoryFilter,
} from '../../utils/football';

interface AllChannelsSheetProps {
  open: boolean;
  onClose: () => void;
  onWatchChannel: (channel: LiveChannel) => void;
}

const CHANNEL_FILTERS: ChannelCategoryFilter[] = [
  'All',
  'Live Now',
  'Matchday',
  'Sports TV',
  'Studio',
  'Regional',
  'Tactical',
  'Press',
];

export function AllChannelsSheet({
  open,
  onClose,
  onWatchChannel,
}: AllChannelsSheetProps) {
  const [category, setCategory] = useState<ChannelCategoryFilter>('All');
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const filtered = useMemo(
    () => filterLiveChannels(LIVE_CHANNELS, category, query),
    [category, query]
  );

  if (!open) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex flex-col bg-[var(--bg-canvas)]/96 backdrop-blur-2xl"
      role="dialog"
      aria-modal="true"
      aria-label="All live channels directory"
    >
      {/* Fixed compact directory header */}
      <div className="border-b border-white/[0.08] bg-[var(--bg-canvas)]/88 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-3 px-4 py-3.5 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Radio className="h-5 w-5 text-[#fd3e00]" strokeWidth={2.2} />
              <h2 className="font-display text-[19px] font-bold tracking-[-0.02em] text-[#f4f7f4] sm:text-[22px]">
                All Channels
              </h2>
              <span className="rounded-lg bg-white/[0.08] px-2 py-0.5 text-[11.5px] font-semibold tabular-nums text-[#a4b6a5]">
                {filtered.length}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close all channels"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-[#eef3ef] transition-colors hover:bg-[#fd3e00] hover:text-[#041404]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c907e]" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 60 live football & TV channels..."
              aria-label="Search channels"
              className="h-10 w-full rounded-xl bg-white/[0.07] pl-10 pr-4 text-[13.5px] text-white placeholder:text-[#7c907e] ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#fd3e00]"
            />
          </div>

          <div
            role="tablist"
            aria-label="Filter channel category"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar"
          >
            {CHANNEL_FILTERS.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={(e) => {
                    setCategory(cat);
                    e.currentTarget.scrollIntoView({
                      behavior: 'smooth',
                      inline: 'center',
                      block: 'nearest',
                    });
                  }}
                  className={`h-8 shrink-0 whitespace-nowrap rounded-lg px-3 text-[12px] font-semibold transition-all ${
                    active
                      ? 'bg-[#fd3e00] text-[#041404]'
                      : 'bg-white/[0.05] text-[#b9c9ba] ring-1 ring-white/[0.07] hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scrollable 60-channel responsive grid */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[1440px] px-4 py-5 sm:px-6 lg:px-10">
          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-[var(--bg-surface)] px-6 py-16 text-center ring-1 ring-white/[0.08]">
              <p className="font-display text-[17px] font-bold text-[#f4f7f4]">
                No channels found
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-3 text-[13px] font-semibold text-[#fd3e00]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-3.5 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => {
                    onWatchChannel(ch);
                  }}
                  className="gpu-card group relative flex min-h-[126px] flex-col justify-between overflow-hidden rounded-2xl bg-[var(--bg-card)] p-3.5 text-left ring-1 ring-white/[0.08] transition-all duration-150 hover:-translate-y-0.5 hover:ring-[#fd3e00]/55 sm:p-4"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-24 transition-opacity group-hover:opacity-40"
                    style={{
                      background: `radial-gradient(circle at 92% 10%, ${ch.accent} 0%, transparent 58%)`,
                    }}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-center justify-between gap-2">
                    <span className="font-display text-[10.5px] font-bold tracking-[0.1em] text-[#8ea190] tabular-nums">
                      {ch.code}
                    </span>
                    {ch.isLive ? (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-bold tabular-nums text-[#fd3e00]">
                        <span className="flex h-2 items-end gap-[1.5px]" aria-hidden="true">
                          <span className="live-eq-bar h-full w-[2px] rounded-full bg-[#fd3e00]" />
                          <span
                            className="live-eq-bar h-full w-[2px] rounded-full bg-[#fd3e00]"
                            style={{ animationDelay: '0.25s' }}
                          />
                        </span>
                        {ch.minuteLabel ?? 'LIVE'}
                      </span>
                    ) : (
                      <span className="text-[10.5px] font-semibold text-[#7d917f]">
                        TV
                      </span>
                    )}
                  </div>

                  <div className="relative mt-2.5 min-w-0">
                    <p className="font-display truncate text-[14.5px] font-bold text-[#f4f7f4] transition-colors group-hover:text-[#fd3e00] sm:text-[15.5px]">
                      {ch.name}
                    </p>
                    <p className="mt-0.5 truncate text-[11.5px] text-[#9eb19f]">
                      {ch.nowPlaying}
                    </p>
                  </div>

                  <div className="relative mt-2.5 flex items-center justify-between text-[10.5px] text-[#7c907e]">
                    <span className="truncate">{ch.category}</span>
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#eef3ef] transition-colors group-hover:bg-[#fd3e00] group-hover:text-[#041404]">
                      <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
