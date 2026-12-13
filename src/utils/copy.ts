export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export function formatLookupSummary(result: {
  ip: string;
  city: string | null;
  region: string | null;
  country: string | null;
  postal: string | null;
  isp: string | null;
  organization: string | null;
  asn: string | null;
  timezone: string | null;
  latitude: number | null;
  longitude: number | null;
}): string {
  return [
    `IP: ${result.ip}`,
    `City: ${result.city ?? "—"}`,
    `Region: ${result.region ?? "—"}`,
    `Country: ${result.country ?? "—"}`,
    `Postal: ${result.postal ?? "—"}`,
    `ISP: ${result.isp ?? "—"}`,
    `Organization: ${result.organization ?? "—"}`,
    `ASN: ${result.asn ?? "—"}`,
    `Timezone: ${result.timezone ?? "—"}`,
    `Coordinates: ${result.latitude ?? "—"}, ${result.longitude ?? "—"}`,
  ].join("\n");
}
