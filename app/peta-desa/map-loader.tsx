"use client";

import dynamic from "next/dynamic";

const MapDesa = dynamic(() => import("./map-desa"), {
  ssr: false,
  loading: () => <div className="h-[360px] w-full animate-pulse rounded-xl bg-gray-200 sm:h-[420px]" />,
});

export default function MapLoader() {
  return <MapDesa />;
}
