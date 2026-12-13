import { ArrowUp } from "lucide-react";
import { Wordmark } from "./LogoMark";

const COLUMNS = [
  {
    title: "Project",
    links: [
      { label: "Live Tracker", href: "#tracker" },
      { label: "Features", href: "#features" },
      { label: "Architecture", href: "#architecture" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Technology Stack", href: "#stack" },
      { label: "Showcase", href: "#showcase" },
      { label: "Roadmap", href: "#showcase" },
    ],
  },
  {
    title: "Source",
    links: [
      { label: "GitHub Repository", href: "https://github.com/shri512/IPScope", external: true },
      { label: "Issue Tracker", href: "https://github.com/shri512/IPScope/issues", external: true },
      { label: "MIT-style README", href: "https://github.com/shri512/IPScope#readme", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#04070d]">
      <div className="shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-4 text-[0.84rem] leading-6 text-slate-500">
              An open-source IP intelligence tool for exploring IPv4 and IPv6 addresses —
              geolocation, ISP, organization, ASN, and an interactive map.
            </p>
            <p className="mt-4 font-mono text-[0.68rem] tracking-wide text-slate-600">
              Explore the Network. Understand the Address.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="text-[0.72rem] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                {column.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...("external" in link && link.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="text-[0.84rem] text-slate-500 transition hover:text-cyan-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-slate-600">
            © {new Date().getFullYear()} IPScope · Built with React, TypeScript &amp; Vite.
            Geolocation is approximate.
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[0.75rem] text-slate-500 transition hover:text-cyan-300"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
