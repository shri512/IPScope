import { AlertTriangle, Info } from "lucide-react";

type StatusBannerProps = {
  error: string | null;
  isEmpty: boolean;
};

export function StatusBanner({ error, isEmpty }: StatusBannerProps) {
  if (error) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{error}</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="flex items-start gap-3 rounded-2xl border border-sky-400/15 bg-sky-500/5 px-4 py-3 text-sm text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
        <p>
          Search any public IP or use <span className="text-cyan-200">My IP</span> to inspect
          your current public address.
        </p>
      </div>
    );
  }

  return null;
}
