import { ShieldAlert } from "lucide-react";

export function Disclaimer() {
  return (
    <p className="flex items-start gap-2 text-xs leading-5 text-slate-500">
      <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400/70" />
      IP geolocation is approximate. It can identify a city, region, or ISP network, not an
      exact home or street address.
    </p>
  );
}
