type LogoMarkProps = {
  className?: string;
};

/** IPScope brand mark: a radar ring with a glowing core and crosshair ticks. */
export function LogoMark({ className = "h-9 w-9" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      aria-hidden
      role="presentation"
    >
      <defs>
        <linearGradient id="logo-ring" x1="10" y1="8" x2="38" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67e8f9" />
          <stop offset="0.55" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#4f7cff" />
        </linearGradient>
        <radialGradient id="logo-core" cx="0" cy="0" r="1" gradientTransform="translate(24 24) rotate(90) scale(9)">
          <stop stopColor="#e6feff" />
          <stop offset="1" stopColor="#22d3ee" />
        </radialGradient>
      </defs>
      <circle cx="24" cy="24" r="17" stroke="url(#logo-ring)" strokeWidth="2" opacity="0.9" />
      <circle cx="24" cy="24" r="10.5" stroke="#22d3ee" strokeWidth="1" opacity="0.35" />
      <path d="M24 6v5M24 37v5M6 24h5M37 24h5" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="24" r="4.4" fill="url(#logo-core)" />
      <circle cx="24" cy="24" r="8.5" stroke="#22d3ee" strokeWidth="1" opacity="0.5">
        <animate attributeName="r" values="5;14" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="2.6s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className={compact ? "h-8 w-8" : "h-9 w-9"} />
      <span className="font-display text-[1.15rem] font-semibold tracking-tight text-white">
        IP<span className="text-cyan-300">Scope</span>
      </span>
    </span>
  );
}
