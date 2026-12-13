import { ArrowRight, Crosshair, Database, Fingerprint, History, MapPin } from "lucide-react";
import { useIpLookup } from "../../hooks/useIpLookup";
import { Disclaimer } from "../Disclaimer";
import { HistoryPanel } from "../HistoryPanel";
import { IpMap } from "../IpMap";
import { ResultCards } from "../ResultCards";
import { SearchBar } from "../SearchBar";
import { StatusBanner } from "../StatusBanner";
import { Reveal } from "./Reveal";

const SAMPLE_IPS = [
  { label: "Google DNS", ip: "8.8.8.8" },
  { label: "Cloudflare", ip: "1.1.1.1" },
  { label: "Quad9", ip: "9.9.9.9" },
  { label: "IPv6 sample", ip: "2606:4700:4700::1111" },
];

/**
 * The live tracker. This is the app's original lookup experience wrapped in the
 * marketing shell — same hook, same API client, same map, same history storage.
 */
export function TrackerSection() {
  const {
    query,
    setQuery,
    result,
    history,
    isLoading,
    error,
    search,
    lookupMine,
    replay,
    resetHistory,
  } = useIpLookup();

  return (
    <section id="tracker" className="relative scroll-mt-20 border-t border-white/[0.05] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -top-20 left-1/4 h-72 w-72 bg-glow-cyan opacity-40 blur-2xl" />
        <div className="absolute right-0 bottom-10 h-72 w-72 bg-glow-blue opacity-30 blur-2xl" />
      </div>

      <div className="shell relative">
        <Reveal className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Live IP Tracker</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
              Resolve any address <span className="text-gradient">in real time.</span>
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-400">
              Search a public IPv4 or IPv6 address, or resolve your own connection. Every
              result comes straight from the live geolocation API — nothing here is mocked.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="chip">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live API
            </span>
            <span className="chip">
              <Database className="h-3 w-3" />
              ipwho.is
            </span>
            <span className="chip">
              <MapPin className="h-3 w-3" />
              Leaflet
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="panel panel-glow overflow-hidden">
            {/* terminal-ish toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] bg-black/25 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </span>
                <span className="ml-1 font-mono text-[0.72rem] text-slate-500">
                  ipscope — resolver
                </span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[0.66rem] tracking-wide text-slate-500">
                <Fingerprint className="h-3 w-3 text-cyan-400/70" />
                ipwho.is · https · no key
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <SearchBar
                query={query}
                isLoading={isLoading}
                onQueryChange={setQuery}
                onSearch={search}
                onMyIp={lookupMine}
              />

              {/* quick samples */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[0.68rem] tracking-wide text-slate-500 uppercase">
                  Try
                </span>
                {SAMPLE_IPS.map((sample) => (
                  <button
                    key={sample.ip}
                    type="button"
                    disabled={isLoading}
                    onClick={() => void replay(sample.ip)}
                    className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[0.68rem] text-slate-400 transition hover:border-cyan-400/35 hover:text-cyan-200 disabled:opacity-50"
                  >
                    {sample.ip}
                    <ArrowRight className="h-2.5 w-2.5 opacity-0 transition group-hover:opacity-100" />
                  </button>
                ))}
              </div>

              <div className="mt-5">
                <StatusBanner error={error} isEmpty={!result && !isLoading && !error} />
              </div>

              {isLoading && (
                <div className="mt-5 grid place-items-center rounded-2xl border border-white/[0.06] bg-black/20 py-16">
                  <div className="relative">
                    <div className="h-11 w-11 animate-spin rounded-full border-2 border-cyan-300/15 border-t-cyan-300" />
                    <Crosshair className="absolute inset-0 m-auto h-4 w-4 text-cyan-300/80" />
                  </div>
                  <p className="mt-4 font-mono text-xs text-slate-400">
                    Resolving network intelligence…
                  </p>
                </div>
              )}

              {!isLoading && result && (
                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_286px]">
                  <div className="flex min-w-0 flex-col gap-5">
                    <ResultCards result={result} />
                    <IpMap result={result} />
                  </div>
                  <HistoryPanel
                    history={history}
                    onSelect={(ip) => void replay(ip)}
                    onClear={resetHistory}
                  />
                </div>
              )}

              {!isLoading && !result && history.length > 0 && (
                <div className="mt-5">
                  <HistoryPanel
                    history={history}
                    onSelect={(ip) => void replay(ip)}
                    onClear={resetHistory}
                  />
                </div>
              )}

              {!isLoading && !result && history.length === 0 && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Crosshair, title: "Lookup", text: "Resolve an IPv4 or IPv6 address." },
                    { icon: MapPin, title: "Locate", text: "Plot approximate coordinates on a map." },
                    { icon: History, title: "Recall", text: "Recent lookups are saved locally." },
                  ].map(({ icon: Icon, title, text }) => (
                    <div
                      key={title}
                      className="rounded-xl border border-white/[0.06] bg-black/15 p-4"
                    >
                      <Icon className="h-4 w-4 text-cyan-300/80" />
                      <p className="mt-2 text-sm font-medium text-slate-200">{title}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{text}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-5 border-t border-white/[0.05] pt-4">
                <Disclaimer />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
