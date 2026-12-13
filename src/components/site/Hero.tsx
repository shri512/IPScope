import { ArrowRight, Crosshair, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { HeroGlobe } from "./HeroGlobe";

const HERO_STATS = [
  { value: "IPv4", label: "& IPv6" },
  { value: "2", label: "Lookup paths" },
  { value: "12", label: "Saved lookups" },
  { value: "0", label: "API keys" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[104px] pb-16 sm:pt-[128px] lg:pb-24">
      {/* layered backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 bg-glow-cyan opacity-70" />
        <div className="absolute top-24 right-0 h-[420px] w-[420px] bg-glow-blue opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#04070d]" />
      </div>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Copy */}
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-3.5 py-1.5 text-xs text-cyan-100/90">
            <span className="live-dot h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Open-source network intelligence
            <span className="font-mono text-[0.65rem] text-cyan-300/70">v1.0</span>
          </div>

          <h1 className="font-display text-[2.6rem] leading-[1.04] font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.1rem]">
            Explore the Network.
            <span className="mt-2 block text-gradient">Understand the Address.</span>
          </h1>

          <p className="mt-6 max-w-lg text-[0.98rem] leading-7 text-slate-400 sm:text-base">
            IPScope turns a bare IP address into readable intelligence — country, city,
            ISP, organization, ASN and approximate coordinates, plotted on an interactive
            dark map. Built for engineers who want a fast, private way to understand any
            IPv4 or IPv6 address.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#tracker" className="btn btn-primary group">
              <Crosshair className="h-4 w-4" />
              Explore the Tracker
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/shri512/IPScope"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost group"
            >
              <GitHubGlyph className="h-4 w-4" />
              View on GitHub
              <ArrowRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-4 border-t border-white/[0.06] pt-6 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-lg font-medium text-white">{stat.value}</dt>
                <dd className="mt-0.5 text-[0.72rem] tracking-wide text-slate-500 uppercase">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Globe + floating telemetry cards */}
        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="relative aspect-square w-full">
            <HeroGlobe className="absolute inset-0 h-full w-full" />

            {/* orbit ring decoration */}
            <div className="pointer-events-none absolute inset-[8%] rounded-full border border-cyan-400/10" />
            <div className="pointer-events-none absolute inset-[20%] rounded-full border border-dashed border-cyan-400/[0.08]" />

            {/* telemetry card: lookup */}
            <div className="float-slow absolute top-[6%] left-0 w-[62%] max-w-[230px] rounded-xl border border-cyan-400/20 bg-[rgba(8,15,26,0.86)] p-3 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-2 text-[0.62rem] tracking-[0.16em] text-cyan-300/70 uppercase">
                <Terminal className="h-3 w-3" />
                Resolve
              </div>
              <p className="mt-1.5 font-mono text-[0.8rem] text-slate-200">8.8.8.8</p>
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between text-[0.66rem]">
                  <span className="text-slate-500">ISP</span>
                  <span className="text-slate-300">Google LLC</span>
                </div>
                <div className="flex items-center justify-between text-[0.66rem]">
                  <span className="text-slate-500">ASN</span>
                  <span className="font-mono text-cyan-300/90">AS15169</span>
                </div>
                <div className="flex items-center justify-between text-[0.66rem]">
                  <span className="text-slate-500">City</span>
                  <span className="text-slate-300">San Jose</span>
                </div>
              </div>
            </div>

            {/* telemetry card: status */}
            <div
              className="float-slow absolute right-0 bottom-[8%] w-[54%] max-w-[200px] rounded-xl border border-sky-400/20 bg-[rgba(8,15,26,0.86)] p-3 shadow-2xl backdrop-blur-md"
              style={{ animationDelay: "-3s" }}
            >
              <div className="flex items-center gap-2 text-[0.62rem] tracking-[0.16em] text-sky-300/70 uppercase">
                <ShieldCheck className="h-3 w-3" />
                Network type
              </div>
              <p className="mt-1.5 font-mono text-[0.8rem] text-white">IPv4 · Valid</p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-cyan-400 to-sky-500" />
              </div>
              <p className="mt-1.5 text-[0.62rem] text-slate-500">geolocation approximate</p>
            </div>

            <div className="absolute inset-0 -z-10 bg-glow-cyan opacity-40 blur-2xl" />
          </div>
        </div>
      </div>

      {/* capability strip */}
      <div className="shell relative mt-14">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.06] pt-6 text-[0.74rem] tracking-wide text-slate-500">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400/80" />
            Built with React, TypeScript &amp; Vite
          </span>
          <span className="hidden h-3 w-px bg-white/10 sm:block" />
          <span>Geolocation via ipwho.is</span>
          <span className="hidden h-3 w-px bg-white/10 sm:block" />
          <span>Leaflet dark maps</span>
          <span className="hidden h-3 w-px bg-white/10 sm:block" />
          <span>No API key required</span>
        </div>
      </div>
    </section>
  );
}

function GitHubGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}
