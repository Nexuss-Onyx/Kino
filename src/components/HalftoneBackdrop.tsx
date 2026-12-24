interface HalftoneBackdropProps {
  variant?: 'hero' | 'band' | 'corner' | 'card' | 'player';
  accentHex?: string;
  className?: string;
}

/**
 * Pure CSS GPU-native halftone dot-matrix + subtle pixel-step texture.
 * Replaces heavy runtime image invert filters and mix-blend-mode compositing
 * so fast scrolling stays completely tear-free and never flashes black.
 */
export function HalftoneBackdrop({
  variant = 'hero',
  accentHex = '#fd3e00',
  className = '',
}: HalftoneBackdropProps) {
  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {/* Emerald + Blaze Punch radial halftone field */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage: `radial-gradient(${accentHex}55 1.35px, transparent 1.45px), radial-gradient(rgba(45, 158, 56, 0.42) 1.1px, transparent 1.25px)`,
            backgroundSize: '18px 18px, 12px 12px',
            backgroundPosition: '0 0, 6px 6px',
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 76% at 50% 42%, transparent 20%, rgba(0,0,0,0.68) 56%, rgba(0,0,0,0.96) 80%, transparent 100%)',
            maskImage:
              'radial-gradient(ellipse 84% 76% at 50% 42%, transparent 20%, rgba(0,0,0,0.68) 56%, rgba(0,0,0,0.96) 80%, transparent 100%)',
          }}
        />

        {/* Lower horizon halftone accent separating hero stage from rails */}
        <div
          className="absolute inset-x-0 bottom-0 h-[42%] opacity-60"
          style={{
            backgroundImage: `radial-gradient(${accentHex}44 1.15px, transparent 1.3px)`,
            backgroundSize: '11px 11px',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)',
          }}
        />

        {/* Precision micro pixel grid across the outer stage shoulders */}
        <div
          className="pixel-matrix-band absolute inset-0 opacity-50"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 64% 68% at 50% 42%, transparent 32%, black 88%)',
            maskImage:
              'radial-gradient(ellipse 64% 68% at 50% 42%, transparent 32%, black 88%)',
          }}
        />

        {/* Deep focus spotlight well keeping eyes locked on center hero */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 46% 52% at 50% 37%, ${accentHex}24 0%, rgba(3,11,4,0.14) 48%, rgba(3,11,4,0.78) 88%, var(--bg-canvas) 100%)`,
          }}
        />

        {/* Calm lower transition into catalog canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              'linear-gradient(to top, var(--bg-canvas) 0%, rgba(3,11,4,0.72) 55%, transparent 100%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'band') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage: `radial-gradient(${accentHex}45 1.1px, transparent 1.25px), radial-gradient(rgba(61, 168, 70, 0.34) 0.9px, transparent 1px)`,
            backgroundSize: '14px 14px, 9px 9px',
            backgroundPosition: '0 0, 4px 5px',
          }}
        />
        <div className="pixel-matrix-band absolute inset-0 opacity-45" />
      </div>
    );
  }

  if (variant === 'corner') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 top-0 h-[340px] w-[72%] max-w-[780px] overflow-hidden ${className}`}
      >
        <div
          className="absolute inset-0 opacity-75"
          style={{
            backgroundImage: `radial-gradient(${accentHex}48 1.25px, transparent 1.35px), radial-gradient(rgba(45, 158, 56, 0.36) 1px, transparent 1.15px)`,
            backgroundSize: '16px 16px, 10px 10px',
            backgroundPosition: '0 0, 5px 5px',
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 80% at 88% 12%, black 0%, rgba(0,0,0,0.45) 55%, transparent 92%)',
            maskImage:
              'radial-gradient(ellipse 80% 80% at 88% 12%, black 0%, rgba(0,0,0,0.45) 55%, transparent 92%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
      >
        <div
          className="halftone-dots-surface absolute -right-4 -top-4 h-[135%] w-[85%] opacity-45 transition-opacity duration-300 group-hover:opacity-75"
          style={{
            backgroundImage: `radial-gradient(${accentHex}40 1.05px, transparent 1.2px)`,
            backgroundSize: '11px 11px',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 75% at 90% 10%, black 0%, transparent 80%)',
            maskImage:
              'radial-gradient(ellipse 75% 75% at 90% 10%, black 0%, transparent 80%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `radial-gradient(${accentHex}38 1px, transparent 1.2px)`,
          backgroundSize: '14px 14px',
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, transparent 25%, black 88%)',
          maskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, transparent 25%, black 88%)',
        }}
      />
    </div>
  );
}

/**
 * Tactile stepped pixel-dither horizon rule separating the hero stage from the
 * catalog rails beneath.
 */
export function PixelDivider({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto flex w-full max-w-[1440px] items-center gap-3 px-4 sm:px-6 lg:px-10 ${className}`}
    >
      <span className="h-[5px] w-[5px] shrink-0 bg-[#fd3e00]" />
      <span className="h-px flex-1 bg-gradient-to-r from-[#fd3e00]/55 via-white/14 to-white/6" />
      <div className="pixel-dither-seam h-2 w-28 shrink-0 opacity-75 sm:w-44" />
      <span className="h-px w-12 shrink-0 bg-white/12 sm:w-24" />
      <span className="h-[3px] w-[3px] shrink-0 bg-[#3da846]/80" />
    </div>
  );
}
