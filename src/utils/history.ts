import type { HistoryEntry, IpLookupResult } from "../types/ip";

const STORAGE_KEY = "ipscope.history";
const MAX_ENTRIES = 12;

export function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isHistoryEntry);
  } catch {
    return [];
  }
}

export function saveHistory(entries: HistoryEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
}

export function addHistoryEntry(
  result: IpLookupResult,
  current: HistoryEntry[],
): HistoryEntry[] {
  const next: HistoryEntry[] = [
    {
      ip: result.ip,
      city: result.city,
      country: result.country,
      lookedUpAt: result.lookedUpAt,
    },
    ...current.filter((entry) => entry.ip !== result.ip),
  ];
  const trimmed = next.slice(0, MAX_ENTRIES);
  saveHistory(trimmed);
  return trimmed;
}

export function clearHistory(): HistoryEntry[] {
  localStorage.removeItem(STORAGE_KEY);
  return [];
}

function isHistoryEntry(value: unknown): value is HistoryEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as HistoryEntry;
  return typeof entry.ip === "string" && typeof entry.lookedUpAt === "string";
}
