import {
  Boxes,
  Clock,
  Database,
  FileCode2,
  Layers,
  Map,
  Palette,
  Route,
  Sparkles,
  Type,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";

type Tech = {
  name: string;
  role: string;
  icon: LucideIcon;
  note: string;
  glow: string;
};

// Only technologies actually present in package.json / the source tree.
const STACK: Tech[] = [
  {
    name: "React 19",
    role: "UI library",
    icon: Boxes,
    note: "Component model for the dashboard",
    glow: "text-sky-300",
  },
  {
    name: "TypeScript 5.9",
    role: "Language",
    icon: FileCode2,
    note: "Strict types across the data model",
    glow: "text-blue-300",
  },
  {
    name: "Vite 7",
    role: "Build tool",
    icon: Wind,
    note: "Dev server & production bundling",
    glow: "text-violet-300",
  },
  {
    name: "Tailwind CSS 4",
    role: "Styling",
    icon: Palette,
    note: "Utility-first design system",
    glow: "text-cyan-300",
  },
  {
    name: "Leaflet & React-Leaflet",
    role: "Mapping",
    icon: Map,
    note: "Interactive dark map tiles",
    glow: "text-emerald-300",
  },
  {
    name: "ipwho.is",
    role: "Geolocation API",
    icon: Database,
    note: "No-key IP intelligence endpoint",
    glow: "text-amber-300",
  },
  {
    name: "Lucide React",
    role: "Iconography",
    icon: Sparkles,
    note: "Consistent icon set",
    glow: "text-pink-300",
  },
  {
    name: "localStorage",
    role: "Persistence",
    icon: Clock,
    note: "Recent lookups in the browser",
    glow: "text-teal-300",
  },
];

export function TechStack() {
  return (
    <section id="stack" className="relative scroll-mt-20 py-20 sm:py-24">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Technology Stack</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem]">
            A small, deliberate toolchain
          </h2>
          <p className="mt-4 text-[0.95rem] leading-7 text-slate-400">
            No heavy frameworks or backend services — just the libraries this project
            actually ships with, each doing one job well.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STACK.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <Reveal
                key={tech.name}
                delay={index * 50}
                className="group panel card-hover relative flex h-full flex-col p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    <Icon className={`h-5 w-5 ${tech.glow}`} />
                  </div>
                  <span className="font-mono text-[0.58rem] tracking-[0.16em] text-slate-600 uppercase">
                    {tech.role}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[0.98rem] font-semibold text-white">
                  {tech.name}
                </h3>
                <p className="mt-1.5 text-[0.78rem] leading-5 text-slate-500">{tech.note}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120} className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: Layers, title: "Modular", text: "API, hooks, components & utils separated" },
              { icon: Route, title: "Client-side", text: "No server — deploys as static files" },
              { icon: Type, title: "Typed", text: "Strict TypeScript with zero mock data" },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300/80" />
                <div>
                  <p className="text-sm font-medium text-slate-200">{title}</p>
                  <p className="mt-0.5 text-xs leading-5 text-slate-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
