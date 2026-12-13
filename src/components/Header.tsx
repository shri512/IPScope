import { Radar } from "lucide-react";

export function Header() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10">
          <Radar className="h-5 w-5 text-cyan-300" />
        </div>
        <div>
          <p className="text-xs tracking-[0.28em] text-cyan-300/80 uppercase">Network intel</p>
          <h1 className="text-2xl font-semibold tracking-tight text-white">IPScope</h1>
        </div>
      </div>
      <p className="max-w-md text-sm leading-6 text-slate-400">
        Look up IPv4 and IPv6 addresses to inspect geolocation, ISP, ASN, and network details.
      </p>
    </header>
  );
}
