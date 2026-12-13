import {
  Building2,
  Clock,
  Copy,
  Globe2,
  Hash,
  MapPin,
  Network,
  Radio,
  Server,
} from "lucide-react";
import { useState } from "react";
import type { IpLookupResult } from "../types/ip";
import { copyText, formatLookupSummary } from "../utils/copy";

type ResultCardsProps = {
  result: IpLookupResult;
};

const fields: Array<{
  key: keyof IpLookupResult;
  label: string;
  icon: typeof Globe2;
}> = [
  { key: "country", label: "Country", icon: Globe2 },
  { key: "city", label: "City", icon: MapPin },
  { key: "region", label: "Region", icon: MapPin },
  { key: "postal", label: "Postal code", icon: Hash },
  { key: "isp", label: "ISP", icon: Radio },
  { key: "organization", label: "Organization", icon: Building2 },
  { key: "asn", label: "ASN", icon: Network },
  { key: "timezone", label: "Timezone", icon: Clock },
  { key: "connectionType", label: "IP type", icon: Server },
];

export function ResultCards({ result }: ResultCardsProps) {
  const [copied, setCopied] = useState<"ip" | "all" | null>(null);

  async function handleCopy(kind: "ip" | "all") {
    const value = kind === "ip" ? result.ip : formatLookupSummary(result);
    const ok = await copyText(value);
    if (!ok) return;
    setCopied(kind);
    window.setTimeout(() => setCopied(null), 1600);
  }

  return (
    <section className="glass rounded-2xl p-5">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs tracking-[0.18em] text-cyan-300/80 uppercase">Lookup result</p>
          <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-white">
            <span>{result.flagEmoji}</span>
            <span>{result.ip}</span>
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            {result.city ?? "Unknown city"}
            {result.country ? ` · ${result.country}` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void handleCopy("ip")}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 px-3 py-2 text-xs text-cyan-100 transition hover:bg-cyan-400/10"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied === "ip" ? "Copied IP" : "Copy IP"}
          </button>
          <button
            type="button"
            onClick={() => void handleCopy("all")}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 px-3 py-2 text-xs text-cyan-100 transition hover:bg-cyan-400/10"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied === "all" ? "Copied info" : "Copy info"}
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {fields.map(({ key, label, icon: Icon }) => (
          <article
            key={label}
            className="rounded-xl border border-white/5 bg-black/25 p-4 transition hover:border-cyan-400/20"
          >
            <div className="mb-2 flex items-center gap-2 text-xs tracking-wide text-slate-400 uppercase">
              <Icon className="h-3.5 w-3.5 text-cyan-300" />
              {label}
            </div>
            <p className="truncate text-sm font-medium text-slate-100">
              {formatValue(result[key])}
            </p>
          </article>
        ))}
        <article className="rounded-xl border border-white/5 bg-black/25 p-4 sm:col-span-2 xl:col-span-3">
          <div className="mb-2 flex items-center gap-2 text-xs tracking-wide text-slate-400 uppercase">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            Latitude / Longitude
          </div>
          <p className="text-sm font-medium text-slate-100">
            {result.latitude ?? "—"}, {result.longitude ?? "—"}
          </p>
        </article>
      </div>
    </section>
  );
}

function formatValue(value: IpLookupResult[keyof IpLookupResult]): string {
  if (value === null || value === undefined || value === "") return "Unavailable";
  return String(value);
}
