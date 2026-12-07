export function WinterCrystal({ size = 120, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <g
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Vertical & diagonal axes */}
        <line x1="60" y1="8" x2="60" y2="112" />
        <line x1="15" y1="34" x2="105" y2="86" />
        <line x1="105" y1="34" x2="15" y2="86" />

        {/* Inner hexagon */}
        <polygon points="60,36 81,48 81,72 60,84 39,72 39,48" />

        {/* Outer branch chevrons */}
        <polyline points="52,20 60,28 68,20" />
        <polyline points="52,100 60,92 68,100" />

        <polyline points="23,46 31,43 29,34" />
        <polyline points="97,74 89,77 91,86" />

        <polyline points="91,34 89,43 97,46" />
        <polyline points="29,86 31,77 23,74" />

        {/* Center diamond */}
        <polygon points="60,52 67,60 60,68 53,60" />
      </g>
    </svg>
  );
}

export function WinterDivider({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`container-70 flex items-center gap-4 my-4 pointer-events-none select-none ${className}`}
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-ice to-glacier/30" />
      <WinterCrystal size={18} className="text-glacier/50 shrink-0" />
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-ice to-glacier/30" />
    </div>
  );
}

export function WinterHorizon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full ${className}`}
    >
      <path
        d="M0 95 L180 62 L340 84 L540 42 L730 78 L920 34 L1120 74 L1290 50 L1440 82 L1440 120 L0 120 Z"
        fill="rgba(156, 206, 255, 0.035)"
      />
      <path
        d="M0 105 L240 78 L430 96 L640 60 L860 92 L1060 56 L1260 88 L1440 70"
        stroke="rgba(156, 206, 255, 0.14)"
        strokeWidth="1"
      />
    </svg>
  );
}
