import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Play,
  Send,
  Share2,
  ThumbsUp,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { FootballVideo, VideoComment } from '../../data/football';
import { FootballThumbArt } from './FootballThumbArt';

interface TikTokVideoViewerProps {
  videos: FootballVideo[];
  initialVideoId: string | null;
  likedVideoIds: string[];
  onToggleLikeVideo: (id: string) => void;
  onShareHint: (msg: string) => void;
  onClose: () => void;
}

function formatCompact(num: number): string {
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(num);
}

export function TikTokVideoViewer({
  videos,
  initialVideoId,
  likedVideoIds,
  onToggleLikeVideo,
  onShareHint,
  onClose,
}: TikTokVideoViewerProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [expandedCaptionId, setExpandedCaptionId] = useState<string | null>(null);
  const [commentsOpenFor, setCommentsOpenFor] = useState<FootballVideo | null>(null);
  const [commentDraft, setCommentDraft] = useState('');
  const [extraComments, setExtraComments] = useState<Record<string, VideoComment[]>>({});

  // Scroll immediately to the tapped video on open
  useEffect(() => {
    if (!initialVideoId || !scrollerRef.current) return;
    const idx = Math.max(
      0,
      videos.findIndex((v) => v.id === initialVideoId)
    );
    setActiveIdx(idx);
    const slide = scrollerRef.current.children[idx] as HTMLElement | undefined;
    slide?.scrollIntoView({ behavior: 'instant' as ScrollBehavior });
  }, [initialVideoId, videos]);

  // Lock background scroll while immersed in the pure-black reel feed
  useEffect(() => {
    if (!initialVideoId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [initialVideoId]);

  // Keyboard navigation (Escape, ArrowDown, ArrowUp, Space)
  useEffect(() => {
    if (!initialVideoId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (commentsOpenFor) {
        if (e.key === 'Escape') setCommentsOpenFor(null);
        return;
      }
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && scrollerRef.current) {
        e.preventDefault();
        const next = Math.min(videos.length - 1, activeIdx + 1);
        const slide = scrollerRef.current.children[next] as HTMLElement | undefined;
        slide?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === 'ArrowUp' && scrollerRef.current) {
        e.preventDefault();
        const prev = Math.max(0, activeIdx - 1);
        const slide = scrollerRef.current.children[prev] as HTMLElement | undefined;
        slide?.scrollIntoView({ behavior: 'smooth' });
      } else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [initialVideoId, activeIdx, videos.length, onClose, commentsOpenFor]);

  if (!initialVideoId) return null;

  const handleScroll = () => {
    if (!scrollerRef.current) return;
    const { scrollTop, clientHeight } = scrollerRef.current;
    if (clientHeight <= 0) return;
    const idx = Math.round(scrollTop / clientHeight);
    if (idx !== activeIdx && idx >= 0 && idx < videos.length) {
      setActiveIdx(idx);
      setPaused(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentsOpenFor) return;
    const text = commentDraft.trim();
    if (!text) return;
    const next: VideoComment = {
      id: `local-${Date.now()}`,
      author: 'You',
      text,
      timeAgo: 'now',
    };
    setExtraComments((prev) => ({
      ...prev,
      [commentsOpenFor.id]: [next, ...(prev[commentsOpenFor.id] ?? [])],
    }));
    setCommentDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black"
      role="dialog"
      aria-modal="true"
      aria-label="Focused video player"
    >
      {/* Floating minimal top chrome */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
        >
          {muted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Pure-black vertical snap-scrolling feed (TikTok experience) */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="h-full w-full snap-y snap-mandatory overflow-y-scroll bg-black no-scrollbar"
      >
        {videos.map((video, idx) => {
          const isActive = idx === activeIdx;
          const isLiked = likedVideoIds.includes(video.id);
          const isExpanded = expandedCaptionId === video.id;
          const addedCount = (extraComments[video.id] ?? []).length;

          return (
            <div
              key={video.id}
              className="relative flex h-[100dvh] w-full snap-start snap-always items-center justify-center overflow-hidden bg-black"
            >
              {/* Centered distraction-free video canvas (portrait edge-to-edge on mobile, sleek 9:16 stage on desktop) */}
              <div className="relative h-full w-full max-w-[460px] overflow-hidden bg-black sm:my-0 sm:rounded-none">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play video' : 'Pause video'}
                  className="relative block h-full w-full text-left"
                >
                  <div
                    className={`h-full w-full transition-transform duration-[1400ms] ease-out ${
                      isActive && !paused ? 'scale-[1.06]' : 'scale-100'
                    }`}
                  >
                    <FootballThumbArt
                      theme={video.artTheme}
                      className="h-full w-full rounded-none ring-0"
                    />
                  </div>

                  {/* Subtle cinematic dark edge vignette */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/88"
                    aria-hidden="true"
                  />

                  {/* Subtle paused play glyph whisper */}
                  {isActive && paused && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md">
                        <Play className="ml-1 h-7 w-7 fill-current" />
                      </span>
                    </span>
                  )}
                </button>

                {/* Bottom minimal caption + non-destructive chevron + 👍 & comments */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-3 px-4 pb-6 sm:px-5 sm:pb-7">
                  {/* Minimal caption with non-destructive expand/collapse chevron */}
                  <div className="pointer-events-auto min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[8.5px] font-black text-white"
                        style={{ backgroundColor: video.channelColor }}
                        aria-hidden="true"
                      >
                        {video.channelCode}
                      </span>
                      <span className="truncate text-[13px] font-semibold text-white/95">
                        {video.channel}
                      </span>
                      {video.verified && (
                        <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#5fd174]" />
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCaptionId((curr) =>
                          curr === video.id ? null : video.id
                        )
                      }
                      aria-expanded={isExpanded}
                      className="mt-1.5 flex w-full items-start gap-2 text-left"
                    >
                      <span
                        className={`min-w-0 flex-1 text-[13.5px] leading-[1.4] text-white/90 ${
                          isExpanded ? '' : 'line-clamp-1'
                        }`}
                      >
                        <strong className="font-semibold text-white">{video.title}</strong>
                        {isExpanded && (
                          <span className="mt-1.5 block text-[12.5px] leading-[1.45] text-white/75">
                            {video.caption}
                          </span>
                        )}
                      </span>
                      <span
                        aria-label={isExpanded ? 'Show less' : 'Show more'}
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/12 text-white/85 transition-colors hover:bg-white/25"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Minimal 👍 Like, Comments, Share controls at bottom beneath caption */}
                  <div className="pointer-events-auto flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleLikeVideo(video.id)}
                        aria-label={isLiked ? 'Unlike' : 'Like'}
                        aria-pressed={isLiked}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold tabular-nums backdrop-blur-md transition-all active:scale-95 ${
                          isLiked
                            ? 'bg-[#fd3e00] text-[#041404]'
                            : 'bg-white/12 text-white hover:bg-white/22'
                        }`}
                      >
                        <ThumbsUp
                          className="h-3.5 w-3.5"
                          strokeWidth={2.2}
                          fill={isLiked ? 'currentColor' : 'none'}
                        />
                        <span>{formatCompact(video.likes + (isLiked ? 1 : 0))}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCommentsOpenFor(video)}
                        aria-label="Open comments"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/12 px-3.5 text-[12px] font-semibold tabular-nums text-white backdrop-blur-md transition-all hover:bg-white/22 active:scale-95"
                      >
                        <MessageCircle className="h-3.5 w-3.5" strokeWidth={2.2} />
                        <span>{video.commentsCount + addedCount}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onShareHint('Link copied')}
                      aria-label="Share"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-white backdrop-blur-md transition-all hover:bg-white/22 active:scale-95"
                    >
                      <Share2 className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </button>
                  </div>
                </div>

                {/* Hairline playback progress along very bottom edge */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/15">
                  {isActive && (
                    <div
                      key={`${video.id}-${paused ? 'p' : 'play'}`}
                      className={`h-full w-full origin-left bg-white/85 ${
                        paused ? 'scale-x-50' : 'animate-[locomotiveProgress_12000ms_linear_infinite]'
                      }`}
                    />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Minimal pure-black frosted comments sheet */}
      {commentsOpenFor && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/55 backdrop-blur-[2px]"
          onClick={() => setCommentsOpenFor(null)}
        >
          <div
            className="animate-modal-rise flex max-h-[58vh] w-full max-w-[460px] flex-col overflow-hidden rounded-t-3xl bg-[#0a0a0a] ring-1 ring-white/12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
              <span className="font-display text-[14.5px] font-bold text-white tabular-nums">
                {commentsOpenFor.commentsCount +
                  (extraComments[commentsOpenFor.id]?.length ?? 0)}{' '}
                comments
              </span>
              <button
                type="button"
                onClick={() => setCommentsOpenFor(null)}
                aria-label="Close comments"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {[
                ...(extraComments[commentsOpenFor.id] ?? []),
                ...commentsOpenFor.sampleComments,
              ].map((c) => (
                <div key={c.id} className="space-y-0.5">
                  <div className="flex items-center gap-2 text-[12px]">
                    <span className="font-semibold text-white">{c.author}</span>
                    <span className="tabular-nums text-white/45">{c.timeAgo}</span>
                  </div>
                  <p className="text-[13px] leading-[1.4] text-white/80">{c.text}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleAddComment}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-black px-4 py-3"
            >
              <input
                type="text"
                value={commentDraft}
                onChange={(e) => setCommentDraft(e.target.value)}
                placeholder="Add a comment..."
                className="h-10 flex-1 rounded-full bg-white/10 px-4 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:ring-1 focus:ring-[#fd3e00]"
              />
              <button
                type="submit"
                aria-label="Send comment"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fd3e00] text-[#041404]"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
