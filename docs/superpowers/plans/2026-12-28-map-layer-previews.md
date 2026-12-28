# Realistic Map Layer Previews Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Render authentic, matching mini-previews for the Basic, Street, and Satelit basemaps in the map layer switcher.

**Architecture:** Replace the hand-drawn SVG preview with a small noninteractive MapLibre instance that uses the selected basemap style. Reuse the existing satellite imagery source setup so the satellite preview renders imagery instead of the Liberty vector style beneath it. Keep the switcher button, label, and surrounding map UI unchanged.

**Tech Stack:** Next.js client component, React hooks, MapLibre GL, existing OpenFreeMap styles, existing Esri World Imagery raster tiles.

---

### Task 1: Extract the satellite imagery setup

**Files:**
- Modify: `app/peta-desa/map-desa.tsx`

- [ ] **Step 1: Create a reusable satellite imagery helper**

Move the satellite style hiding and raster source/layer creation from `addVillageLayers` into `addSatelliteImagery(map: MapLibreMap)`. Keep the existing `satellite-source`, `satellite-layer`, Esri tile URL, tile size, max zoom, and attribution values. `addVillageLayers` should call this helper when `baseMap === "satellite"`, then continue adding the village boundary and label layers.

- [ ] **Step 2: Review the focused diff**

Run `git diff -- app/peta-desa/map-desa.tsx` and confirm the imagery URL and village layer behavior are unchanged; only satellite setup is shared.

### Task 2: Render real mini-map previews

**Files:**
- Modify: `app/peta-desa/map-desa.tsx`

- [ ] **Step 1: Replace the SVG preview component with a MapLibre preview component**

Replace `BaseMapPreview` with a client component that accepts `baseMap`, owns a `HTMLDivElement` ref, and creates a MapLibre map in `useEffect`. Use the matching entry from `baseMapOptions`, `villageCenter`, and zoom `12.5`. Configure `interactive: false` and `attributionControl: false`. For `satellite`, call `addSatelliteImagery` after the mini-map's `load` event. On cleanup, call `map.remove()`.

- [ ] **Step 2: Preserve the switcher presentation**

Keep the existing 96×64 preview area, label overlay, switch button behavior, accessibility label, disabled state, and border/shadow styling. Ensure style changes recreate or update the preview by passing the active `baseMap` into the preview component.

- [ ] **Step 3: Inspect the change**

Run `git diff --check` and review the component for correct effect cleanup, stable dependencies, correct satellite setup, and no accidental edits to other map controls.

### Task 3: Review the rendered page

**Files:**
- Review: `app/peta-desa/map-desa.tsx`

- [ ] **Step 1: Open the map page in the existing local preview**

Check the layer switcher at desktop and mobile widths. Confirm Basic, Street, and Satelit previews show actual rendered map styles, remain noninteractive, and update after each layer switch. Confirm the map page still loads and existing controls remain usable.

- [ ] **Step 2: Record the implementation result**

Summarize the changed preview behavior and note any external tile loading dependency if it is visible in the browser.
