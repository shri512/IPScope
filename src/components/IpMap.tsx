import { MapPin } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { useCallback, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { IpLookupResult } from "../types/ip";

const INITIAL_POSITION: [number, number] = [20, 0];
const INITIAL_ZOOM = 2;
const FLY_DURATION = 1.25;

/**
 * Subtle cyan location marker with a restrained pulsing halo.
 * Built with a divIcon so no Leaflet marker image assets are required.
 */
const markerIcon = L.divIcon({
  className: "",
  html: `<div style="position:relative;width:20px;height:20px;">
    <span style="position:absolute;inset:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:9999px;background:#22d3ee;box-shadow:0 0 0 6px rgba(34,211,238,0.2);z-index:2;"></span>
    <span style="position:absolute;inset:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:9999px;border:1px solid rgba(34,211,238,0.55);box-sizing:border-box;z-index:1;" class="ipscope-marker-pulse"></span>
  </div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function zoomForResult(result: IpLookupResult): number {
  if (result.city) return 11;
  if (result.region) return 8;
  if (result.country) return 5;
  return 4;
}

function validCoordinates(latitude: unknown, longitude: unknown): boolean {
  return (
    typeof latitude === "number" &&
    typeof longitude === "number" &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

/**
 * Flies the map to the current lookup position when it changes.
 * Kept outside the declarative layer so lookups trigger smooth transitions
 * without remounting (and leaking) the whole map instance.
 */
function MapFlyer({ position, zoom }: { position: [number, number]; zoom: number }) {
  const map = useMap();
  const previous = useRef<{ position: [number, number]; zoom: number } | null>(null);

  const fly = useCallback(() => {
    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();
    if (
      previous.current &&
      previous.current.zoom === zoom &&
      previous.current.position[0] === position[0] &&
      previous.current.position[1] === position[1] &&
      Math.abs(currentCenter.lat - position[0]) < 0.0001 &&
      Math.abs(currentCenter.lng - position[1]) < 0.0001 &&
      currentZoom === zoom
    ) {
      return;
    }
    map.flyTo(position, zoom, {
      duration: prefersReducedMotion() ? 0 : FLY_DURATION,
      easeLinearity: 0.25,
    });
    previous.current = { position, zoom };
  }, [map, position, zoom]);

  useEffect(() => {
    fly();
  }, [fly]);

  return null;
}

type IpMapProps = {
  result: IpLookupResult | null;
  isLoading: boolean;
};

export function IpMap({ result, isLoading }: IpMapProps) {
  let position: [number, number] | null = null;
  if (
    result &&
    typeof result.latitude === "number" &&
    typeof result.longitude === "number" &&
    validCoordinates(result.latitude, result.longitude)
  ) {
    position = [result.latitude, result.longitude];
  }
  const zoom = position ? zoomForResult(result!) : INITIAL_ZOOM;
  const hasValidResult = position !== null && !isLoading;

  const latitude = position?.[0];
  const longitude = position?.[1];

  return (
    <section className="glass overflow-hidden rounded-2xl">
      <div className="h-[340px] md:h-[520px] w-full relative">
        <MapContainer
          center={position ?? INITIAL_POSITION}
          zoom={zoom}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            subdomains="abcd"
            maxZoom={19}
          />
          {hasValidResult && <MapFlyer position={position!} zoom={zoom} />}
          {hasValidResult && (
            <Marker position={position!} icon={markerIcon}>
              <Popup className="ipscope-popup">
                <div className="text-xs leading-5">
                  <p className="font-medium text-white">{result!.ip}</p>
                  <p className="mt-1 text-slate-300">
                    {result!.city ?? "Unknown city"},
                    {result!.country ?? "Unknown country"}
                  </p>
                  <p className="mt-1 text-slate-400">
                    {latitude!.toFixed(4)}, {longitude!.toFixed(4)} — approximate
                  </p>
                </div>
              </Popup>
            </Marker>
          )}
        </MapContainer>

        {/* Loading overlay: hides stale coordinates while a new lookup is in flight. */}
        {isLoading && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center" style={{ backgroundColor: "rgba(4, 7, 13, 0.55)" }}>
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-300/20 border-t-cyan-300" />
            <p className="mt-3 text-xs text-slate-400">Updating location…</p>
          </div>
        )}

        {/* Graceful empty state when the API returns no usable coordinates. */}
        {!position && !isLoading && result !== null && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-sm text-slate-400">
            No coordinates were returned for this address, so the map cannot be shown.
          </div>
        )}

        {/* Compact location card overlaid on the map. */}
        {hasValidResult && (
          <div className="absolute z-20 top-6 left-6 sm:left-8 sm:max-w-[320px]">
            <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 backdrop-blur-md shadow-lg">
              <p className="flex items-center gap-2 text-xs tracking-[0.18em] text-cyan-300/80 uppercase">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                Approximate location
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">
                {result!.city ?? "Unknown city"}
                {result!.region ? `, ${result!.region}` : ""}
                {result!.country ? `, ${result!.country}` : ""}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                {latitude!.toFixed(4)}, {longitude!.toFixed(4)}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}