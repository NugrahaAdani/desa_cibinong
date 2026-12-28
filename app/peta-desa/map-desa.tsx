"use client";

import { useEffect, useRef, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Compass,
  Globe2,
  House,
  Info,
  List,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Minus,
  Plus,
  Route,
  Undo2,
} from "lucide-react";
import {
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
  type GeoJSONSourceSpecification,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

setWorkerUrl(
  new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString(),
);

type BaseMap = "basic" | "street" | "satellite";

type GeoJsonFeature = {
  geometry?: { type?: string } | null;
  properties?: { nama?: string } | null;
};

type GeoJsonFeatureCollection = {
  features?: GeoJsonFeature[];
};

const villageCenter: [number, number] = [107.4094, -6.5686];
const villageOffice: [number, number] = [107.4076273, -6.5657456];
const villageOfficeAddress = "CCM5+P3M, Cibinong, Kec. Jatiluhur, Kabupaten Purwakarta, Jawa Barat 41152";
const villageOfficeDirections = "https://www.google.com/maps/dir/?api=1&destination=-6.5657456%2C107.4076273&travelmode=driving";

const baseMapOptions: { id: BaseMap; label: string; style: string }[] = [
  {
    id: "basic",
    label: "Basic",
    style: "https://tiles.openfreemap.org/styles/positron",
  },
  {
    id: "street",
    label: "Street",
    style: "https://tiles.openfreemap.org/styles/liberty",
  },
  {
    id: "satellite",
    label: "Satelit",
    style: "https://tiles.openfreemap.org/styles/liberty",
  },
];

function BaseMapPreview({ baseMap }: { baseMap: BaseMap }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const option = baseMapOptions.find((item) => item.id === baseMap);
    if (!option) return;

    const previewMap = new MapLibreMap({
      container: containerRef.current,
      style: option.style,
      center: villageCenter,
      zoom: 12.5,
      interactive: false,
      attributionControl: false,
    });

    if (baseMap === "satellite") {
      previewMap.once("load", () => addSatelliteImagery(previewMap));
    }

    return () => previewMap.remove();
  }, [baseMap]);

  return <div ref={containerRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

function addSatelliteImagery(map: MapLibreMap) {
  // Keep Liberty's labels and place symbols above the imagery while hiding
  // its fills, roads, and buildings.
  let firstSymbolLayerId: string | undefined;
  for (const layer of map.getStyle().layers ?? []) {
    if (layer.type === "symbol") {
      firstSymbolLayerId ??= layer.id;
    } else {
      map.setLayoutProperty(layer.id, "visibility", "none");
    }
  }

  map.addSource("satellite-source", {
    type: "raster",
    tiles: [
      "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    ],
    tileSize: 256,
    maxzoom: 18,
    attribution: "Tiles © Esri, Maxar, Earthstar Geographics",
  });

  map.addLayer({
    id: "satellite-layer",
    type: "raster",
    source: "satellite-source",
  }, firstSymbolLayerId);
}

function addVillageLayers(map: MapLibreMap, baseMap: BaseMap, geojson: GeoJsonFeatureCollection) {
  if (baseMap === "satellite") addSatelliteImagery(map);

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
        "fill-color": "#008f50",
        "fill-opacity": 0.2,
      },
    });
  }

  map.addLayer({
    id: "village-outline",
    type: "line",
    source: "village-boundary",
    paint: {
      "line-color": "#F4F0EB",
      "line-width": 1.5,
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
}

function MapFilters({
  idPrefix,
  placeSearch,
  placeCategory,
  onSearchChange,
  onCategoryChange,
}: {
  idPrefix: string;
  placeSearch: string;
  placeCategory: "all" | "facility";
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: "all" | "facility") => void;
}) {
  return (
    <>
      <label className="sr-only" htmlFor={`${idPrefix}-search`}>Cari tempat</label>
      <input
        id={`${idPrefix}-search`}
        type="search"
        value={placeSearch}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Cari tempat..."
        className="h-9 w-full rounded-full border border-gray-300 px-4 text-xs outline-none placeholder:text-gray-400 focus:border-primary-green focus:ring-2 focus:ring-primary-green/15 sm:h-10 sm:text-sm"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onCategoryChange("all")}
          aria-pressed={placeCategory === "all"}
          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors sm:text-xs ${placeCategory === "all" ? "border-dark-green bg-dark-green text-white" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"}`}
        >
          <Globe2 className="mr-1 inline size-3" aria-hidden="true" />
          Semua <span className="ml-1 rounded-full bg-black/10 px-1.5">1</span>
        </button>
        <button
          type="button"
          onClick={() => onCategoryChange("facility")}
          aria-pressed={placeCategory === "facility"}
          className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors sm:text-xs ${placeCategory === "facility" ? "border-dark-green bg-dark-green text-white" : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"}`}
        >
          <MapPin className="mr-1 inline size-3 text-accent-red" aria-hidden="true" />
          Fasilitas Umum <span className="ml-1 rounded-full bg-black/10 px-1.5">1</span>
        </button>
      </div>
    </>
  );
}

function PlaceResults({
  visiblePlaceCount,
  onFocusOffice,
}: {
  visiblePlaceCount: number;
  onFocusOffice: () => void;
}) {
  if (visiblePlaceCount === 0) {
    return <p className="px-2 py-8 text-center text-sm text-gray-500">Tempat tidak ditemukan.</p>;
  }

  return (
    <section aria-labelledby="map-facility-heading">
      <div className="flex items-center justify-between px-2 py-2 text-xs font-semibold text-gray-600">
        <h2 id="map-facility-heading">Fasilitas Umum</h2>
        <span>{visiblePlaceCount}</span>
      </div>
      <article className="flex items-center gap-3 rounded-xl border-l-[3px] border-dark-green bg-gray-100 p-3">
        <div aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-gray-200 text-2xl">
          📍
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-gray-900">Kantor Kepala Desa</h3>
          <p className="mt-1 line-clamp-2 text-xs text-gray-500">{villageOfficeAddress}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onFocusOffice}
            aria-label="Tampilkan Kantor Kepala Desa di peta"
            className="flex size-9 items-center justify-center rounded-lg text-dark-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
          >
            <LocateFixed className="size-4" aria-hidden="true" />
          </button>
          <a
            href={villageOfficeDirections}
            target="_blank"
            rel="noreferrer"
            aria-label="Petunjuk arah ke Kantor Kepala Desa di Google Maps"
            className="flex size-9 items-center justify-center rounded-lg text-dark-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
          >
            <Route className="size-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </section>
  );
}

export default function MapDesa() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const officeMarkerRef = useRef<Marker | null>(null);
  const geojsonRef = useRef<GeoJsonFeatureCollection | null>(null);

  const [baseMap, setBaseMap] = useState<BaseMap>("satellite");
  const [mapReady, setMapReady] = useState(false);
  const [styleLoading, setStyleLoading] = useState(false);
  const [attributionOpen, setAttributionOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [placeSearch, setPlaceSearch] = useState("");
  const [placeCategory, setPlaceCategory] = useState<"all" | "facility">("all");
  const [officeMarkerVisible, setOfficeMarkerVisible] = useState(false);
  const [mobileView, setMobileView] = useState<"map" | "list">("map");

  useEffect(() => {
    if (!containerRef.current) return;

    const map = new MapLibreMap({
      container: containerRef.current,
      style: baseMapOptions.find((option) => option.id === "satellite")!.style,
      center: villageCenter,
      zoom: 12.5,
      maxZoom: 18,
      attributionControl: false,
      cooperativeGestures: true,
      locale: {
        "CooperativeGesturesHandler.WindowsHelpText": "Use Ctrl + scroll to zoom the map",
        "CooperativeGesturesHandler.MacHelpText": "Use Ctrl + scroll to zoom the map",
        "CooperativeGesturesHandler.MobileHelpText": "Use two finger to scroll the map",
      },
    });

    mapRef.current = map;

    const officeMarkerElement = document.createElement("div");
    officeMarkerElement.className = "flex flex-col items-center gap-1";
    officeMarkerElement.style.display = "none";
    officeMarkerElement.setAttribute("role", "img");
    officeMarkerElement.setAttribute("aria-label", "Kantor Kepala Desa Cibinong");

    const officeLabel = document.createElement("span");
    officeLabel.className =
      "whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-dark-green shadow-lg";
    officeLabel.textContent = "Kantor Kepala Desa";

    const officeIcon = document.createElement("span");
    officeIcon.className =
      "flex size-11 items-center justify-center rounded-full border-2 border-white bg-dark-green text-white shadow-lg ring-4 ring-dark-green/25";
    officeIcon.innerHTML = renderToStaticMarkup(
      <House className="size-5" aria-hidden="true" />,
    );
    officeMarkerElement.append(officeLabel, officeIcon);

    const officeMarker = new Marker({ element: officeMarkerElement, anchor: "bottom" })
      .setLngLat(villageOffice)
      .addTo(map);
    officeMarkerRef.current = officeMarker;

    map.on("load", async () => {
      try {
        const response = await fetch("/data/batas-desa-cibinong.geojson");
        if (!response.ok) {
          throw new Error("Gagal mengambil data batas desa.");
        }

        const geojson = (await response.json()) as GeoJsonFeatureCollection;
        if (!mapRef.current) return;

        geojsonRef.current = geojson;
        addVillageLayers(map, "satellite", geojson);
        setMapReady(true);
      } catch (cause) {
        console.error("Map error:", cause);
        setError("Peta gagal dimuat. Coba muat ulang halaman.");
      }
    });

    return () => {
      officeMarker.remove();
      officeMarkerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (mobileView !== "map") return;

    const frame = window.requestAnimationFrame(() => mapRef.current?.resize());
    return () => window.cancelAnimationFrame(frame);
  }, [mobileView]);

  function selectBaseMap(type: BaseMap) {
    const map = mapRef.current;
    const geojson = geojsonRef.current;
    const option = baseMapOptions.find((item) => item.id === type);
    if (!map || !geojson || !option || styleLoading || type === baseMap) return;

    setBaseMap(type);
    setStyleLoading(true);

    map.once("style.load", () => {
      try {
        addVillageLayers(map, type, geojson);
      } catch (cause) {
        console.error("Map style error:", cause);
        setError("Gaya peta gagal dimuat. Coba pilih lagi.");
      } finally {
        setStyleLoading(false);
      }
    });

    map.setStyle(option.style, { diff: false });
  }

  function centerOnVillage() {
    mapRef.current?.flyTo({ center: villageCenter, zoom: 12.5, essential: true });
  }

  function focusOnVillageOffice() {
    setMobileView("map");
    if (officeMarkerRef.current) {
      officeMarkerRef.current.getElement().style.display = "flex";
      setOfficeMarkerVisible(true);
    }
    mapRef.current?.flyTo({ center: villageOffice, zoom: 16, essential: true });
  }

  function resetOfficeMarker() {
    if (!officeMarkerRef.current) return;

    officeMarkerRef.current.getElement().style.display = "none";
    setOfficeMarkerVisible(false);
  }

  const officeMatchesSearch = `Kantor Kepala Desa Cibinong ${villageOfficeAddress}`
    .toLocaleLowerCase("id")
    .includes(placeSearch.trim().toLocaleLowerCase("id"));
  const visiblePlaceCount = officeMatchesSearch ? 1 : 0;

  const currentBaseMap = baseMapOptions.find((option) => option.id === baseMap)!;
  const nextBaseMap = baseMapOptions[
    (baseMapOptions.findIndex((option) => option.id === baseMap) + 1) % baseMapOptions.length
  ];

  return (
    <div className="relative">
      <div className="mb-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm lg:hidden">
        <MapFilters
          idPrefix="map-mobile"
          placeSearch={placeSearch}
          placeCategory={placeCategory}
          onSearchChange={setPlaceSearch}
          onCategoryChange={setPlaceCategory}
        />
        <div className="mt-3 flex items-center justify-between">
          <p className="text-[11px] font-medium text-gray-500">{visiblePlaceCount} tempat</p>
          <div className="flex rounded-full bg-gray-100 p-0.5" role="group" aria-label="Tampilan peta">
            <button
              type="button"
              onClick={() => setMobileView("list")}
              aria-pressed={mobileView === "list"}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${mobileView === "list" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}
            >
              <List className="size-3" aria-hidden="true" />
              Daftar
            </button>
            <button
              type="button"
              onClick={() => setMobileView("map")}
              aria-pressed={mobileView === "map"}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${mobileView === "map" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"}`}
            >
              <MapIcon className="size-3" aria-hidden="true" />
              Peta
            </button>
          </div>
        </div>
      </div>

      <aside className="absolute bottom-3 left-3 top-3 z-20 hidden w-[min(21rem,calc(100%-4rem))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl lg:flex">
        <div className="border-b border-gray-100 p-3">
          <label className="sr-only" htmlFor="map-place-search">Cari tempat</label>
          <input
            id="map-place-search"
            type="search"
            value={placeSearch}
            onChange={(event) => setPlaceSearch(event.target.value)}
            placeholder="Cari tempat..."
            className="h-10 w-full rounded-full border border-gray-300 px-4 text-sm outline-none placeholder:text-gray-400 focus:border-primary-green focus:ring-2 focus:ring-primary-green/15"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPlaceCategory("all")}
              aria-pressed={placeCategory === "all"}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${placeCategory === "all" ? "border-dark-green bg-dark-green text-white" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
            >
              Semua <span className="ml-1 rounded-full bg-black/10 px-1.5">1</span>
            </button>
            <button
              type="button"
              onClick={() => setPlaceCategory("facility")}
              aria-pressed={placeCategory === "facility"}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${placeCategory === "facility" ? "border-dark-green bg-dark-green text-white" : "border-gray-200 text-gray-700 hover:bg-gray-50"}`}
            >
              Fasilitas Umum <span className="ml-1 rounded-full bg-black/10 px-1.5">1</span>
            </button>
          </div>
          <p className="mt-3 text-xs font-medium text-gray-500">{visiblePlaceCount} tempat</p>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          {visiblePlaceCount > 0 ? (
            <section aria-labelledby="map-facility-heading">
              <div className="flex items-center justify-between px-2 py-2 text-xs font-semibold text-gray-600">
                <h2 id="map-facility-heading">Fasilitas Umum</h2>
                <span>1</span>
              </div>
              <article className="flex items-center gap-3 rounded-xl border-l-[3px] border-dark-green bg-gray-100 p-3">
                <div aria-hidden="true" className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-gray-200 text-2xl">📍</div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-gray-900">Kantor Kepala Desa</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-gray-500">{villageOfficeAddress}</p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={focusOnVillageOffice}
                    aria-label="Tampilkan Kantor Kepala Desa di peta"
                    className="flex size-9 items-center justify-center rounded-lg text-dark-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
                  >
                    <LocateFixed className="size-4" aria-hidden="true" />
                  </button>
                  <a
                    href={villageOfficeDirections}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Petunjuk arah ke Kantor Kepala Desa di Google Maps"
                    className="flex size-9 items-center justify-center rounded-lg text-dark-green transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
                  >
                    <Route className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </section>
          ) : (
            <p className="px-2 py-8 text-center text-sm text-gray-500">Tempat tidak ditemukan.</p>
          )}
        </div>
      </aside>

      <div className={`relative min-w-0 ${mobileView === "map" ? "block" : "hidden lg:block"}`}>
        {error && (
          <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {error}
          </p>
        )}

        <div
          ref={containerRef}
          aria-label="Peta batas wilayah Desa Cibinong"
          className="village-map h-[70svh] min-h-[460px] w-full overflow-hidden rounded-xl sm:h-[420px] sm:min-h-0 lg:h-[620px]"
        />

        <div className="absolute right-3 top-3 z-10 flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          aria-label="Perbesar peta"
          className="flex size-10 items-center justify-center text-gray-800 transition-colors hover:bg-gray-100"
        >
          <Plus className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          aria-label="Perkecil peta"
          className="flex size-10 items-center justify-center border-t border-gray-200 text-gray-800 transition-colors hover:bg-gray-100"
        >
          <Minus className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.resetNorth()}
          aria-label="Kembalikan arah utara"
          className="flex size-10 items-center justify-center border-t border-gray-200 text-gray-800 transition-colors hover:bg-gray-100"
        >
          <Compass className="size-5" aria-hidden="true" />
        </button>
        </div>

        <button
          type="button"
          onClick={() => selectBaseMap(nextBaseMap.id)}
          disabled={!mapReady || styleLoading}
          aria-label={`Ganti peta dari ${currentBaseMap.label} ke ${nextBaseMap.label}`}
          className="absolute right-3 top-40 z-10 h-16 w-24 overflow-hidden rounded-lg border-2 border-white bg-white text-white shadow-lg ring-1 ring-black/20 disabled:cursor-wait disabled:opacity-70"
        >
          <BaseMapPreview baseMap={baseMap} />
          <span className="absolute inset-x-0 bottom-0 bg-black/55 px-1 py-1 text-center text-xs font-semibold">
            {currentBaseMap.label}
          </span>
        </button>

        <div className="absolute bottom-3 right-3 z-10 flex max-w-[calc(100%-7.5rem)] items-end gap-2">
        {attributionOpen && (
          <div
            id="map-attribution"
            className="rounded-lg bg-white/95 px-3 py-2 text-[10px] leading-relaxed text-gray-800 shadow-lg backdrop-blur-sm"
          >
            Batas desa © Badan Informasi Geospasial | Tiles © Esri, Maxar, Earthstar Geographics |{" "}
            <a href="https://openfreemap.org/" target="_blank" rel="noreferrer" className="underline">
              OpenFreeMap
            </a>{" "}
            <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer" className="underline">
              © OpenMapTiles
            </a>{" "}
            Data from{" "}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              OpenStreetMap
            </a>
          </div>
        )}
        <div className="flex shrink-0 flex-col-reverse gap-2">
          <button
            type="button"
            onClick={() => setAttributionOpen((open) => !open)}
            aria-label={attributionOpen ? "Sembunyikan atribusi peta" : "Tampilkan atribusi peta"}
            aria-expanded={attributionOpen}
            aria-controls="map-attribution"
            className="flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-800 shadow-lg transition-colors hover:bg-gray-100"
          >
            <Info className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={centerOnVillage}
            aria-label="Kembali ke tengah Desa Cibinong"
            className="flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-800 shadow-lg transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
          >
            <LocateFixed className="size-5" aria-hidden="true" />
          </button>
          {officeMarkerVisible && (
            <button
              type="button"
              onClick={resetOfficeMarker}
              aria-label="Sembunyikan penanda kantor kepala desa"
              className="flex size-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-800 shadow-lg transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-green"
            >
              <Undo2 className="size-5" aria-hidden="true" />
            </button>
          )}
        </div>
        </div>
      </div>
      {mobileView === "list" && (
        <div className="min-h-[65svh] rounded-xl bg-gray-50 px-2 py-2 lg:hidden">
          <PlaceResults
            visiblePlaceCount={visiblePlaceCount}
            onFocusOffice={focusOnVillageOffice}
          />
        </div>
      )}
    </div>
  );
}
