export function NetworkBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -top-24 right-[-80px] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute top-1/3 -left-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      <svg className="absolute inset-0 h-full w-full opacity-25" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="net" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#net)" strokeWidth="1">
          <path d="M40 140 L220 90 L390 180 L560 70 L780 160 L980 90 L1160 150" />
          <path d="M80 420 L250 360 L430 470 L640 330 L860 450 L1100 360" />
          <path d="M30 680 L210 620 L400 700 L610 590 L840 680 L1120 610" />
          <path d="M220 90 L250 360 L400 700" />
          <path d="M560 70 L640 330 L610 590" />
          <path d="M980 90 L860 450 L840 680" />
        </g>
        <g fill="#67e8f9">
          <circle cx="220" cy="90" r="3" />
          <circle cx="390" cy="180" r="3" />
          <circle cx="640" cy="330" r="3" />
          <circle cx="860" cy="450" r="3" />
          <circle cx="400" cy="700" r="3" />
        </g>
      </svg>
      <div className="scan-line absolute top-0 h-full w-1/3 opacity-40" />
    </div>
  );
}
