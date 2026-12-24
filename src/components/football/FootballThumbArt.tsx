import { memo, useId } from 'react';
import type { FootballNewsItem } from '../../data/football';
import { ClubCrest } from './ClubCrest';

interface FootballThumbArtProps {
  theme: FootballNewsItem['artTheme'];
  homeClubId?: string;
  awayClubId?: string;
  compact?: boolean;
  className?: string;
}

const THEME_PALETTES: Record<
  FootballNewsItem['artTheme'],
  { bg: string; glow: string; line: string; accent: string; label: string }
> = {
  'spotlight-20': {
    bg: 'linear-gradient(145deg, #07190a 0%, #0d2b11 45%, #2b1309 100%)',
    glow: 'radial-gradient(circle at 72% 28%, rgba(253,62,0,0.42), transparent 56%)',
    line: 'rgba(253,62,0,0.34)',
    accent: '#fd3e00',
    label: 'TOP 20',
  },
  'christmas-fixtures': {
    bg: 'linear-gradient(140deg, #1b0c0d 0%, #0a1f0e 52%, #071209 100%)',
    glow: 'radial-gradient(circle at 30% 42%, rgba(253,62,0,0.45), transparent 58%)',
    line: 'rgba(255,155,112,0.3)',
    accent: '#fd3e00',
    label: 'DERBY',
  },
  'derby-flare': {
    bg: 'linear-gradient(140deg, #1b0c0d 0%, #0a1f0e 52%, #071209 100%)',
    glow: 'radial-gradient(circle at 30% 42%, rgba(253,62,0,0.45), transparent 58%)',
    line: 'rgba(255,155,112,0.3)',
    accent: '#ff7040',
    label: 'FIXTURE',
  },
  'manager-brief': {
    bg: 'linear-gradient(160deg, #081c0c 0%, #0d1d17 60%, #1d1409 100%)',
    glow: 'radial-gradient(circle at 68% 35%, rgba(61,168,70,0.34), transparent 55%)',
    line: 'rgba(130,224,142,0.28)',
    accent: '#4ed164',
    label: 'BRIEF',
  },
  'haaland-duel': {
    bg: 'linear-gradient(135deg, #091d2b 0%, #071a0d 55%, #16180f 100%)',
    glow: 'radial-gradient(circle at 76% 30%, rgba(108,171,221,0.38), transparent 55%)',
    line: 'rgba(124,194,232,0.3)',
    accent: '#7cc2e8',
    label: 'MATCHUP',
  },
  'barca-prospect': {
    bg: 'linear-gradient(140deg, #0b1936 0%, #2b0f1b 55%, #071409 100%)',
    glow: 'radial-gradient(circle at 26% 72%, rgba(237,187,0,0.26), transparent 52%)',
    line: 'rgba(237,187,0,0.28)',
    accent: '#edbb00',
    label: 'SCOUT',
  },
  'roma-link': {
    bg: 'linear-gradient(145deg, #2b0d14 0%, #10170f 62%, #071409 100%)',
    glow: 'radial-gradient(circle at 74% 62%, rgba(246,184,38,0.28), transparent 54%)',
    line: 'rgba(246,184,38,0.3)',
    accent: '#f6b826',
    label: 'RUMOR',
  },
  'vini-transfer': {
    bg: 'linear-gradient(135deg, #1b0c0f 0%, #081c0c 58%, #21100a 100%)',
    glow: 'radial-gradient(circle at 60% 24%, rgba(253,62,0,0.38), transparent 55%)',
    line: 'rgba(253,62,0,0.3)',
    accent: '#fd3e00',
    label: 'MARKET',
  },
  'tactical-press': {
    bg: 'linear-gradient(155deg, #061b0a 0%, #0e2d14 55%, #081409 100%)',
    glow: 'radial-gradient(circle at 50% 50%, rgba(61,168,70,0.34), transparent 62%)',
    line: 'rgba(235,248,236,0.22)',
    accent: '#63df76',
    label: 'TACTICS',
  },
  'stadium-night': {
    bg: 'linear-gradient(160deg, #051208 0%, #0b2410 48%, #0e161d 100%)',
    glow: 'radial-gradient(circle at 50% 10%, rgba(240,255,235,0.24), transparent 55%)',
    line: 'rgba(235,248,236,0.24)',
    accent: '#c7f0cc',
    label: 'NIGHT',
  },
};

