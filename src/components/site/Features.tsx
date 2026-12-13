import {
  Building2,
  Globe2,
  Map,
  Network,
  ScanLine,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "./Reveal";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
};

const FEATURES: Feature[] = [
  {
    icon: Globe2,
    title: "IPv4 & IPv6 lookup",
    description:
      "Query public IPv4 and IPv6 addresses with client-side validation, plus a one-click resolve for your own public IP.",
    tag: "lookup",
  },
  {
    icon: Map,
    title: "IP geolocation",
    description:
      "Country, region, city, and postal code returned with approximate latitude and longitude for each address.",
    tag: "geo",
  },
  {
    icon: Building2,
    title: "ISP & organization",
    description:
      "See which internet provider owns the address and the organization registered against its network block.",
    tag: "network",
  },
  {
    icon: Network,
    title: "ASN information",
    description:
      "Resolve the autonomous system number behind an address to understand the routing network it belongs to.",
    tag: "routing",
  },
  {
    icon: Map,
    title: "Interactive map",
    description:
      "Approximate location plotted on a dark Leaflet map with a glowing marker — no map API key required.",
    tag: "map",
  },
  {
    icon: ShieldCheck,
    title: "Classification & validation",
    description:
      "Input is validated as IPv4 or IPv6 before any request, and each result reports the detected address type.",
    tag: "validation",
  },
];

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Capabilities</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
            Everything you need to read an address
          </h2>
          <p className="mt-4 text-[0.95rem] leading-7 text-slate-400">
            Every capability below is implemented in the live tracker above — no roadmap
            promises, just the working tool.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal
                key={feature.title}
                delay={index * 60}
                className="group panel card-hover relative overflow-hidden p-6"
              >
                <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-400/[0.05] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300 transition group-hover:border-cyan-400/45 group-hover:text-cyan-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[0.62rem] tracking-[0.18em] text-slate-600 uppercase">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.05rem] font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-[0.86rem] leading-6 text-slate-400">
                  {feature.description}
                </p>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-6">
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <ScanLine className="h-5 w-5 shrink-0 text-cyan-300/80" />
              <p className="text-sm text-slate-300">
                Results are cached locally so you can re-open recent lookups instantly.
              </p>
            </div>
            <a
              href="#tracker"
              className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
            >
              Try it above →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
