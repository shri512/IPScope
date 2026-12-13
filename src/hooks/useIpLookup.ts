import { useCallback, useState } from "react";
import { lookupIp, lookupVisitorIp } from "../api/ipLookup";
import type { HistoryEntry, IpLookupResult } from "../types/ip";
import { addHistoryEntry, clearHistory, loadHistory } from "../utils/history";
import { getIpValidationError, normalizeIp } from "../utils/validateIp";

export function useIpLookup() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<IpLookupResult | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>(() => loadHistory());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runLookup = useCallback(async (ip?: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = ip ? await lookupIp(ip) : await lookupVisitorIp();
      setResult(data);
      setQuery(data.ip);
      setHistory((current) => addHistoryEntry(data, current));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Lookup failed.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const search = useCallback(async () => {
    const ip = normalizeIp(query);
    const validationError = getIpValidationError(ip);
    if (validationError) {
      setError(validationError);
      return;
    }
    await runLookup(ip);
  }, [query, runLookup]);

  const lookupMine = useCallback(async () => {
    setQuery("");
    await runLookup();
  }, [runLookup]);

  const replay = useCallback(
    async (ip: string) => {
      setQuery(ip);
      await runLookup(ip);
    },
    [runLookup],
  );

  const resetHistory = useCallback(() => {
    setHistory(clearHistory());
  }, []);

  return {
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
  };
}
