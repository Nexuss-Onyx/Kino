const HALFTONE_TEXTURE_URL = '/assets/aistudio/0733355ca97b5e38f3263fe87bd76395_bf5af796.jpg';

interface HalftoneBackdropProps {
  variant?: 'hero' | 'band' | 'corner' | 'card' | 'player';
  accentHex?: string;
  className?: string;
}

/**
 * Palette-themed halftone dot-matrix + subtle pixel-step texture built directly
 * from the attached organic halftone pattern. Masked smoothly so the background
 * adds tactile depth and crisp visual separation without ever competing with posters.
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
      >
        {/* Layer 1: Primary halftone wave field tinted in Forest Voltage emerald + Blaze Punch crest */}
        <div
          className="halftone-art-layer absolute -inset-x-[8%] -top-[6%] bottom-0"
          style={{
            opacity: 0.34,
            WebkitMaskImage:
              'radial-gradient(ellipse 84% 78% at 50% 42%, transparent 20%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.95) 78%, transparent 98%)',
            maskImage:
              'radial-gradient(ellipse 84% 78% at 50% 42%, transparent 20%, rgba(0,0,0,0.62) 52%, rgba(0,0,0,0.95) 78%, transparent 98%)',
          }}
        >
          <img
            src={HALFTONE_TEXTURE_URL}
            alt=""
            className="halftone-art-img"
            style={{ transform: 'rotate(-6deg) scale(1.12)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(128deg, #1b6923 0%, #2d9e38 38%, ${accentHex} 78%, #ff7a33 100%)`,
              mixBlendMode: 'multiply',
            }}
          />
        </div>

        {/* Layer 2: Soft lower Blaze Punch + Forest Voltage horizon rim directly separating hero from rails */}
        <div
          className="halftone-art-layer absolute inset-x-0 bottom-0 h-[44%]"
          style={{
            opacity: 0.24,
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 48%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 48%, transparent 100%)',
          }}
        >
          <img
            src={HALFTONE_TEXTURE_URL}
            alt=""
            className="halftone-art-img"
            style={{ transform: 'scale(1.06) rotate(176deg)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, #1c6b24 0%, ${accentHex} 48%, #268230 100%)`,
              mixBlendMode: 'multiply',
            }}
          />
        </div>

        {/* Layer 3: Precision micro pixel grid across the far left/right stage shoulders */}
        <div
          className="pixel-matrix-band absolute inset-0"
          style={{
            opacity: 0.55,
            WebkitMaskImage:
              'radial-gradient(ellipse 64% 68% at 50% 42%, transparent 32%, black 88%)',
            maskImage:
              'radial-gradient(ellipse 64% 68% at 50% 42%, transparent 32%, black 88%)',
          }}
        />

        {/* Layer 4: Optical deep focus spotlight well — keeps eyes locked onto the center hero poster */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 46% 52% at 50% 37%, ${accentHex}22 0%, rgba(3,11,4,0.14) 48%, rgba(3,11,4,0.78) 88%, var(--bg-canvas) 100%)`,
          }}
        />

        {/* Bottom calm fade into the catalog canvas */}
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
          className="halftone-art-layer absolute inset-0"
          style={{
            opacity: 0.26,
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 28%, rgba(0,0,0,0.95) 68%, transparent 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.85) 28%, rgba(0,0,0,0.95) 68%, transparent 100%)',
          }}
        >
          <img
            src={HALFTONE_TEXTURE_URL}
            alt=""
            className="halftone-art-img"
            style={{ transform: 'rotate(8deg) scale(1.15)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, #1b6923 0%, ${accentHex} 55%, #16591e 100%)`,
              mixBlendMode: 'multiply',
            }}
          />
        </div>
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
          className="halftone-art-layer absolute inset-0"
          style={{
            opacity: 0.28,
            WebkitMaskImage:
              'radial-gradient(ellipse 80% 80% at 88% 12%, black 0%, rgba(0,0,0,0.45) 55%, transparent 92%)',
            maskImage:
              'radial-gradient(ellipse 80% 80% at 88% 12%, black 0%, rgba(0,0,0,0.45) 55%, transparent 92%)',
          }}
        >
          <img
            src={HALFTONE_TEXTURE_URL}
            alt=""
            className="halftone-art-img"
            style={{ transform: 'scale(1.08) rotate(-4deg)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, #258730 0%, ${accentHex} 88%)`,
              mixBlendMode: 'multiply',
            }}
          />
        </div>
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
          className="halftone-art-layer absolute -right-4 -top-4 h-[135%] w-[85%] opacity-15 transition-opacity duration-300 group-hover:opacity-35"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 75% at 90% 10%, black 0%, transparent 80%)',
            maskImage:
              'radial-gradient(ellipse 75% 75% at 90% 10%, black 0%, transparent 80%)',
          }}
        >
          <img src={HALFTONE_TEXTURE_URL} alt="" className="halftone-art-img" />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, #2b9436 0%, ${accentHex} 100%)`,
              mixBlendMode: 'multiply',
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="halftone-art-layer absolute inset-0"
        style={{
          opacity: 0.16,
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, transparent 25%, black 88%)',
          maskImage:
            'radial-gradient(ellipse 82% 72% at 50% 50%, transparent 25%, black 88%)',
        }}
      >
        <img
          src={HALFTONE_TEXTURE_URL}
          alt=""
          className="halftone-art-img"
          style={{ transform: 'scale(1.06)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(125deg, #1b6923 0%, ${accentHex} 75%)`,
            mixBlendMode: 'multiply',
          }}
        />
      </div>
    </div>
  );
}

/**
 * Tactile stepped pixel-dither horizon rule separating the hero stage from the
 * catalog rails beneath — gives unmistakable architectural separation.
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
