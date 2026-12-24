import { useState } from 'react';
import {
  Camera,
  Pause,
  Play,
  Radio,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CLUBS, type LiveChannel, type LiveHeroEvent } from '../../data/football';
import { HalftoneBackdrop } from '../HalftoneBackdrop';
import { ClubCrest } from './ClubCrest';

export type ActiveBroadcast =
  | { kind: 'event'; event: LiveHeroEvent }
  | { kind: 'channel'; channel: LiveChannel };

interface LiveMatchPlayerProps {
  broadcast: ActiveBroadcast | null;
  onClose: () => void;
}

const CAMERA_FEEDS = ['Main Broadcast', 'Tactical All-22', 'Touchline Audio'];

export function LiveMatchPlayer({ broadcast, onClose }: LiveMatchPlayerProps) {
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [cameraIdx, setCameraIdx] = useState(0);

  if (!broadcast) return null;

  const isEvent = broadcast.kind === 'event';
  const title = isEvent
    ? `${CLUBS[broadcast.event.homeClubId]?.shortName} vs ${CLUBS[broadcast.event.awayClubId]?.shortName}`
    : `${broadcast.channel.name} · ${broadcast.channel.nowPlaying}`;
  const subtitle = isEvent
    ? `${broadcast.event.competition} · ${broadcast.event.stadium}`
    : broadcast.channel.subtitle;
  const viewers = isEvent ? broadcast.event.viewers : broadcast.channel.viewers;
  const isLive = isEvent ? broadcast.event.isLive : broadcast.channel.isLive;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Live player: ${title}`}
    >
      <div className="animate-modal-rise glass-panel relative flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#fd3e00] px-2 py-0.5 text-[10.5px] font-extrabold tracking-[0.08em] text-[#041404] uppercase">
                <Radio className="h-3 w-3" />
                Live
              </span>
            ) : (
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10.5px] font-bold tracking-[0.08em] text-[#dce6dd] uppercase">
                Replay
              </span>
            )}
            <div className="min-w-0">
              <h2 className="font-display truncate text-[16px] font-bold text-[#f4f7f4] sm:text-[18px]">
                {title}
              </h2>
              <p className="truncate text-[12px] text-[#8ea190]">{subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close live player"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#eef3ef] transition-colors hover:bg-[#fd3e00] hover:text-[#041404]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Widescreen Broadcast Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#041006]">
          <HalftoneBackdrop variant="player" accentHex="#fd3e00" />
          {/* Ambient pitch rings */}
          <svg
            viewBox="0 0 800 450"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            aria-hidden="true"
          >
            <rect x="60" y="40" width="680" height="370" rx="8" stroke="#62d976" strokeWidth="1.5" fill="none" />
            <line x1="400" y1="40" x2="400" y2="410" stroke="#62d976" strokeWidth="1.5" />
            <circle cx="400" cy="225" r="78" stroke="#62d976" strokeWidth="1.5" fill="none" />
            <circle cx="400" cy="225" r="6" fill="#fd3e00" />
          </svg>

          {/* Center Scoreboard Graphic */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center gap-4 px-4 text-center">
            {isEvent ? (
              <div className="flex items-center gap-6 sm:gap-10">
                <div className="flex flex-col items-center gap-2">
                  <ClubCrest clubId={broadcast.event.homeClubId} size={62} />
                  <span className="font-display text-[14px] font-bold text-[#f4f7f4]">
                    {CLUBS[broadcast.event.homeClubId]?.shortName}
                  </span>
                </div>

                <div className="rounded-2xl bg-black/55 px-5 py-3 backdrop-blur-md ring-1 ring-white/15">
                  <p className="font-display text-[32px] font-black tabular-nums leading-none text-[#f4f7f4] sm:text-[42px]">
                    {broadcast.event.homeScore !== undefined
                      ? `${broadcast.event.homeScore} – ${broadcast.event.awayScore}`
                      : 'VS'}
                  </p>
                  <p className="mt-1 text-[11px] font-bold tracking-[0.12em] text-[#fd3e00] uppercase">
                    {broadcast.event.channelName}
                  </p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <ClubCrest clubId={broadcast.event.awayClubId} size={62} />
                  <span className="font-display text-[14px] font-bold text-[#f4f7f4]">
                    {CLUBS[broadcast.event.awayClubId]?.shortName}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <span
                  className="font-display rounded-xl px-3.5 py-1 text-[12px] font-black tracking-[0.14em] text-[#041404] uppercase"
                  style={{ backgroundColor: broadcast.channel.accent }}
                >
                  {broadcast.channel.code}
                </span>
                <p className="font-display mt-3 text-[28px] font-bold text-[#f4f7f4] sm:text-[36px]">
                  {broadcast.channel.nowPlaying}
                </p>
              </div>
            )}

            <p className="text-[12.5px] font-medium text-[#b4c4b5]">
              Feed: {CAMERA_FEEDS[cameraIdx]} · {viewers} watching
            </p>
          </div>
        </div>

        {/* Sleek Controls Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[var(--bg-surface)] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause feed' : 'Resume feed'}
              className="btn-blaze inline-flex h-10 w-10 items-center justify-center rounded-full"
            >
              {playing ? (
                <Pause className="h-4.5 w-4.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-4.5 w-4.5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-[#eef3ef] hover:bg-white/15"
            >
              {muted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
            </button>
            <span className="ml-1 hidden text-[12px] font-medium text-[#8ea190] sm:inline">
              {playing ? 'Stream preview active' : 'Paused'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Camera className="mr-1 h-4 w-4 text-[#7c907e]" />
            {CAMERA_FEEDS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setCameraIdx(idx)}
                className={`h-8 rounded-lg px-2.5 text-[11.5px] font-semibold transition-colors ${
                  cameraIdx === idx
                    ? 'bg-[#fd3e00]/18 text-[#fd3e00] ring-1 ring-[#fd3e00]/40'
                    : 'bg-white/[0.05] text-[#9eb19f] hover:bg-white/10 hover:text-white'
                }`}
              >
                {label.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
