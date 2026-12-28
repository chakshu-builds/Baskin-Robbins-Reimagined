"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Plus, Minus } from "lucide-react";
import { type Outlet, type Point } from "@/data/locator";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type OutletWithDistance = Outlet & { distanceKm: number | null };

interface LocatorMapProps {
  stores: OutletWithDistance[];
  selectedId: string | null;
  userOrigin: Point | null;
  onSelectStore: (id: string) => void;
}

function buildPinHtml(store: OutletWithDistance, isSelected: boolean, reduced: boolean) {
  const w = isSelected ? 52 : 44;
  const h = isSelected ? 67 : 57;
  const fill = isSelected ? "#071638" : "#FF087A";
  const halo = isSelected
    ? `<span class="${
        reduced ? "" : "animate-ping "
      }absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 h-10 w-10 rounded-full bg-[#FF087A]/30 pointer-events-none"></span>
       <span class="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 h-14 w-14 rounded-full bg-[#FF087A]/18 pointer-events-none"></span>`
    : "";
  const label = isSelected
    ? `<span class="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 font-sans text-xs font-bold text-[#071638] shadow-[0_6px_16px_rgba(7,22,56,0.18)] border border-[#071638]/10">${store.name}</span>`
    : "";

  return `
    <div class="relative flex flex-col items-center" style="width:${w}px;height:${h}px;">
      ${label}
      ${halo}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 62" width="${w}" height="${h}" class="relative z-10 drop-shadow-[0_6px_12px_rgba(7,22,56,0.28)]">
        <path d="M24 60C19 52 2 35 2 24a22 22 0 1 1 44 0c0 11-17 28-22 36Z" fill="${fill}" stroke="white" stroke-width="2"/>
        <g stroke="white" stroke-width="2" fill="none" stroke-linejoin="round">
          <path d="M17 21a7 7 0 1 1 14 0q5 5-1 5H18q-6 0-1-5ZM18 26l6 13 6-13M20 19q1-2 3-2"/>
        </g>
      </svg>
    </div>
  `;
}

/**
 * Client-only Leaflet street map using OpenStreetMap tiles with custom SVG pins,
 * accessible zoom controls, scroll-trap prevention, and tile-failure fallback.
 */
export function LocatorMap({
  stores,
  selectedId,
  userOrigin,
  onSelectStore,
}: LocatorMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const onSelectRef = useRef(onSelectStore);
  useEffect(() => {
    onSelectRef.current = onSelectStore;
  }, [onSelectStore]);

  const prefersReduced = useReducedMotion();
  const [tilesUnavailable, setTilesUnavailable] = useState(false);

  // Initialize Leaflet map once on mount
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [28.58, 77.225],
      zoom: 12,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    let loadedTiles = 0;
    let erroredTiles = 0;

    const tileLayer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
        maxZoom: 19,
      }
    );

    tileLayer.on("tileload", () => {
      loadedTiles++;
      setTilesUnavailable(false);
    });

    tileLayer.on("tileerror", () => {
      erroredTiles++;
      if (loadedTiles === 0 && erroredTiles >= 3) {
        setTilesUnavailable(true);
      }
    });

    tileLayer.addTo(map);
    mapRef.current = map;

    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(el);

    const markers = markersRef.current;

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      markers.clear();
      userMarkerRef.current = null;
    };
  }, []);

  // Sync store markers and bounds
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Remove stale markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    const boundsPoints: L.LatLngExpression[] = [];

    stores.forEach((store) => {
      const isSelected = store.id === selectedId;
      const w = isSelected ? 52 : 44;
      const h = isSelected ? 67 : 57;

      const icon = L.divIcon({
        className: "br-leaflet-pin",
        html: buildPinHtml(store, isSelected, prefersReduced),
        iconSize: [w, h],
        iconAnchor: [w / 2, h - 2],
      });

      const marker = L.marker([store.lat, store.lng], {
        icon,
        zIndexOffset: isSelected ? 600 : 100,
        title: store.name,
        alt: store.name,
      });

      marker.on("click", () => {
        onSelectRef.current(store.id);
      });

      marker.addTo(map);
      markersRef.current.set(store.id, marker);
      boundsPoints.push([store.lat, store.lng]);
    });

    if (boundsPoints.length > 1) {
      const isMobile = window.innerWidth < 768;
      map.fitBounds(L.latLngBounds(boundsPoints), {
        paddingTopLeft: isMobile ? [44, 72] : [48, 48],
        paddingBottomRight: isMobile ? [56, 56] : [48, 48],
        maxZoom: isMobile ? 12 : 13,
        animate: !prefersReduced,
      });
    } else if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 14, { animate: !prefersReduced });
    }
  }, [stores, selectedId, prefersReduced]);

  // Pan gently when selectedId changes without filtering
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;
    const match = stores.find((s) => s.id === selectedId);
    if (!match) return;
    map.panTo([match.lat, match.lng], { animate: !prefersReduced });
  }, [selectedId, stores, prefersReduced]);

  // Render optional user origin dot (memory only)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (userMarkerRef.current) {
      userMarkerRef.current.remove();
      userMarkerRef.current = null;
    }

    if (userOrigin) {
      const dot = L.circleMarker([userOrigin.lat, userOrigin.lng], {
        radius: 8,
        color: "#FFFFFF",
        weight: 3,
        fillColor: "#005DAA",
        fillOpacity: 1,
      }).addTo(map);
      userMarkerRef.current = dot;
    }
  }, [userOrigin]);

  const handleZoomIn = () => {
    mapRef.current?.zoomIn(1, { animate: !prefersReduced });
  };

  const handleZoomOut = () => {
    mapRef.current?.zoomOut(1, { animate: !prefersReduced });
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#EFE6D8] shadow-[0_18px_46px_rgba(7,22,56,0.1)] max-md:[&_.leaflet-control-attribution]:right-4 max-md:[&_.leaflet-control-attribution]:bottom-2.5 max-md:[&_.leaflet-control-attribution]:left-auto max-md:[&_.leaflet-control-attribution]:rounded-full max-md:[&_.leaflet-control-attribution]:bg-white/95 max-md:[&_.leaflet-control-attribution]:px-2.5 max-md:[&_.leaflet-control-attribution]:py-1 max-md:[&_.leaflet-control-attribution]:text-[11px] max-md:[&_.leaflet-control-attribution]:shadow-sm">
      <div
        ref={containerRef}
        aria-label="Interactive Baskin Robbins New Delhi store map"
        className="h-full w-full z-0"
      />

      {tilesUnavailable && (
        <div
          role="status"
          className="absolute inset-x-4 top-4 z-[500] rounded-2xl bg-[#FFF5E7]/95 px-4 py-3 font-sans text-xs font-semibold text-[#071638] shadow-md"
        >
          Map tiles are currently unavailable. You can still search, select
          any featured store, and open Google Maps directions.
        </div>
      )}

      {/* Custom Accessible Zoom Controls */}
      <div className="absolute right-3.5 bottom-12 z-[500] flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(7,22,56,0.16)] sm:right-4 sm:bottom-10">
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in map"
          className="flex h-11 w-11 cursor-pointer items-center justify-center border-b border-[#071638]/10 text-[#071638] transition-colors hover:bg-[#FFF5E7] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-[-2px]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out map"
          className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#071638] transition-colors hover:bg-[#FFF5E7] focus-visible:outline-2 focus-visible:outline-[#FF087A] focus-visible:outline-offset-[-2px]"
        >
          <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
