import { CLUBS, type ClubInfo } from '../../data/football';

interface ClubCrestProps {
  clubId: string;
  size?: number;
  className?: string;
}

export function ClubCrest({ clubId, size = 28, className = '' }: ClubCrestProps) {
  const club: ClubInfo = CLUBS[clubId] ?? {
    id: clubId,
    name: clubId,
    shortName: clubId.slice(0, 3).toUpperCase(),
    monogram: clubId.slice(0, 3).toUpperCase(),
    primary: '#0b2f10',
    secondary: '#e8efe9',
    accent: '#fd3e00',
    shape: 'circle',
  };

  const textSize =
    club.monogram.length >= 4 ? 10.5 : club.monogram.length === 3 ? 12 : 14;

  // Contrast-aware monogram ink on bright club primaries (Al-Nassr yellow, Leeds white, Modena lime, Palermo blush)
  const lightPrimary =
    clubId === 'al-nassr' ||
    clubId === 'leeds' ||
    clubId === 'modena' ||
    clubId === 'palermo' ||
    clubId === 'eskisehir';
  const monogramColor = lightPrimary ? '#0f161b' : '#f6f9f6';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size} height={size} fill="none">
        {club.shape === 'shield' && (
          <>
            <path
              d="M24 3L41 9.5V23.5C41 34.4 33.4 41.8 24 45C14.6 41.8 7 34.4 7 23.5V9.5L24 3Z"
              fill={club.primary}
              stroke={club.accent}
              strokeWidth="2.4"
            />
            <path
              d="M24 6.8L37.4 11.9V23C37.4 31.8 31.4 37.9 24 40.9V6.8Z"
              fill={club.secondary}
              fillOpacity="0.16"
            />
          </>
        )}

        {club.shape === 'circle' && (
          <>
            <circle
              cx="24"
              cy="24"
              r="20"
              fill={club.primary}
              stroke={club.accent}
              strokeWidth="2.5"
            />
            <circle
              cx="24"
              cy="24"
              r="15.5"
              stroke={club.secondary}
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
          </>
        )}

        {club.shape === 'hex' && (
          <>
            <polygon
              points="24,3 42,13.5 42,34.5 24,45 6,34.5 6,13.5"
              fill={club.primary}
              stroke={club.secondary}
              strokeWidth="2.4"
            />
            <polygon
              points="24,7.5 38,15.6 38,32.4 24,40.5 10,32.4 10,15.6"
              fill={club.accent}
              fillOpacity="0.08"
            />
          </>
        )}

        {club.shape === 'badge' && (
          <>
            <rect
              x="6"
              y="5"
              width="36"
              height="38"
              rx="10"
              fill={club.primary}
              stroke={club.secondary}
              strokeWidth="2.2"
            />
            <line
              x1="6"
              y1="14"
              x2="42"
              y2="14"
              stroke={club.accent}
              strokeOpacity="0.5"
              strokeWidth="2"
            />
          </>
        )}

        <text
          x="24"
          y="28.5"
          textAnchor="middle"
          fill={monogramColor}
          fontFamily="Bricolage Grotesque, sans-serif"
          fontSize={textSize}
          fontWeight="800"
          letterSpacing="-0.04em"
        >
          {club.monogram}
        </text>
      </svg>
    </span>
  );
}

/** Minimal geometric football icon crafted for the KinoVolt glass dock */
export function FootballBallIcon({
  className = 'h-5 w-5',
  strokeWidth = 1.9,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.2" />
      <polygon points="12,7.6 15.6,10.2 14.2,14.5 9.8,14.5 8.4,10.2" />
      <line x1="12" y1="7.6" x2="12" y2="2.9" />
      <line x1="15.6" y1="10.2" x2="20.4" y2="8.8" />
      <line x1="14.2" y1="14.5" x2="17.6" y2="19.1" />
      <line x1="9.8" y1="14.5" x2="6.4" y2="19.1" />
      <line x1="8.4" y1="10.2" x2="3.6" y2="8.8" />
    </svg>
  );
}

/** Sleek pitch/scoreboard icon matching reference Football Matches tab */
export function FootballPitchIcon({
  className = 'h-5 w-5',
  strokeWidth = 1.9,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.8" y="4.8" width="18.4" height="14.4" rx="2.6" />
      <line x1="12" y1="4.8" x2="12" y2="19.2" />
      <circle cx="12" cy="12" r="2.7" />
      <path d="M2.8 8.7H6.2V15.3H2.8" />
      <path d="M21.2 8.7H17.8V15.3H21.2" />
    </svg>
  );
}
