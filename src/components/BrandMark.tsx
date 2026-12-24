interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 34, className = '' }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-[10px] bg-white shadow-[0_6px_18px_rgba(0,0,0,0.4)] ring-1 ring-white/25 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size * 0.72}
        height={size * 0.72}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Geometric silhouette inspired by the attached Forest Voltage mark */}
        <path
          d="M16 4C18.76 4 21 6.24 21 9V11.2H22.2C25.4 11.2 28 13.8 28 17C28 20.2 25.4 22.8 22.2 22.8H21V23C21 25.76 18.76 28 16 28C13.24 28 11 25.76 11 23V22.8H7.2L10.6 17L7.2 11.2H11V9C11 6.24 13.24 4 16 4Z"
          fill="#002901"
        />
        <circle cx="22.1" cy="17" r="3" fill="#ffffff" />
        <circle cx="22.1" cy="17" r="1.4" fill="#fd3e00" />
      </svg>
    </span>
  );
}
