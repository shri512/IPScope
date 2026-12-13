import { Clock3, Trash2 } from "lucide-react";
import type { HistoryEntry } from "../types/ip";

type HistoryPanelProps = {
  history: HistoryEntry[];
  onSelect: (ip: string) => void;
  onClear: () => void;
};

export function HistoryPanel({ history, onSelect, onClear }: HistoryPanelProps) {
  return (
    <aside className="glass rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs tracking-[0.18em] text-cyan-300/80 uppercase">Recent lookups</p>
          <h3 className="mt-1 text-lg font-medium text-white">Search history</h3>
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/20 px-2.5 py-1.5 text-xs text-rose-200 transition hover:bg-rose-500/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-sm leading-6 text-slate-400">
          Lookups you run in this browser are stored locally and appear here.
        </p>
      ) : (
        <ul className="space-y-2">
          {history.map((entry) => (
            <li key={`${entry.ip}-${entry.lookedUpAt}`}>
              <button
                type="button"
                onClick={() => onSelect(entry.ip)}
                className="w-full rounded-xl border border-white/5 bg-black/20 px-3 py-3 text-left transition hover:border-cyan-400/25 hover:bg-cyan-400/5"
              >
                <p className="font-mono text-sm text-slate-100">{entry.ip}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock3 className="h-3 w-3" />
                  {entry.city ?? "Unknown city"}
                  {entry.country ? ` · ${entry.country}` : ""}
                </p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
