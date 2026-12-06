import { LngLatBounds, Map, Marker, NavigationControl } from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import type { MapMarkerKind } from "../lib/mapMarkers";
import { mapboxLabelLanguage } from "../lib/language";
import type { Language, Place } from "../types";

export type MapCoordinates = NonNullable<Place["coordinates"]>;
export type MapboxPin = {
  coordinates: MapCoordinates;
  kind: MapMarkerKind;
  title: string;
};
export type MapboxMap = ReturnType<typeof createMapboxMap>;
export type MapboxMarker = ReturnType<MapboxMap["addMarker"]>;

export function createMapboxMap(
  container: HTMLDivElement,
  {
    token,
    lang,
    onReady,
    onError,
    onBackgroundClick,
    initialCenter,
  }: {
    token: string;
    lang: Language;
    onReady: () => void;
    onError: () => void;
    onBackgroundClick: () => void;
    initialCenter?: MapCoordinates;
  },
) {
  let labelLanguage = mapboxLabelLanguage(lang);
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const map = new Map({
    container,
    accessToken: token,
    style: "mapbox://styles/mapbox/standard",
    language: labelLanguage,
    config: {
      basemap: {
        colorWater: "#a8d4ed",
        colorGreenspace: "#b9ddbb",
        colorLand: "#f5f0e7",
        colorMotorways: "#e8b572",
        colorTrunks: "#edc796",
        show3dObjects: false,
      },
    },
    projection: "mercator",
    center: initialCenter ?? { lat: 43.06, lng: 141.35 },
    zoom: 11,
    dragRotate: false,
    pitchWithRotate: false,
    maxPitch: 0,
    cooperativeGestures: coarsePointer,
    renderWorldCopies: false,
  });
  map.touchZoomRotate.disableRotation();
  map.addControl(new NavigationControl({ showCompass: false }), "top-right");
  map.once("idle", onReady);
  map.on("click", onBackgroundClick);
  map.on("error", ({ error }) => {
    if ("status" in error && (error.status === 401 || error.status === 403)) {
      onError();
    }
  });

  function showPoints(points: MapCoordinates[]) {
    if (points.length > 1) {
      const bounds = new LngLatBounds();
      for (const point of points) bounds.extend(point);
      map.fitBounds(bounds, { padding: 45, maxZoom: 17, duration: 0 });
    } else if (points.length === 1) {
      map.jumpTo({ center: points[0], zoom: 14 });
    } else {
      map.jumpTo({
        center: initialCenter ?? { lat: 38, lng: 138 },
        zoom: initialCenter ? 11 : 4,
      });
    }
  }

  return {
    setLanguage(lang: Language) {
      const next = mapboxLabelLanguage(lang);
      if (next === labelLanguage) return;
      map.setLanguage(next);
      labelLanguage = next;
    },
    addMarker(pin: MapboxPin, content: HTMLDivElement, onSelect: () => void) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mapbox-place-button";
      button.setAttribute("role", "button");
      button.append(content);
      const select = (event: MouseEvent) => {
        event.stopPropagation();
        onSelect();
      };
      button.addEventListener("click", select);
      const marker = new Marker({ element: button, anchor: "bottom" });
      function update(next: MapboxPin) {
        marker.setLngLat(next.coordinates);
        button.title = next.title;
        button.setAttribute("aria-label", next.title);
        button.style.zIndex = next.kind === "food" ? "1" : "0";
      }
      update(pin);
      marker.addTo(map);
      return {
        update,
        remove() {
          button.removeEventListener("click", select);
          marker.remove();
        },
      };
    },
    showPoints,
    expandCluster(coordinates: MapCoordinates[]) {
      const [first] = coordinates;
      if (
        map.getZoom() >= 17 ||
        coordinates.every(
          ({ lat, lng }) => lat === first.lat && lng === first.lng,
        )
      )
        return false;
      const bounds = new LngLatBounds();
      for (const point of coordinates) bounds.extend(point);
      map.fitBounds(bounds, { padding: 50, maxZoom: 17, duration: 350 });
      return true;
    },
    project(coordinates: MapCoordinates) {
      return map.project(coordinates);
    },
    onMoveEnd(listener: () => void) {
      map.on("moveend", listener);
      return () => {
        map.off("moveend", listener);
      };
    },
    resize() {
      map.resize();
    },
    setExpanded(expanded: boolean) {
      map.setCooperativeGestures(coarsePointer && !expanded);
    },
    remove() {
      map.remove();
    },
  };
}
