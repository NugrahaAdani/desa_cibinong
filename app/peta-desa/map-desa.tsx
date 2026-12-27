"use client";

import { useEffect, useRef, useState } from "react";
import {
  AttributionControl,
  Map as MapLibreMap,
  NavigationControl,
  setWorkerUrl,
  type GeoJSONSourceSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(
  new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString(),
);

type GeoJsonFeature = {
  geometry?: { type?: string } | null;
  properties?: { nama?: string } | null;
};

type GeoJsonFeatureCollection = {
  features?: GeoJsonFeature[];
};

export default function MapDesa() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/liberty",
      center: [107.4094, -6.5686],
      zoom: 13,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new NavigationControl(), "top-right");
    map.addControl(
      new AttributionControl({
        compact: false,
        customAttribution: "Batas desa © Badan Informasi Geospasial",
      }),
      "bottom-right",
    );

    map.on("load", async () => {
      try {
        map.addSource("satellite-source", {
          type: "raster",
          tiles: [
            "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          attribution: "Tiles © Esri, Maxar, Earthstar Geographics",
        });

        const firstSymbolLayerId = map
          .getStyle()
          .layers?.find((layer) => layer.type === "symbol")?.id;

        map.addLayer({
          id: "satellite-layer",
          type: "raster",
          source: "satellite-source",
        }, firstSymbolLayerId);

        const response = await fetch("/data/batas-desa-cibinong.geojson");
        if (!response.ok) {
          throw new Error("Gagal mengambil data batas desa.");
        }

        const geojson = (await response.json()) as GeoJsonFeatureCollection;
        if (!mapRef.current) return;

        map.addSource("village-boundary", {
          type: "geojson",
          data: geojson as GeoJSONSourceSpecification["data"],
        });

        const hasPolygon = geojson.features?.some((feature) =>
          ["Polygon", "MultiPolygon"].includes(feature.geometry?.type ?? ""),
        );

        if (hasPolygon) {
          map.addLayer({
            id: "village-fill",
            type: "fill",
            source: "village-boundary",
            paint: {
              "fill-color": "#7952B3",
              "fill-opacity": 0.18,
            },
          });
        }

        map.addLayer({
          id: "village-outline",
          type: "line",
          source: "village-boundary",
          paint: {
            "line-color": "#7952B3",
            "line-width": 3,
          },
        });

        map.addLayer({
          id: "village-name",
          type: "symbol",
          source: "village-boundary",
          layout: {
            "text-field": ["get", "nama"],
            "text-font": ["Noto Sans Regular"],
            "text-size": 16,
            "text-anchor": "center",
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "#2c2140",
            "text-halo-width": 2,
          },
        });
      } catch (cause) {
        console.error("Map error:", cause);
        setError("Peta gagal dimuat. Coba muat ulang halaman.");
      }
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div>
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
          {error}
        </p>
      )}

      <div
        ref={containerRef}
        aria-label="Peta batas wilayah Desa Cibinong"
        className="h-[360px] w-full overflow-hidden rounded-xl sm:h-[420px]"
      />
    </div>
  );
}
