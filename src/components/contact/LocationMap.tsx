"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { contact } from "@/content/contact";
import { location } from "@/content/claims";

const NAME = "Vinds Tea";

// One marker: the permanent label and the pin together. The bottom tip of the pin sits
// exactly on the coordinates, so the label can never drift away from the location.
const pinHtml = `
<div style="width:140px;height:92px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;pointer-events:none">
  <span style="background:var(--surface);color:#f7f8f2;padding:8px 14px;border-radius:999px;font:500 11px var(--font-mono);letter-spacing:.18em;text-transform:uppercase;white-space:nowrap;box-shadow:0 8px 24px -8px rgba(0,0,0,.5)">${NAME}</span>
  <svg width="30" height="42" viewBox="0 0 30 42" style="margin-top:6px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))">
    <path d="M15 41S28 27 28 15A13 13 0 0 0 2 15c0 12 13 26 13 26Z" style="fill:var(--surface)" stroke="#f7f8f2" stroke-width="2"/>
    <circle cx="15" cy="15" r="5" fill="#f7f8f2"/>
  </svg>
</div>`;

export function LocationMap() {
  const { coords } = contact;
  const ref = useRef<HTMLDivElement>(null);
  const lat = coords?.lat;
  const lng = coords?.lng;

  useEffect(() => {
    if (lat === undefined || lng === undefined || !ref.current) return;
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    (async () => {
      const mod = await import("leaflet");
      const L = (mod as unknown as { default?: typeof mod }).default ?? mod;
      if (cancelled || !ref.current) return;

      map = L.map(ref.current, {
        center: [lat, lng],
        zoom: 17,
        scrollWheelZoom: false, // the page keeps scrolling until you click the map
        dragging: !L.Browser.mobile, // one finger scrolls the page on phones; pinch to zoom
      });
      map.on("click", () => map?.scrollWheelZoom.enable());
      map.on("mouseout", () => map?.scrollWheelZoom.disable());

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      }).addTo(map);

      L.marker([lat, lng], {
        icon: L.divIcon({ className: "", html: pinHtml, iconSize: [140, 92], iconAnchor: [70, 92] }),
        keyboard: false,
      }).addTo(map);
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [lat, lng]);

  const q = encodeURIComponent(location.address);
  const directions = coords
    ? `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`
    : `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return (
    <div className="mt-10">
      {/* isolate keeps the map's internal layers from covering the header while scrolling */}
            <div className="relative isolate z-0 aspect-video overflow-hidden rounded-2xl bg-mist">
        {coords ? (
          <div
            ref={ref}
            role="region"
            aria-label={`Interactive map showing ${NAME}, ${location.address}`}
            className="absolute inset-0"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6 text-center text-sm text-ink/70">
            {location.address}
          </div>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
        <ArrowLink href={directions} external>
          Get directions
        </ArrowLink>
        <ArrowLink href={contact.mapLink} external>
          Open in Google Maps
        </ArrowLink>
      </div>
    </div>
  );
}