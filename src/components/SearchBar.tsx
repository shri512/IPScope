import { LoaderCircle, Search, UserRound } from "lucide-react";

type SearchBarProps = {
  query: string;
  isLoading: boolean;
  onQueryChange: (value: string) => void;
  onSearch: () => void;
  onMyIp: () => void;
};

export function SearchBar({
  query,
  isLoading,
  onQueryChange,
  onSearch,
  onMyIp,
}: SearchBarProps) {
  return (
    <form
      className="glass rounded-2xl p-3 sm:p-4"
      onSubmit={(event) => {
        event.preventDefault();
        void onSearch();
      }}
    >
      <label htmlFor="ip-query" className="mb-2 block text-xs tracking-[0.18em] text-slate-400 uppercase">
        Target address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="ip-query"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Enter IPv4 or IPv6, e.g. 8.8.8.8"
          autoComplete="off"
          spellCheck={false}
          className="h-12 flex-1 rounded-xl border border-sky-400/15 bg-black/35 px-4 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-400/20"
        />
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70 sm:flex-none"
          >
            {isLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            Search
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={() => void onMyIp()}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/20 disabled:cursor-not-allowed disabled:opacity-70 sm:flex-none"
          >
            <UserRound className="h-4 w-4" />
            My IP
          </button>
        </div>
      </div>
    </form>
  );
}
