"use client";

import { useEffect, useRef, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import { Sighting, ViewMode } from "@/types";
import { CATEGORY_META, GEOFENCE_ZONES, timeAgo } from "@/lib/data";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

interface MapViewProps {
  sightings: Sighting[];
  viewMode: ViewMode;
  onMapClick?: (lat: number, lng: number) => void;
}

const GEOFENCE_FILL_ID = "geofence-fill";
const GEOFENCE_LINE_ID = "geofence-line";
const GEOFENCE_GLOW_ID = "geofence-glow";
const GEOFENCE_SOURCE_ID = "geofences";

export default function MapView({ sightings, viewMode, onMapClick }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const popupRef = useRef<mapboxgl.Popup | null>(null);

  // Initialize map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [-122.3321, 47.6062],
      zoom: 10,
      pitch: 20,
      bearing: -10,
      antialias: true,
    });

    map.addControl(new mapboxgl.NavigationControl({ visualizePitch: true }), "bottom-right");
    map.addControl(new mapboxgl.ScaleControl({ unit: "metric" }), "bottom-left");

    map.on("load", () => {
      // Add geofence source
      map.addSource(GEOFENCE_SOURCE_ID, {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: GEOFENCE_ZONES.map((zone) => ({
            type: "Feature" as const,
            properties: { name: zone.name, id: zone.id },
            geometry: {
              type: "Polygon" as const,
              coordinates: zone.coordinates,
            },
          })),
        },
      });

      // Transparent fill
      map.addLayer({
        id: GEOFENCE_FILL_ID,
        type: "fill",
        source: GEOFENCE_SOURCE_ID,
        paint: {
          "fill-color": "#00f5ff",
          "fill-opacity": 0.04,
        },
      });

      // Outer glow (wide, soft)
      map.addLayer({
        id: GEOFENCE_GLOW_ID,
        type: "line",
        source: GEOFENCE_SOURCE_ID,
        paint: {
          "line-color": "#00f5ff",
          "line-width": 8,
          "line-opacity": 0.15,
          "line-blur": 6,
        },
      });

      // Sharp neon outline
      map.addLayer({
        id: GEOFENCE_LINE_ID,
        type: "line",
        source: GEOFENCE_SOURCE_ID,
        paint: {
          "line-color": "#00f5ff",
          "line-width": 1.5,
          "line-opacity": 0.8,
          "line-dasharray": [4, 2],
        },
      });

      // Animate dashed line offset for "marching ants" effect
      let dashOffset = 0;
      function animateDash() {
        dashOffset = (dashOffset - 0.05) % 6;
        if (map.getLayer(GEOFENCE_LINE_ID)) {
          map.setPaintProperty(GEOFENCE_LINE_ID, "line-dasharray", [
            Math.abs(dashOffset),
            6 - Math.abs(dashOffset),
          ]);
        }
        requestAnimationFrame(animateDash);
      }
      animateDash();
    });

    // Click on map to place report
    map.on("click", (e) => {
      onMapClick?.(e.lngLat.lat, e.lngLat.lng);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Create marker HTML
  const createMarkerEl = useCallback((sighting: Sighting) => {
    const meta = CATEGORY_META[sighting.category];
    const el = document.createElement("div");
    el.className = "sighting-marker";
    el.style.cssText = `
      position: relative;
      width: 36px;
      height: 36px;
      cursor: pointer;
    `;

    const ping = document.createElement("div");
    ping.style.cssText = `
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: ${meta.color}30;
      animation: ping-cyan 2s cubic-bezier(0, 0, 0.2, 1) infinite;
    `;

    const inner = document.createElement("div");
    inner.style.cssText = `
      position: absolute;
      inset: 4px;
      border-radius: 50%;
      background: rgba(5, 18, 20, 0.9);
      border: 1.5px solid ${meta.color};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      box-shadow: 0 0 8px ${meta.color}60, 0 0 20px ${meta.color}20;
    `;
    inner.textContent = meta.emoji;

    el.appendChild(ping);
    el.appendChild(inner);
    return el;
  }, []);

  // Build popup HTML
  const createPopupHTML = useCallback((s: Sighting) => {
    const meta = CATEGORY_META[s.category];
    return `
      <div style="padding:14px 16px;min-width:200px;max-width:260px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span style="font-size:22px;">${meta.emoji}</span>
          <div>
            <div style="font-weight:700;color:#00f5ff;font-size:14px;">${meta.label}</div>
            <div style="color:#4dd6e0;font-size:11px;opacity:0.8;">Spotted ${timeAgo(s.timestamp)}</div>
          </div>
        </div>
        ${s.description ? `<p style="margin:0 0 8px;color:#b0d8d8;font-size:12px;line-height:1.5;">${s.description}</p>` : ""}
        <div style="display:flex;align-items:center;gap:4px;color:#4dd6e0;font-size:11px;opacity:0.7;">
          <span>📍</span>
          <span>${s.location || "Unknown location"}</span>
        </div>
        ${s.reporter ? `<div style="margin-top:4px;color:#4dd6e0;font-size:11px;opacity:0.5;">by @${s.reporter}</div>` : ""}
      </div>
    `;
  }, []);

  // Sync markers when sightings or viewMode changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Remove old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
    popupRef.current?.remove();

    const filteredSightings = sightings.filter((s) => {
      const vm = CATEGORY_META[s.category].viewMode;
      if (viewMode === "wildlife") return vm === "wildlife" || vm === "both";
      if (viewMode === "community") return vm === "community" || vm === "both";
      return true;
    });

    filteredSightings.forEach((sighting) => {
      const el = createMarkerEl(sighting);
      const popup = new mapboxgl.Popup({
        offset: 20,
        closeButton: true,
        closeOnClick: false,
        maxWidth: "280px",
      }).setHTML(createPopupHTML(sighting));

      const marker = new mapboxgl.Marker({ element: el, anchor: "center" })
        .setLngLat([sighting.lng, sighting.lat])
        .setPopup(popup)
        .addTo(map);

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        // Close any open popup first
        popupRef.current?.remove();
        popup.addTo(map);
        popupRef.current = popup;
      });

      markersRef.current.push(marker);
    });
  }, [sightings, viewMode, createMarkerEl, createPopupHTML]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full"
      style={{ background: "#0a0f0f" }}
    />
  );
}