export const FootballThumbArt = memo(function FootballThumbArt({
  theme,
  homeClubId,
  awayClubId,
  compact = false,
  className = '',
}: FootballThumbArtProps) {
  const palette = THEME_PALETTES[theme];
  const beamId = `beam-${useId().replace(/:/g, '')}`;

  return (
    <div
      className={`gpu-card relative overflow-hidden rounded-xl bg-[#0c1e0e] ring-1 ring-white/[0.1] ${className}`}
      style={{ background: palette.bg }}
    >
      {/* Ambient palette glow */}
      <div className="pointer-events-none absolute inset-0" style={{ background: palette.glow }} />

      {/* Crisp zero-stall CSS halftone dot wash */}
      <div
        aria-hidden="true"
        className="halftone-dots-dense pointer-events-none absolute inset-0 opacity-75"
      />
      {/* Shimmer skeleton veil surfaced only during ultra-fast scroll flings */}
      <div
        aria-hidden="true"
        className="fast-scroll-veil absolute inset-0 z-20 overflow-hidden rounded-[inherit]"
      />

      {/* Crisp geometric pitch / stadium SVG overlay */}
      <svg
        viewBox="0 0 240 160"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Subtle pitch blueprint lines */}
        {(theme === 'tactical-press' || theme === 'haaland-duel') && (
          <g stroke={palette.line} strokeWidth="1.2" fill="none">
            <rect x="20" y="18" width="200" height="124" rx="4" />
            <line x1="120" y1="18" x2="120" y2="142" />
            <circle cx="120" cy="80" r="24" />
            <circle cx="88" cy="56" r="4" fill={palette.accent} stroke="none" />
            <circle cx="144" cy="96" r="4" fill="#f4f7f4" stroke="none" />
            <path d="M92 56 L142 94" strokeDasharray="4 4" stroke={palette.accent} />
          </g>
        )}

        {/* Bold editorial silhouette for TOP 20 */}
        {theme === 'spotlight-20' && (
          <g>
            <text
              x="16"
              y="124"
              fill={palette.accent}
              fillOpacity="0.22"
              fontFamily="Bricolage Grotesque, sans-serif"
              fontSize="112"
              fontWeight="900"
              letterSpacing="-0.06em"
            >
              20
            </text>
            <circle cx="176" cy="56" r="32" stroke={palette.accent} strokeWidth="1.6" strokeOpacity="0.55" fill="none" />
            <line x1="14" y1="136" x2="226" y2="136" stroke={palette.line} strokeWidth="1.5" />
          </g>
        )}

        {/* Floodlight arcs for night / derby / flare */}
        {(theme === 'derby-flare' || theme === 'stadium-night' || theme === 'christmas-fixtures') && (
          <g>
            <polygon points="120,0 18,160 76,160" fill={`url(#${beamId})`} opacity="0.24" />
            <polygon points="120,0 164,160 222,160" fill={`url(#${beamId})`} opacity="0.18" />
            <path d="M24 132 Q120 74 216 132" stroke={palette.line} strokeWidth="1.6" fill="none" />
            <circle cx="62" cy="108" r="18" fill={palette.accent} fillOpacity="0.28" />
            <defs>
              <linearGradient id={beamId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </g>
        )}

        {/* Press conference backdrop geometry */}
        {(theme === 'manager-brief' || theme === 'roma-link' || theme === 'barca-prospect' || theme === 'vini-transfer') && (
          <g stroke={palette.line} strokeWidth="1" fill="none">
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={14 + col * 37}
                  y={14 + row * 28}
                  width="24"
                  height="16"
                  rx="2"
                  opacity={row % 2 === col % 2 ? 0.45 : 0.16}
                />
              ))
            )}
            <circle cx="120" cy="80" r="34" fill={palette.accent} fillOpacity="0.16" stroke={palette.accent} strokeOpacity="0.45" />
          </g>
        )}
      </svg>

      {/* Optional centered club crests */}
      {(homeClubId || awayClubId) && (
        <div className="relative z-10 flex h-full w-full items-center justify-center gap-2.5 p-2">
          {homeClubId && <ClubCrest clubId={homeClubId} size={compact ? 30 : 42} className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]" />}
          {homeClubId && awayClubId && (
            <span className="font-display text-[11px] font-bold tracking-[0.08em] text-white/70">
              VS
            </span>
          )}
          {awayClubId && <ClubCrest clubId={awayClubId} size={compact ? 30 : 42} className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]" />}
        </div>
      )}

      {/* Subtle corner art label only on larger artwork */}
      {!compact && !(homeClubId || awayClubId) && (
        <div className="relative z-10 flex h-full flex-col justify-between p-3">
          <div className="flex items-center gap-1.5">
            <span className="h-[5px] w-[5px]" style={{ backgroundColor: palette.accent }} />
            <span className="font-display text-[10px] font-bold tracking-[0.14em] text-white/75 uppercase">
              {palette.label}
            </span>
          </div>
          <div className="h-px w-10 bg-white/25" />
        </div>
      )}

      {/* Subtle inner top bevel */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </div>
  );
});
