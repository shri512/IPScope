import {
  ArrowUpRight,
  Check,
  CircleDot,
  Globe2,
  Image as ImageIcon,
  Layers,
  MapPin,
  Milestone,
  Search,
} from "lucide-react";
import { Reveal } from "./Reveal";

type Shot = {
  src: string;
  title: string;
  caption: string;
};

const SCREENS: Shot[] = [
  {
    src: `${import.meta.env.BASE_URL}screenshots/dashboard.png`,
    title: "Lookup dashboard",
    caption:
      "Search, result cards, and recent-lookup history in one view — populated by a live 8.8.8.8 request.",
  },
  {
    src: `${import.meta.env.BASE_URL}screenshots/result.png`,
    title: "Interactive map",
    caption:
      "Approximate coordinates plotted on a dark Leaflet map with a glowing marker, no map API key.",
  },
];

const STEPS = [
  {
    icon: Search,
    title: "Enter an address",
    text: "Type an IPv4 or IPv6 address — it's validated in the browser first.",
  },
  {
    icon: Globe2,
    title: "Resolve over HTTPS",
    text: "The client calls ipwho.is directly and receives a JSON intelligence payload.",
  },
  {
    icon: MapPin,
    title: "Read & locate",
    text: "Fields are normalized into typed cards and plotted on a dark interactive map.",
  },
  {
    icon: Layers,
    title: "Recall instantly",
    text: "Each lookup is saved to localStorage so recent addresses are one click away.",
  },
];

const ROADMAP = [
  {
    status: "done" as const,
    title: "IPv4 / IPv6 lookup & validation",
    text: "Typed client with strict input checks and error states.",
  },
  {
    status: "done" as const,
    title: "Geolocation + interactive map",
    text: "Leaflet dark tiles with a pulsing marker, no map API key.",
  },
  {
    status: "next" as const,
    title: "Per-address export (JSON / CSV)",
    text: "Download a structured report for the current lookup.",
  },
  {
    status: "next" as const,
    title: "Bulk lookup queue",
    text: "Resolve several addresses at once with rate-limited batching.",
  },
  {
    status: "later" as const,
    title: "Shareable result permalinks",
    text: "Deep-link to a stored lookup without re-running the API.",
  },
];

export function Showcase() {
  return (
    <section
      id="showcase"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/[0.05] bg-[#050a12] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute right-1/4 -bottom-24 h-80 w-80 bg-glow-cyan opacity-30 blur-3xl" />
      </div>

      <div className="shell relative">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Project Showcase</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
              The dashboard, up close
            </h2>
            <p className="mt-4 text-[0.95rem] leading-7 text-slate-400">
              Real captures of the running IPScope tracker — not mockups. Every panel below
              is rendered by the same components that power the live tool.
            </p>
          </div>
          <a
            href="https://github.com/shri512/IPScope"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost self-start lg:self-auto"
          >
            <GitHubGlyph className="h-4 w-4" />
            shri512/IPScope
            <ArrowUpRight className="h-4 w-4 opacity-60" />
          </a>
        </Reveal>

        {/* screenshots */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {SCREENS.map((shot, index) => (
            <Reveal key={shot.src} delay={index * 90} className="group">
              <figure className="panel overflow-hidden p-2">
                <div className="flex items-center justify-between px-2.5 py-2">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400/60" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
                    </span>
                    <span className="font-mono text-[0.68rem] text-slate-500">{shot.title}</span>
                  </div>
                  <ImageIcon className="h-3.5 w-3.5 text-slate-600" />
                </div>
                <div className="overflow-hidden rounded-lg border border-white/[0.06] bg-[#070c15]">
                  <div className="relative aspect-[16/10] w-full">
                    {/* fallback layer sits underneath; if the image fails it is hidden */}
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.12),transparent_60%)]">
                      <div className="text-center">
                        <CircleDot className="mx-auto h-8 w-8 text-cyan-400/60" />
                        <p className="mt-3 font-mono text-xs text-slate-500">{shot.src}</p>
                      </div>
                    </div>
                    <img
                      src={shot.src}
                      alt={`IPScope ${shot.title}`}
                      loading="lazy"
                      decoding="async"
                      className="relative h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.01]"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                </div>
                <figcaption className="px-2.5 py-3 text-[0.8rem] leading-5 text-slate-400">
                  {shot.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* how it works + roadmap */}
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="panel p-6">
            <div className="flex items-center gap-2">
              <Milestone className="h-4 w-4 text-cyan-300/80" />
              <h3 className="font-display text-lg font-semibold text-white">How it works</h3>
            </div>
            <ol className="mt-5 space-y-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                return (
                  <li key={step.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-400/10 text-cyan-200">
                        <Icon className="h-4 w-4" />
                      </span>
                      {index < STEPS.length - 1 && (
                        <span className="mt-1 w-px flex-1 bg-gradient-to-b from-cyan-400/25 to-transparent" />
                      )}
                    </div>
                    <div className="pb-1">
                      <p className="text-[0.9rem] font-medium text-slate-100">{step.title}</p>
                      <p className="mt-0.5 text-[0.8rem] leading-6 text-slate-500">{step.text}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          <Reveal delay={90} className="panel p-6">
            <div className="flex items-center gap-2">
              <CircleDot className="h-4 w-4 text-cyan-300/80" />
              <h3 className="font-display text-lg font-semibold text-white">Roadmap</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {ROADMAP.map((item) => (
                <li
                  key={item.title}
                  className="relative rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[0.85rem] font-medium text-slate-100">
                      {item.title}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="mt-1 text-[0.76rem] leading-5 text-slate-500">{item.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* repo CTA */}
        <Reveal delay={120} className="mt-8">
          <div className="panel panel-glow flex flex-col items-start gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                Open source, built in the open
              </h3>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-6 text-slate-400">
                Browse the source, follow the roadmap, or fork it to run your own private IP
                intelligence dashboard.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="https://github.com/shri512/IPScope"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <GitHubGlyph className="h-4 w-4" />
                Star on GitHub
              </a>
              <a href="#tracker" className="btn btn-ghost">
                <Search className="h-4 w-4" />
                Run a lookup
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatusBadge({ status }: { status: "done" | "next" | "later" }) {
  if (status === "done") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[0.62rem] font-medium text-emerald-300">
        <Check className="h-2.5 w-2.5" />
        Shipped
      </span>
    );
  }
  if (status === "next") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 text-[0.62rem] font-medium text-cyan-300">
        Next
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[0.62rem] font-medium text-slate-400">
      Later
    </span>
  );
}

function GitHubGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}
