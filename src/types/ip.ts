export type IpLookupResult = {
  ip: string;
  type: string;
  success: true;
  continent: string | null;
  country: string | null;
  countryCode: string | null;
  region: string | null;
  city: string | null;
  postal: string | null;
  latitude: number | null;
  longitude: number | null;
  isp: string | null;
  organization: string | null;
  asn: string | null;
  timezone: string | null;
  connectionType: string | null;
  flagEmoji: string | null;
  lookedUpAt: string;
};

export type IpLookupError = {
  success: false;
  message: string;
};

export type HistoryEntry = {
  ip: string;
  city: string | null;
  country: string | null;
  lookedUpAt: string;
};
