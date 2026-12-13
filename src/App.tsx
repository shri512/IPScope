import { Disclaimer } from "./components/Disclaimer";
import { Header } from "./components/Header";
import { HistoryPanel } from "./components/HistoryPanel";
import { IpMap } from "./components/IpMap";
import { NetworkBackdrop } from "./components/NetworkBackdrop";
import { ResultCards } from "./components/ResultCards";
import { SearchBar } from "./components/SearchBar";
import { StatusBanner } from "./components/StatusBanner";
import { useIpLookup } from "./hooks/useIpLookup";

export default function App() {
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
    <div className="relative min-h-screen overflow-hidden">
      <NetworkBackdrop />
      <main className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Header />
        <SearchBar
          query={query}
          isLoading={isLoading}
          onQueryChange={setQuery}
          onSearch={search}
          onMyIp={lookupMine}
        />
        <StatusBanner error={error} isEmpty={!result && !isLoading && !error} />

        {isLoading && (
          <div className="glass grid place-items-center rounded-2xl py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-300" />
            <p className="mt-4 text-sm text-slate-400">Resolving network intelligence…</p>
          </div>
        )}

        {!isLoading && result && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="flex flex-col gap-6">
              <ResultCards result={result} />
              <IpMap result={result} />
            </div>
            <HistoryPanel history={history} onSelect={(ip) => void replay(ip)} onClear={resetHistory} />
          </div>
        )}

        {!isLoading && !result && history.length > 0 && (
          <HistoryPanel history={history} onSelect={(ip) => void replay(ip)} onClear={resetHistory} />
        )}

        <Disclaimer />
      </main>
    </div>
  );
}
