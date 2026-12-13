import {
  ArrowDown,
  Braces,
  Cloud,
  Layers,
  MapPin,
  Radar,
  Server,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "./Reveal";

type Node = {
  step: string;
  title: string;
  detail: string;
  icon: typeof Radar;
  accent: string;
};

const PIPELINE: Node[] = [
  {
    step: "01",
    title: "Input & validation",
    detail:
      "The query is trimmed and checked against IPv4 / IPv6 patterns in src/utils/validateIp.ts before any network call.",
    icon: ShieldCheck,
    accent: "from-cyan-400/25",
  },
  {
    step: "02",
    title: "Lookup client",
    detail:
      "src/api/ipLookup.ts issues an HTTPS fetch to the ipwho.is endpoint, using the address path or the visitor root.",
    icon: Server,
    accent: "from-sky-400/25",
  },
  {
    step: "03",
    title: "Geolocation provider",
    detail:
      "ipwho.is resolves geolocation, ISP, organization, ASN and coordinates, returning a single JSON payload.",
    icon: Cloud,
    accent: "from-indigo-400/25",
  },
  {
    step: "04",
    title: "Normalize",
    detail:
      "The response is mapped into a typed IpLookupResult — flat, nullable fields ready for the UI.",
    icon: Braces,
    accent: "from-blue-400/25",
  },
  {
    step: "05",
    title: "Hook state",
    detail:
      "useIpLookup.ts holds result, loading and error state, and persists each lookup to localStorage history.",
    icon: Layers,
    accent: "from-cyan-400/25",
  },
  {
    step: "06",
    title: "Render",
    detail:
      "React renders result cards and a Leaflet map keyed by the address, with copy and replay actions.",
    icon: MapPin,
    accent: "from-emerald-400/25",
  },
];

const DATA_FLOW = [
  "Browser client",
  "https://ipwho.is/{ip}",
  "ipwho.is API",
  "JSON → IpLookupResult",
];

export function Architecture() {
  return (
    <section
      id="architecture"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.05] bg-[#050a12] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute top-1/2 left-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 bg-glow-blue opacity-25 blur-3xl" />
      </div>

      <div className="shell relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Architecture</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
            How a lookup flows, end to end
          </h2>
          <p className="mt-4 text-[0.95rem] leading-7 text-slate-400">
            A thin client architecture: a typed API boundary, a single state hook, and
            presentational components. No backend to operate — the browser talks to the
            geolocation API directly.
          </p>
        </Reveal>

        {/* flow ribbon */}
        <Reveal delay={80} className="mt-10">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {DATA_FLOW.map((item, index) => (
              <div key={item} className="flex items-center gap-2 sm:gap-3">
                <span className="rounded-lg border border-cyan-400/20 bg-black/40 px-3 py-2 font-mono text-[0.68rem] text-cyan-100/90">
                  {item}
                </span>
                {index < DATA_FLOW.length - 1 && (
                  <span className="text-cyan-400/50">→</span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* pipeline grid */}
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {PIPELINE.map((node, index) => {
            const Icon = node.icon;
            return (
              <Reveal
                key={node.step}
                delay={index * 70}
                className="panel group relative overflow-hidden p-5"
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${node.accent} to-transparent opacity-40`}
                />
                <div className="relative flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-black/40 text-cyan-200">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-mono text-[1.6rem] leading-none font-semibold text-white/[0.08]">
                    {node.step}
                  </span>
                </div>
                <h3 className="relative mt-4 text-[0.98rem] font-semibold text-white">
                  {node.title}
                </h3>
                <p className="relative mt-2 text-[0.82rem] leading-6 text-slate-400">
                  {node.detail}
                </p>
                {index < PIPELINE.length - 1 && (
                  <ArrowDown className="relative mx-auto mt-4 h-4 w-4 text-cyan-400/25 lg:hidden" />
                )}
              </Reveal>
            );
          })}
        </div>

        {/* component diagram */}
        <Reveal delay={120} className="mt-6">
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.06] bg-black/25 px-4 py-3">
              <Radar className="h-3.5 w-3.5 text-cyan-300/80" />
              <span className="font-mono text-[0.7rem] text-slate-500">
                src/ — module map
              </span>
            </div>
            <div className="grid gap-px bg-white/[0.05] sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  layer: "api/",
                  file: "ipLookup.ts",
                  role: "HTTP client + response mapping",
                },
                {
                  layer: "hooks/",
                  file: "useIpLookup.ts",
                  role: "Lookup, loading & history state",
                },
                {
                  layer: "components/",
                  file: "Search, Cards, Map, History",
                  role: "Presentational UI pieces",
                },
                {
                  layer: "utils/",
                  file: "validate, history, copy",
                  role: "Validation, storage & clipboard",
                },
              ].map((item) => (
                <div key={item.layer} className="bg-[#080f1a] p-4">
                  <p className="font-mono text-[0.7rem] tracking-wide text-cyan-300/80">
                    {item.layer}
                  </p>
                  <p className="mt-1.5 font-mono text-[0.76rem] text-slate-200">{item.file}</p>
                  <p className="mt-1 text-[0.72rem] leading-5 text-slate-500">{item.role}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={160} className="mt-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.72rem] text-slate-500">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Request path
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Response rendering
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
              Browser-only, no server
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
