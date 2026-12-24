import { memo, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TitleItem } from '../data/catalog';
import { PosterArt } from './PosterArt';

interface ContentRailProps {
  title: string;
  subtitle?: string;
  items: TitleItem[];
  actionLabel?: string;
  onAction?: () => void;
  onSelect: (item: TitleItem) => void;
  size?: 'standard' | 'compact';
}

export const ContentRail = memo(function ContentRail({
  title,
  subtitle,
  items,
  actionLabel,
  onAction,
  onSelect,
  size = 'standard',
}: ContentRailProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scroll = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(260, el.clientWidth * 0.72),
      behavior: 'smooth',
    });
  };

  return (
    <section className="group/rail relative mx-auto w-full max-w-[1440px] py-4 sm:py-5">
      <div className="mb-3 flex items-baseline justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="min-w-0">
          <h2 className="font-display truncate text-[20px] font-bold tracking-[-0.02em] text-[#f4f7f4] sm:text-[22px]">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-[13px] font-medium text-[#8ea190]">{subtitle}</p>
          )}
        </div>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-md px-1.5 py-1 text-[13px] font-semibold text-[#fd3e00] transition-colors hover:text-[#ff6f3d]"
          >
            {actionLabel}
            <ChevronRight className="h-4 w-4" strokeWidth={2.4} />
          </button>
        )}
      </div>

      <div className="relative">
        {/* Desktop hover scroll arrows */}
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Scroll ${title} left`}
          className="glass-dock absolute left-3 top-[40%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white opacity-0 transition-opacity duration-150 hover:text-[#fd3e00] group-hover/rail:opacity-100 md:flex lg:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={scrollerRef}
          className="no-scrollbar rail-fade-mask flex gap-3 overflow-x-auto px-4 pb-2 sm:gap-4 sm:px-6 lg:px-10"
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className={`group shrink-0 text-left transition-transform duration-200 ease-cinema hover:-translate-y-1 active:scale-[0.985] focus-visible:outline-[#fd3e00] ${
                size === 'compact'
                  ? 'w-[126px] sm:w-[148px] lg:w-[172px]'
                  : 'w-[138px] sm:w-[168px] lg:w-[196px]'
              }`}
            >
              <div className="relative">
                <PosterArt
                  item={item}
                  showTitle={false}
                  className="aspect-[2/3] w-full transition-shadow duration-200 group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.7)] group-hover:ring-[#fd3e00]/55"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 rounded-md bg-black/72 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#f4f7f4] opacity-0 backdrop-blur-md transition-opacity duration-150 group-hover:opacity-100"
                >
                  {item.rating}
                </span>
              </div>
              <p className="mt-2 line-clamp-2 text-[13px] leading-[1.32] font-semibold text-[#e8efe9] transition-colors group-hover:text-white sm:text-[14px]">
                {item.title}
              </p>
              <p className="mt-0.5 truncate text-[12px] text-[#7c907e]">
                {item.genres[0]}
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{item.year}</span>
              </p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Scroll ${title} right`}
          className="glass-dock absolute right-3 top-[40%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-white opacity-0 transition-opacity duration-150 hover:text-[#fd3e00] group-hover/rail:opacity-100 md:flex lg:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
});
