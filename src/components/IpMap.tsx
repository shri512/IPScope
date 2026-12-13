import { MapPin } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { IpLookupResult } from "../types/ip";

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="position:relative;width:16px;height:16px;">
    <span style="position:absolute;inset:0;border-radius:9999px;background:#22d3ee;box-shadow:0 0 12px #22d3ee;"></span>
    <span style="position:absolute;inset:-8px;border:1px solid #22d3ee;border-radius:9999px;animation:pulse-ring 1.8s ease-out infinite;"></span>
  </div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

type IpMapProps = {
  result: IpLookupResult;
};

export function IpMap({ result }: IpMapProps) {
  const latitude = result.latitude;
  const longitude = result.longitude;

  if (typeof latitude !== "number" || typeof longitude !== "number") {
    return (
      <section className="glass flex min-h-[340px] items-center justify-center rounded-2xl p-6 text-sm text-slate-400">
        No coordinates were returned for this address, so the map cannot be shown.
      </section>
    );
  }

  const position: [number, number] = [latitude, longitude];

  return (
    <section className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <p className="text-xs tracking-[0.18em] text-cyan-300/80 uppercase">Approximate location</p>
          <h3 className="mt-1 flex items-center gap-2 text-lg font-medium text-white">
            <MapPin className="h-4 w-4 text-cyan-300" />
            {latitude.toFixed(4)}, {longitude.toFixed(4)}
          </h3>
        </div>
      </div>
      <div className="h-[340px] w-full">
        <MapContainer
          key={`${result.ip}-${result.latitude}-${result.longitude}`}
          center={position}
          zoom={8}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
          />
          <Marker position={position} icon={markerIcon}>
            <Popup>
              {result.ip}
              <br />
              {result.city ?? "Unknown city"}, {result.country ?? "Unknown country"}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </section>
  );
}
