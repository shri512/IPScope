import type { IpLookupResult } from "../types/ip";

const API_BASE = (import.meta.env.VITE_IP_API_BASE ?? "https://ipwho.is").replace(
  /\/$/,
  "",
);

type IpwhoConnection = {
  asn?: number | string | null;
  org?: string | null;
  isp?: string | null;
};

type IpwhoTimezone = {
  id?: string | null;
};

type IpwhoFlag = {
  emoji?: string | null;
};

type IpwhoResponse = {
  success?: boolean;
  message?: string;
  ip?: string;
  type?: string;
  continent?: string | null;
  country?: string | null;
  country_code?: string | null;
  region?: string | null;
  city?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  postal?: string | null;
  connection?: IpwhoConnection | null;
  timezone?: IpwhoTimezone | null;
  flag?: IpwhoFlag | null;
};

export async function lookupIp(ip?: string): Promise<IpLookupResult> {
  const url = ip ? `${API_BASE}/${encodeURIComponent(ip)}` : `${API_BASE}/`;
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error("Could not reach the IP lookup service. Check your connection and try again.");
  }

  if (!response.ok) {
    throw new Error(`Lookup failed with status ${response.status}. Please try again shortly.`);
  }

  const data = (await response.json()) as IpwhoResponse;

  if (data.success === false) {
    throw new Error(data.message || "This IP could not be looked up.");
  }

  if (!data.ip) {
    throw new Error("The lookup service returned an unexpected response.");
  }

  return {
    ip: data.ip,
    type: data.type ?? "Unknown",
    success: true,
    continent: data.continent ?? null,
    country: data.country ?? null,
    countryCode: data.country_code ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    postal: data.postal ?? null,
    latitude: typeof data.latitude === "number" ? data.latitude : null,
    longitude: typeof data.longitude === "number" ? data.longitude : null,
    isp: data.connection?.isp ?? null,
    organization: data.connection?.org ?? null,
    asn:
      data.connection?.asn === undefined || data.connection?.asn === null
        ? null
        : `AS${data.connection.asn}`,
    timezone: data.timezone?.id ?? null,
    connectionType: data.type ?? null,
    flagEmoji: data.flag?.emoji ?? null,
    lookedUpAt: new Date().toISOString(),
  };
}

export async function lookupVisitorIp(): Promise<IpLookupResult> {
  return lookupIp();
}
